// Canonical Sim workflow types, copied verbatim from
// github.com/simstudioai/sim @ packages/workflow-types/src/{blocks.ts,workflow.ts}
// Pulled 2026-05-07. This is the source of truth for any JSON our generator emits.
//
// Key facts the sim_primitives_cheatsheet.md got WRONG and we must fix:
//   1. blocks is a Record<string, BlockState>, NOT an array.
//   2. edges follow ReactFlow's Edge shape (id, source, target, sourceHandle,
//      targetHandle), NOT our invented {from, to}.
//   3. loops/parallels are TOP-LEVEL maps separate from blocks. Each references
//      nodes: string[] of member block IDs. There is no "parallel" or "loop"
//      block type with inline branches.
//   4. Block-level config lives in subBlocks: Record<string, SubBlockState> —
//      the user-facing form fields (model, prompt, code, etc.). subBlocks have
//      typed UI controls; values are string | number | string[][] | null.
//   5. Every block has a position: {x, y}. Workflows are spatially laid out.
//   6. Triggers aren't a separate top-level array. They're blocks with
//      triggerMode: true (or specific trigger block types).
//   7. SubflowType is only 'loop' | 'parallel'. Loop has 4 subtypes:
//      for | forEach | while | doWhile.

// ---- from blocks.ts ----

export type PrimitiveValueType =
  | 'string' | 'number' | 'boolean' | 'json' | 'array' | 'file' | 'file[]' | 'any'

export type SubBlockType =
  | 'short-input' | 'long-input' | 'dropdown' | 'combobox' | 'slider' | 'table'
  | 'code' | 'switch' | 'tool-input' | 'skill-input' | 'checkbox-list'
  | 'grouped-checkbox-list' | 'condition-input' | 'eval-input' | 'time-input'
  | 'oauth-input' | 'webhook-config' | 'schedule-info' | 'file-selector'
  | 'sheet-selector' | 'project-selector' | 'channel-selector' | 'user-selector'
  | 'folder-selector' | 'knowledge-base-selector' | 'knowledge-tag-filters'
  | 'document-selector' | 'document-tag-entry' | 'mcp-server-selector'
  | 'mcp-tool-selector' | 'mcp-dynamic-args' | 'input-format' | 'response-format'
  | 'filter-builder' | 'sort-builder' | 'file-upload' | 'input-mapping'
  | 'variables-input' | 'messages-input' | 'workflow-selector'
  | 'workflow-input-mapper' | 'text' | 'router-input' | 'table-selector' | 'modal'

export interface OutputCondition {
  field: string
  value: string | number | boolean | Array<string | number | boolean>
  not?: boolean
  and?: {
    field: string
    value: string | number | boolean | Array<string | number | boolean | undefined | null> | undefined | null
    not?: boolean
  }
}

export type OutputFieldDefinition =
  | PrimitiveValueType
  | {
      type: PrimitiveValueType
      description?: string
      condition?: OutputCondition
      hiddenFromDisplay?: boolean
    }

// ---- from workflow.ts ----

export const SUBFLOW_TYPES = { LOOP: 'loop', PARALLEL: 'parallel' } as const
export type SubflowType = typeof SUBFLOW_TYPES[keyof typeof SUBFLOW_TYPES]

export interface LoopConfig {
  nodes: string[]
  iterations: number
  loopType: 'for' | 'forEach' | 'while' | 'doWhile'
  forEachItems?: unknown[] | Record<string, unknown> | string
  whileCondition?: string
  doWhileCondition?: string
}

export interface ParallelConfig {
  nodes: string[]
  distribution?: unknown[] | Record<string, unknown> | string
  parallelType?: 'count' | 'collection'
}

export interface Position { x: number; y: number }

export interface BlockData {
  parentId?: string
  extent?: 'parent'
  width?: number
  height?: number
  collection?: any
  count?: number
  loopType?: 'for' | 'forEach' | 'while' | 'doWhile'
  whileCondition?: string
  doWhileCondition?: string
  parallelType?: 'collection' | 'count'
  type?: string
  canonicalModes?: Record<string, 'basic' | 'advanced'>
}

