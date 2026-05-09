# Realtime Collaboration in Sim

A high-level explanation of Sim's realtime collaborative workflow builder—operation queues to conflict resolution.

Nov 11, 2025 · Vikhyath Mondreti

## Why Multiplayer

When building Sim, the team noticed AI workflow development looked a lot like the design process Figma had already solved for. Product managers sketch user-facing flows, engineers configure integrations and APIs, domain experts validate business logic—often all at the same time. Traditional workflow builders force serial collaboration: one person edits, saves, exports, notifies the next person.

Multiplayer editing was the right approach, even though n8n and Make do not offer it.

## Architecture: Client-Server with WebSockets

Browser clients communicate with a standalone Node.js WebSocket server over persistent connections. When you open a workflow, your client joins a "workflow room." All operations—adding blocks, connecting edges, updating configurations—are synchronized through this connection.

### Server-Side: Source of Truth

Authoritative state in PostgreSQL across three normalized tables:
- `workflow_blocks`: metadata, positions, configurations, subblock values
- `workflow_edges`: connections with source/target handles
- `workflow_subflows`: loop and parallel container configurations with child node lists

The separation enables targeted updates (moving a block touches only `positionX`/`positionY` for that row), query optimization (different operations hit different tables with appropriate indexes), and separate channels (structural ops persist first; subblock value updates use a separate debounced channel with server-side coalescing—reducing DB writes from hundreds to dozens for a typing session).

Different broadcast strategies: position updates broadcast immediately for smooth collaborative dragging (optimistic), structural operations persist first for consistency (pessimistic).

### Client-Side: Optimistic Updates with Reconciliation

Clients maintain local copies in Zustand stores. Drag a block or type in a field, the UI updates immediately—optimistic rendering. Simultaneously, the client queues an operation to send to the server. If the server rejects, the client reconciles by retrying or reverting.

## The Operation Queue

Every state-modifying action generates an operation object with type, target (block/edge/subblock/variable), payload, workflow ID, user ID, status. Operations enqueue FIFO. The processor sends one at a time over the WebSocket, waiting for server confirmation before proceeding. Text edits coalesce server-side—a user typing 500 characters generates ~10 operations not 500.

Failed operations retry with exponential backoff (structural changes get 3 attempts, text edits 5). All retries fail → offline mode (queue cleared, UI read-only until manual refresh).

### Handling Dependent Operations

User A deletes a block while User B has a pending subblock update for that same block. User A's delete persists; the server broadcasts; User B's client immediately cancels all pending operations for that block (block-level + subblock); then removes the block from local state. No errors, no wasted requests.

## Conflict Resolution: Last-Writer-Wins with Timestamps

Every operation carries a client-generated timestamp. Conflicts → operation with latest timestamp wins. Simpler than Figma's operational transform, but sufficient: workflow building has lower conflict density than text editing—users typically work on different parts of the canvas.

Position conflicts: timestamp ordering. Both clients render local positions optimistically; the server persists both based on timestamps; clients converge to the latest.

Value conflicts (same text field): rarer; last-to-arrive wins. Subblock updates coalesce server-side within a 25ms window—whichever update reaches the server last is persisted, regardless of client timestamp.

## Undo/Redo

Local per-user stack that generates inverse operations sent through the same socket system as regular edits.

- Add block → Inverse: Remove block (with full snapshot)
- Remove block → Inverse: Add block (restoring from snapshot)
- Move block → Inverse: Move block (with original position)
- Update subblock → Inverse: Update subblock (with previous value)

Cmd+Z pops the latest operation, pushes to redo stack, executes the inverse via the operation queue. Other users see the inverse in real time, just like a manual edit.

Coalescing: dragging a block 50 small movements records start and end only. Removal snapshots: complete state of the removed entity travels with the undo entry; restoring works even if the workflow structure changed.

Per-user stacks: your undo history doesn't include others' changes. The system prunes invalid operations when entities are deleted by collaborators. Undoing a block addition that has edges from others: foreign-key constraints cascade—both block and dependent edges vanish, correctly.

## Conclusion

Multiplayer workflow building isn't a technical curiosity—it's how teams should work together to build AI agents. For collaborative editing of structured data: consider conflict density before reaching for OT/CRDT, separate high-frequency value updates from structural changes, and expose operation status to build user trust.
