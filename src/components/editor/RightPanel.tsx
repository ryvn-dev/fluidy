'use client'

import { useState } from 'react'
import MaterialPanel from './MaterialPanel'
import CSGPanel from './CSGPanel'
import { useEditorStore, CSGOperation } from '@/store/editorStore'

interface RightPanelProps {
  onCSGApply: (targetId: string, toolId: string, op: CSGOperation) => void
}

type Tab = 'properties' | 'csg'

export default function RightPanel({ onCSGApply }: RightPanelProps) {
  const [tab, setTab] = useState<Tab>('properties')
  const { selectedId } = useEditorStore()

  return (
    <div className="flex flex-col h-full bg-[#12122a] border-l border-[#2a2a4a]">
      {/* Tabs */}
      <div className="flex border-b border-[#2a2a4a] shrink-0">
        {(['properties', 'csg'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-[10px] uppercase tracking-widest transition-colors ${
              tab === t
                ? 'text-indigo-400 border-b-2 border-indigo-500 bg-[#0a0a20]'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {t === 'csg' ? 'Boolean / CSG' : t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === 'properties' && <MaterialPanel />}
        {tab === 'csg' && (
          <div className="h-full">
            {!selectedId && (
              <p className="text-center text-gray-600 text-xs mt-8 px-4">
                Select Object A in the viewport first.
              </p>
            )}
            {selectedId && <CSGPanel onApply={onCSGApply} />}
          </div>
        )}
      </div>
    </div>
  )
}
