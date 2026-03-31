'use client'

import { useState, useRef } from 'react'
import { useEditorStore } from '@/store/editorStore'
import Icon, { IconName } from './Icon'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'

const TYPE_ICON_NAMES: Record<string, IconName> = {
  box:      'Box',
  sphere:   'Sphere',
  cylinder: 'Cylinder',
  cone:     'Cone',
  torus:    'Torus',
  plane:    'Plane',
  imported: 'Mesh',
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
    <div className="flex flex-col h-full bg-[var(--color-surface)] border-r border-[var(--color-border)]">
      <div className="px-3 py-2.5 border-b border-[var(--color-border)] shrink-0">
        <span className="panel-header">Scene ({objects.length})</span>
      </div>

      <ScrollArea className="flex-1">
        {objects.length === 0 && (
          <p className="text-center text-[var(--color-text-dim)] text-xs mt-8 px-4 leading-relaxed">
            No objects yet.<br />Use the toolbar to add primitives.
          </p>
        )}
        {objects.map((obj) => (
          <div
            key={obj.id}
            onClick={() => selectObject(obj.id)}
            className={`flex items-center gap-2 px-3 py-2 cursor-pointer group transition-colors ${
              selectedId === obj.id
                ? 'bg-indigo-600/20 border-l-2 border-indigo-400'
                : 'hover:bg-[var(--color-surface-3)] border-l-2 border-transparent'
            }`}
          >
            {/* Type icon */}
            <Icon
              name={TYPE_ICON_NAMES[obj.type] ?? 'Mesh'}
              size={14}
              className="shrink-0 text-[var(--color-text-dim)]"
            />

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
                  className="w-full bg-[var(--color-bg)] border border-indigo-500 text-[var(--color-text)] text-xs rounded px-1.5 py-0.5 outline-none"
                />
              ) : (
                <span
                  className="text-sm text-[var(--color-text)] truncate block"
                  onDoubleClick={(e) => { e.stopPropagation(); startRename(obj.id, obj.name) }}
                >
                  {obj.name}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className={`flex items-center gap-0.5 shrink-0 ${selectedId === obj.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
              <Button
                variant="ghost"
                size="icon"
                title={obj.visible ? 'Hide' : 'Show'}
                onClick={(e) => { e.stopPropagation(); toggleVisible(obj.id) }}
                className="h-6 w-6 text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-3)]"
              >
                <Icon name={obj.visible ? 'Eye' : 'EyeOff'} size={13} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="Duplicate (Ctrl+D)"
                onClick={(e) => { e.stopPropagation(); duplicateObject(obj.id) }}
                className="h-6 w-6 text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-3)]"
              >
                <Icon name="Copy" size={13} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="Delete (Del)"
                onClick={(e) => { e.stopPropagation(); removeObject(obj.id) }}
                className="h-6 w-6 text-red-500 hover:text-red-300 hover:bg-[var(--color-danger-muted)]"
              >
                <Icon name="Trash" size={13} />
              </Button>
            </div>
          </div>
        ))}
      </ScrollArea>
    </div>
  )
}
