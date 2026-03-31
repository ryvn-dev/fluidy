'use client'

import { useState } from 'react'
import { useEditorStore, CSGOperation } from '@/store/editorStore'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const OPERATIONS: { op: CSGOperation; label: string; icon: string }[] = [
  { op: 'union',     label: 'Union',     icon: '∪' },
  { op: 'subtract',  label: 'Subtract',  icon: '∖' },
  { op: 'intersect', label: 'Intersect', icon: '∩' },
]

const OP_DESC: Record<CSGOperation, string> = {
  union:     'Merge two objects',
  subtract:  'Cut B from A',
  intersect: 'Keep overlapping volume',
}

interface CSGPanelProps {
  onApply: (targetId: string, toolId: string, op: CSGOperation) => void
}

export default function CSGPanel({ onApply }: CSGPanelProps) {
  const { objects, selectedId } = useEditorStore()
  const [toolId, setToolId] = useState<string>('')
  const [operation, setOperation] = useState<CSGOperation>('subtract')

  const meshObjects = objects.filter((o) => o.visible)
  const targetObj = objects.find((o) => o.id === selectedId)
  const canApply = selectedId && toolId && selectedId !== toolId

  return (
    <div className="flex flex-col gap-3 p-3 bg-[var(--color-surface)]">
      <div className="flex items-center gap-2">
        <span className="panel-header">CSG Operations</span>
        <span className="text-xs text-[var(--color-text-dim)]">Boolean mesh ops</span>
      </div>

      {/* Object A */}
      <div className="flex flex-col gap-1">
        <span className="panel-label">Object A (target)</span>
        <div className={`px-2 py-1.5 rounded text-xs font-medium border ${
          targetObj
            ? 'text-indigo-300 border-indigo-500/40 bg-indigo-900/10'
            : 'text-[var(--color-text-dim)] border-[var(--color-border)]'
        }`}>
          {targetObj ? targetObj.name : 'Select an object in the viewport'}
        </div>
      </div>

      {/* Operation */}
      <div className="flex gap-1">
        {OPERATIONS.map(({ op, label, icon }) => (
          <Button
            key={op}
            variant={operation === op ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setOperation(op)}
            className={`flex-1 flex-col h-auto py-2 gap-0.5 text-xs font-medium ${
              operation === op
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-3)]'
            }`}
          >
            <span className="text-base leading-none">{icon}</span>
            <span className="text-[11px]">{label}</span>
          </Button>
        ))}
      </div>

      {/* Object B */}
      <div className="flex flex-col gap-1">
        <span className="panel-label">Object B (tool)</span>
        <Select value={toolId} onValueChange={setToolId}>
          <SelectTrigger className="h-8 text-xs bg-[var(--color-surface-3)] border-[var(--color-border-2)] text-[var(--color-text)] focus:ring-[var(--color-accent)]">
            <SelectValue placeholder="— choose tool object —" />
          </SelectTrigger>
          <SelectContent className="bg-[var(--color-surface-2)] border-[var(--color-border)] text-[var(--color-text)]">
            {meshObjects
              .filter((o) => o.id !== selectedId)
              .map((o) => (
                <SelectItem
                  key={o.id}
                  value={o.id}
                  className="text-xs focus:bg-[var(--color-surface-3)] focus:text-[var(--color-text)]"
                >
                  {o.name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        disabled={!canApply}
        onClick={() => canApply && onApply(selectedId!, toolId, operation)}
        className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium py-2"
      >
        Apply {OPERATIONS.find((o) => o.op === operation)?.label}
      </Button>

      <p className="text-xs text-[var(--color-text-dim)] leading-relaxed">
        {OP_DESC[operation]}. The result replaces Object A; Object B is removed.
      </p>
    </div>
  )
}
