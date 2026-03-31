'use client'

import { useState } from 'react'
import { useEditorStore, CSGOperation } from '@/store/editorStore'

const OPERATIONS: { op: CSGOperation; label: string; desc: string; icon: string }[] = [
  { op: 'union', label: 'Union', desc: 'Merge two objects', icon: '∪' },
  { op: 'subtract', label: 'Subtract', desc: 'Cut B from A', icon: '∖' },
  { op: 'intersect', label: 'Intersect', desc: 'Keep overlapping volume', icon: '∩' },
]

interface CSGPanelProps {
  onApply: (targetId: string, toolId: string, op: CSGOperation) => void
}

export default function CSGPanel({ onApply }: CSGPanelProps) {
  const { objects, selectedId } = useEditorStore()
  const [toolId, setToolId] = useState<string>('')
  const [operation, setOperation] = useState<CSGOperation>('subtract')

  const meshObjects = objects.filter((o) => o.visible)
  const targetObj = objects.find((o) => o.id === selectedId)
  const toolObj = objects.find((o) => o.id === toolId)

  const canApply = selectedId && toolId && selectedId !== toolId

  return (
    <div className="flex flex-col gap-3 p-3 bg-[#12122a] border-t border-[#2a2a4a]">
      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-gray-500">CSG Operations</span>
        <span className="text-[10px] text-gray-600">Boolean mesh ops</span>
      </div>

      {/* Object A (selected) */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] text-gray-500">Object A (target)</span>
        <div className={`px-2 py-1.5 rounded text-xs font-mono border ${
          targetObj ? 'text-indigo-300 border-indigo-500/40 bg-indigo-900/10' : 'text-gray-600 border-[#2a2a4a]'
        }`}>
          {targetObj ? targetObj.name : 'Select an object in the viewport'}
        </div>
      </div>

      {/* Operation */}
      <div className="flex gap-1">
        {OPERATIONS.map(({ op, label, icon }) => (
          <button
            key={op}
            title={op}
            onClick={() => setOperation(op)}
            className={`flex-1 py-1.5 rounded text-xs font-mono transition-colors ${
              operation === op
                ? 'bg-indigo-600 text-white'
                : 'bg-[#1e1e3a] text-gray-400 hover:text-gray-200 hover:bg-[#2a2a4a]'
            }`}
          >
            <span className="block text-base leading-none">{icon}</span>
            <span className="text-[9px]">{label}</span>
          </button>
        ))}
      </div>

      {/* Object B (tool) */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] text-gray-500">Object B (tool)</span>
        <select
          value={toolId}
          onChange={(e) => setToolId(e.target.value)}
          className="bg-[#1e1e3a] border border-[#3a3a5a] text-gray-300 text-xs rounded px-2 py-1.5 outline-none focus:border-indigo-500"
        >
          <option value="">— choose tool object —</option>
          {meshObjects
            .filter((o) => o.id !== selectedId)
            .map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
        </select>
      </div>

      <button
        disabled={!canApply}
        onClick={() => canApply && onApply(selectedId!, toolId, operation)}
        className="py-2 rounded text-xs font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-indigo-600 hover:bg-indigo-500 text-white"
      >
        Apply {OPERATIONS.find((o) => o.op === operation)?.label}
      </button>

      <p className="text-[10px] text-gray-600 leading-relaxed">
        {OPERATIONS.find((o) => o.op === operation)?.desc}.
        The result replaces Object A; Object B is removed.
      </p>
    </div>
  )
}
