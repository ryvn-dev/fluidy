'use client'

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import MaterialPanel from './MaterialPanel'
import CSGPanel from './CSGPanel'
import { useEditorStore, CSGOperation } from '@/store/editorStore'

interface RightPanelProps {
  onCSGApply: (targetId: string, toolId: string, op: CSGOperation) => void
}

export default function RightPanel({ onCSGApply }: RightPanelProps) {
  const { selectedId } = useEditorStore()

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface)] border-l border-[var(--color-border)]">
      <Tabs defaultValue="properties" className="flex flex-col h-full">
        <TabsList className="w-full rounded-none border-b border-[var(--color-border)] bg-[var(--color-surface)] h-auto p-0 gap-0 shrink-0">
          {(['properties', 'csg'] as const).map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              className="flex-1 py-2.5 text-xs uppercase tracking-wider font-medium rounded-none
                data-[state=active]:bg-transparent data-[state=active]:text-indigo-400
                data-[state=active]:border-b-2 data-[state=active]:border-indigo-500
                data-[state=active]:shadow-none text-[var(--color-text-dim)]
                hover:text-[var(--color-text-muted)] transition-colors"
            >
              {t === 'csg' ? 'Boolean / CSG' : t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="properties" className="flex-1 mt-0 overflow-y-auto" style={{ scrollbarGutter: 'stable' }}>
          <MaterialPanel />
        </TabsContent>

        <TabsContent value="csg" className="flex-1 mt-0 overflow-y-auto">
          {!selectedId ? (
            <p className="text-center text-[var(--color-text-dim)] text-xs mt-8 px-4 leading-relaxed">
              Select Object A in the viewport first.
            </p>
          ) : (
            <CSGPanel onApply={onCSGApply} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
