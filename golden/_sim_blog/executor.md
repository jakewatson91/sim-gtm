# Inside the Sim Executor — DAG-Based Execution with Native Parallelism

How we built a DAG-based execution engine with native parallel processing, intelligent edge routing, and stateful pause/resume capabilities.

Nov 10, 2025 · Siddharth

## Foundation

Modern workflows aren't linear automations. They involve a variety of APIs and services, loop over a model's output, pause for human decisions, and resume hours or days later exactly where they left off.

Guiding philosophy: workflows should read like the work you intend to do, not like the mess of cables behind a TV. The Sim executor serves as both an orchestrator and a translation layer, turning user-friendly workflow representations into an executable DAG behind the scenes.

## Core Engine

### Compiling Workflows to Graphs

Before execution starts, the executor compiles the visual workflow into a directed acyclic graph (DAG). Every block becomes a node, every connection an edge. Loops and parallel subflows expand into more complex structures (sentinel nodes for loops, branch-indexed nodes for parallels) preserving the DAG property while enabling iteration and concurrency. The entire topology is concretely defined before the first block executes.

### The Execution Queue

Execution becomes event-driven. Maintain a ready queue of nodes whose dependencies are satisfied. When a node completes, remove its outgoing edges from downstream nodes' incoming edge sets. Any node hitting zero incoming edges goes into the queue. At its core: topological sort.

Key difference from traditional workflow execution: the executor doesn't wait for a "layer" to finish. If three nodes in the queue are independent, all three launch immediately and the runtime handles concurrency.

### Dependency Resolution

Earlier prototypes scanned the connection array after every block. As nodes and edges scale, performance hits. The DAG approach: each node tracks its own incoming edges in a set. When a dependency completes, remove one element. When the set hits zero, the node is ready. No scanning, no filtering. Compounds with parallel branches and deeply nested structures.

### Variable Resolution

Blocks reference data from different sources: loop items (`<loop.iteration>`, `<loop.item>`), parallel branch indices (`<parallel.index>`), upstream block outputs (`<blockId.output.content>`), workflow variables (`<workflow.variableName>`), environment variables (`${API_KEY}`).

The resolver tries each scope in order: loop, parallel, workflow, environment, block outputs. Inner scopes shadow outer ones. Predictable: the context you're in determines what you see.

### Multiple Triggers and Selective Compilation

A workflow can have multiple entry points. Webhooks at different paths, schedules on different cadences, UI-fired triggers. The DAG builder handles this through selective compilation: the builder starts from the trigger node and builds only the reachable subgraph. Blocks not downstream from the trigger never make it into the DAG. A workflow with five webhook triggers doesn't compile all five paths every time.

### Execution Streaming to Clients

The executor lives server-side. Users build in the client. Polling adds latency; duplicating execution logic creates drift. The executor emits events at key points—block starts, completions, streaming content, errors—and they flow through SSE to clients. The client reconstructs execution state from the stream, rendering logs and outputs as blocks complete.

## Native Parallelism

When a workflow fans out to call multiple APIs, compare outputs from different models, or process items independently, those branches should run concurrently. Not interleaved, not sequential—actually concurrent.

n8n's v1 mode completes branch 1, then branch 2, then branch 3. Some platforms interleave (run the first node of each branch, then the second). Both are deterministic, but neither is true parallelism. Workarounds usually involve triggering separate sub-workflows with "wait for completion" disabled, then manually collecting results.

### Sim's Approach

The ready queue gives parallelism by default. When a parallel block executes, it expands into branch-indexed nodes in the DAG. Each branch is a separate copy of the blocks inside the parallel scope, indexed by branch number.

All entry nodes across all branches enter the ready queue simultaneously. The executor launches them concurrently—they're independent nodes with satisfied dependencies. As each branch progresses, its downstream nodes become ready. The parallel orchestrator tracks completion by counting terminal nodes across all branches. When all branches finish, outputs aggregate in branch order.

A workflow that calls fifty APIs processes them concurrently. Parallel model comparisons return results as they stream in, not after the slowest finishes.

The DAG doesn't distinguish between "parallel branches" and "independent blocks that happen to be ready at the same time." Both execute concurrently. Parallelism emerges from workflow structure.

### Parallel Subflows

For repetitive parallel work, parallel subflows let you define a single subflow and configure the parallel block to run it N times or once per item in a collection. Behind the scenes, this expands to the same branch-indexed DAG structure.

## Loops

Loops present a challenge for DAGs (acyclic, but loops repeat). The executor expands loops into sentinel nodes during compilation: a sentinel start activates the first blocks inside the loop; when terminal blocks complete, they route to the sentinel end. The sentinel end evaluates the loop condition and returns "continue" (route back to start) or "exit" (activate blocks after the loop). The backward edge doesn't count as a dependency initially—it activates only if the loop continues.

When a loop continues, the executor doesn't re-execute blocks from scratch. It clears their execution state, restores incoming edges, so they become ready for the next pass. Loop scope updates: iteration increments, the next item loads (forEach), outputs from the previous iteration move to aggregated results.

## Conditions and Routers (LLM-Driven Routing)

Workflows branch based on runtime decisions. Condition blocks evaluate expressions; router blocks let an AI model choose which path to take based on context. Both are core to building adaptive workflows.

Router blocks: instead of hardcoding logic with if/else chains, you describe the options and let a language model decide. The model sees conversation context, evaluates which path makes sense, returns a selection.

The executor treats this selection as a routing decision. Each outgoing edge from a router carries metadata about which target block it represents. When the router completes, it returns the chosen block's ID. The edge manager activates only the matching edge; all others deactivate.

Deactivation cascades: if an edge deactivates, the executor recursively deactivates all edges downstream from its target—unless that target has other active incoming edges. Wasted work drops to zero.

Convergence handled through edge counting: when paths converge, the target has multiple incoming edges, each from a different upstream path. The edge manager tracks which edges activate. If a condition prunes one branch, that edge deactivates; the target becomes ready only when all remaining active incoming edges complete.

## Human in the Loop

AI workflows pause for approvals, wait for human feedback, stop to let someone review model output before continuing. Pauses can happen anywhere—mid-branch, inside a loop, across multiple parallel paths at once.

When a block returns pause metadata, the executor stops processing its outgoing edges. Instead it captures current execution state: every block output, every loop iteration, every parallel branch's progress, every routing decision, the exact topology of remaining dependencies in the DAG.

Each pause point gets a unique context ID encoding its position. A pause inside a loop at iteration 5 has a different ID than the same block at iteration 6. A pause in parallel branch 3 has a different ID than branch 4. Resume targeting is precise—you can resume specific pause points independently.

Multiple simultaneous pauses are supported. If three parallel branches each hit an approval block, all three pause, each with its own context ID. Resuming any one triggers continuation from that specific point.

The snapshot serializes everything needed to resume: block states, execution logs, loop and parallel scopes, routing decisions, workflow variables. Critical: DAG incoming edges are saved—which dependencies each node still has outstanding. This freezes the exact moment in time when execution paused, including partially-completed loops (iteration 7 of 100), in-flight parallel branches (12 of 50 complete), and conditional paths already pruned.

### Example

A while loop runs an agent with previous feedback as context. Agent output goes to a human-in-the-loop block, which pauses and sends a notification. The user reviews and provides feedback via the resume link. When resumed, feedback flows to a router that evaluates whether the output passes or needs revision. If it fails, the router saves feedback to a workflow variable and routes back to continue the loop. The agent receives this feedback on the next iteration. If it passes, the router exits the loop.

Each piece—loops, pause/resume, routing, variables—composes without glue because they're all first-class executor concepts.
