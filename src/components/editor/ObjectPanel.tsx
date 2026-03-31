'use client'

import { useState, useRef } from 'react'
import { useEditorStore } from '@/store/editorStore'

const TYPE_ICONS: Record<string, string> = {
  box: '⬜', sphere: '⚪', cylinder: '🔵',
  cone: '🔺', torus: '⭕', plane: '▭', imported: '📦',
}

export default function ObjectPanel() {
  const { objects, selectedId, selectObject, removeObject, toggleVisible, renameObject, duplicateObject } =
    useEditorStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const startRename = (id: string, currentName: string) => {
    setEditingId(id)
    setEditValue(currentName)
    setTimeout(() => inputRef.current?.select(), 50)
  }

  const commitRename = (id: string) => {
    if (editValue.trim()) renameObject(id, editValue.trim())
    setEditingId(null)
  }

  return (
    <div className="flex flex-col h-full bg-[#12122a] border-r border-[#2a2a4a]">
      <div className="px-3 py-2 border-b border-[#2a2a4a]">
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Scene ({objects.length})</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {objects.length === 0 && (
          <p className="text-center text-gray-600 text-xs mt-8 px-4">
            No objects yet.<br />Use the toolbar to add primitives.
          </p>
        )}
        {objects.map((obj) => (
          <div
            key={obj.id}
            onClick={() => selectObject(obj.id)}
            className={`flex items-center gap-2 px-3 py-2 cursor-pointer group transition-colors ${
              selectedId === obj.id
                ? 'bg-indigo-600/25 border-l-2 border-indigo-400'
                : 'hover:bg-[#1e1e3a] border-l-2 border-transparent'
            }`}
          >
            {/* Type icon */}
            <span className="text-sm shrink-0 opacity-70">{TYPE_ICONS[obj.type] ?? '📦'}</span>

            {/* Name / rename input */}
            <div className="flex-1 min-w-0">
              {editingId === obj.id ? (
                <input
                  ref={inputRef}
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => commitRename(obj.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename(obj.id)
                    if (e.key === 'Escape') setEditingId(null)
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full bg-[#0a0a20] border border-indigo-500 text-white text-xs rounded px-1 py-0.5 outline-none"
                />
              ) : (
                <span
                  className="text-xs text-gray-300 truncate block"
                  onDoubleClick={(e) => { e.stopPropagation(); startRename(obj.id, obj.name) }}
                >
                  {obj.name}
                </span>
              )}
            </div>

            {/* Actions (visible on hover or selected) */}
            <div className={`flex items-center gap-1 shrink-0 ${selectedId === obj.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
              {/* Visibility toggle */}
              <button
                title={obj.visible ? 'Hide' : 'Show'}
                onClick={(e) => { e.stopPropagation(); toggleVisible(obj.id) }}
                className="p-1 text-gray-500 hover:text-gray-200 text-xs rounded hover:bg-[#2a2a4a] transition-colors"
              >
                {obj.visible ? '👁' : '🚫'}
              </button>
              {/* Duplicate */}
              <button
                title="Duplicate (Ctrl+D)"
                onClick={(e) => { e.stopPropagation(); duplicateObject(obj.id) }}
                className="p-1 text-gray-500 hover:text-gray-200 text-xs rounded hover:bg-[#2a2a4a] transition-colors"
              >
                ⧉
              </button>
              {/* Delete */}
              <button
                title="Delete (Del)"
                onClick={(e) => { e.stopPropagation(); removeObject(obj.id) }}
                className="p-1 text-red-500 hover:text-red-300 text-xs rounded hover:bg-red-900/30 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