export interface SubBlockState {
  id: string
  type: SubBlockType
  value: string | number | string[][] | null
}

export interface BlockState {
  id: string
  type: string                         // 'agent' | 'function' | 'api' | 'condition' | ...
  name: string
  position: Position
  subBlocks: Record<string, SubBlockState>
  outputs: Record<string, OutputFieldDefinition>
  enabled: boolean
  horizontalHandles?: boolean
  height?: number
  advancedMode?: boolean
  triggerMode?: boolean
  data?: BlockData
  locked?: boolean
}

export interface Loop {
  id: string
  nodes: string[]
  iterations: number
  loopType: 'for' | 'forEach' | 'while' | 'doWhile'
  forEachItems?: any[] | Record<string, any> | string
  whileCondition?: string
  doWhileCondition?: string
  enabled: boolean
  locked?: boolean
}

export interface Parallel {
  id: string
  nodes: string[]
  distribution?: any[] | Record<string, any> | string
  count?: number
  parallelType?: 'count' | 'collection'
  enabled: boolean
  locked?: boolean
}

export interface Variable {
  id: string
  name: string
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'plain'
  value: unknown
}

// Edge shape comes from ReactFlow:
//   { id: string, source: string, target: string,
//     sourceHandle?: string, targetHandle?: string, type?: string, data?: any }

export interface WorkflowState {
  currentWorkflowId?: string | null
  blocks: Record<string, BlockState>
  edges: any[]                         // ReactFlow Edge[]
  loops: Record<string, Loop>
  parallels: Record<string, Parallel>
  metadata?: { name?: string; description?: string; exportedAt?: string }
  variables?: Record<string, Variable>
  lastSaved?: number
  lastUpdate?: number
}

// =====================================================================
// SerializedWorkflow — the EXECUTION wire format (apps/sim/serializer)
// =====================================================================
// This is what the engine actually runs and what should typically be
// emitted by the workflow generator. It's flatter and more declarative
// than WorkflowState. The serializer converts WorkflowState ↔ this.
//
// Key differences from WorkflowState:
//   - `connections` (array) replaces `edges` (also array). Same shape but
//     simpler: {source, target, sourceHandle?, targetHandle?, condition?}.
//   - Each block's user-facing config is collapsed into
//     `config: {tool: string, params: Record<string, unknown>}` —
//     no subBlocks map at this layer; the params have been resolved.
//   - Adds a top-level `version: string`.

export interface SerializedConnection {
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  condition?: {
    type: 'if' | 'else' | 'else if'
    expression?: string  // JS expression evaluated at runtime
  }
}

export interface SerializedBlock {
  id: string
  position: Position
  config: {
    tool: string                       // tool/block-type identifier
    params: Record<string, unknown>    // resolved param values
  }
  inputs: Record<string, unknown>      // ParamType per /blocks/types
  outputs: Record<string, OutputFieldDefinition>
  metadata?: {
    id: string
    name?: string
    description?: string
    category?: string
    icon?: string
    color?: string
  }
  enabled: boolean
  canonicalModes?: Record<string, 'basic' | 'advanced'>
}

export interface SerializedLoop {
  id: string
  nodes: string[]
  iterations: number
  loopType?: 'for' | 'forEach' | 'while' | 'doWhile'
  forEachItems?: any[] | Record<string, any> | string
  whileCondition?: string
  doWhileCondition?: string
}

export interface SerializedParallel {
  id: string
  nodes: string[]
  distribution?: any[] | Record<string, any> | string
  count?: number
  parallelType?: 'count' | 'collection'
}

export interface SerializedWorkflow {
  version: string
  blocks: SerializedBlock[]            // ARRAY, not Record — different from WorkflowState
  connections: SerializedConnection[]
  loops: Record<string, SerializedLoop>
  parallels?: Record<string, SerializedParallel>
}

// === GENERATOR GUIDANCE ===
// Default to emitting SerializedWorkflow (execution format). It's simpler
// and runs without conversion. Only emit WorkflowState if the artifact will
// be imported into the visual editor.
