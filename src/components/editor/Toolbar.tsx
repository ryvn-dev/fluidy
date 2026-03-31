'use client'

import { useEditorStore, PrimitiveType, TransformMode } from '@/store/editorStore'

const PRIMITIVES: { type: PrimitiveType; label: string; icon: string }[] = [
  { type: 'box', label: 'Box', icon: '⬜' },
  { type: 'sphere', label: 'Sphere', icon: '⚪' },
  { type: 'cylinder', label: 'Cylinder', icon: '🔵' },
  { type: 'cone', label: 'Cone', icon: '🔺' },
  { type: 'torus', label: 'Torus', icon: '⭕' },
  { type: 'plane', label: 'Plane', icon: '▭' },
]

const TRANSFORM_MODES: { mode: TransformMode; label: string; key: string; icon: string }[] = [
  { mode: 'select', label: 'Select', key: 'V', icon: '↖' },
  { mode: 'translate', label: 'Move', key: 'G', icon: '✛' },
  { mode: 'rotate', label: 'Rotate', key: 'R', icon: '↻' },
  { mode: 'scale', label: 'Scale', key: 'S', icon: '⤡' },
]

interface ToolbarProps {
  onImport: () => void
  onExport: () => void
  onClear: () => void
}

export default function Toolbar({ onImport, onExport, onClear }: ToolbarProps) {
  const { addObject, transformMode, setTransformMode, undo, redo } = useEditorStore()

  return (
    <div className="flex items-center gap-2 px-3 h-12 bg-[#12122a] border-b border-[#2a2a4a] select-none shrink-0">
      {/* Brand */}
      <span className="text-indigo-400 font-bold text-base tracking-tight mr-2">fluidy</span>
      <div className="w-px h-6 bg-[#2a2a4a]" />

      {/* Transform mode */}
      <div className="flex items-center gap-1">
        {TRANSFORM_MODES.map(({ mode, label, key, icon }) => (
          <button
            key={mode}
            title={`${label} (${key})`}
            onClick={() => setTransformMode(mode)}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-mono transition-colors ${
              transformMode === mode
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:bg-[#2a2a4a] hover:text-gray-200'
            }`}
          >
            <span className="text-sm">{icon}</span>
            <span className="hidden sm:inline">{label}</span>
            <span className="text-[10px] opacity-50">{key}</span>
          </button>
        ))}
      </div>

      <div className="w-px h-6 bg-[#2a2a4a]" />

      {/* Undo / Redo */}
      <div className="flex items-center gap-1">
        <button
          title="Undo (Ctrl+Z)"
          onClick={undo}
          className="px-2 py-1 text-gray-400 hover:text-gray-200 hover:bg-[#2a2a4a] rounded text-xs font-mono transition-colors"
        >
          ↩ Undo
        </button>
        <button
          title="Redo (Ctrl+Shift+Z)"
          onClick={redo}
          className="px-2 py-1 text-gray-400 hover:text-gray-200 hover:bg-[#2a2a4a] rounded text-xs font-mono transition-colors"
        >
          ↪ Redo
        </button>
      </div>

      <div className="w-px h-6 bg-[#2a2a4a]" />

      {/* Add primitives */}
      <div className="flex items-center gap-1">
        <span className="text-[10px] text-gray-500 uppercase tracking-wider mr-1">Add</span>
        {PRIMITIVES.map(({ type, label, icon }) => (
          <button
            key={type}
            title={`Add ${label}`}
            onClick={() => addObject(type)}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs text-gray-300 hover:bg-indigo-600/30 hover:text-indigo-300 border border-transparent hover:border-indigo-500/40 transition-colors"
          >
            <span>{icon}</span>
            <span className="hidden md:inline">{label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1" />

      {/* File ops */}
      <div className="flex items-center gap-1">
        <button
          title="Import GLB/OBJ"
          onClick={onImport}
          className="px-3 py-1 rounded text-xs text-gray-300 hover:bg-[#2a2a4a] border border-[#3a3a5a] hover:border-indigo-500/50 transition-colors"
        >
          ↑ Import
        </button>
        <button
          title="Export GLB"
          onClick={onExport}
          className="px-3 py-1 rounded text-xs bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
        >
          ↓ Export GLB
        </button>
        <button
          title="Clear scene"
          onClick={onClear}
          className="px-2 py-1 rounded text-xs text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-colors"
        >
          ✕ Clear
        </button>
      </div>
    </div>
  )
}
