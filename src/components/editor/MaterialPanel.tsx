'use client'

import { useEditorStore, MaterialConfig } from '@/store/editorStore'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface SliderRowProps {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (v: number) => void
}

function SliderRow({ label, value, min = 0, max = 1, step = 0.01, onChange }: SliderRowProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <Label className="panel-label">{label}</Label>
        <span className="text-xs text-[var(--color-text)] font-mono tabular-nums">{value.toFixed(2)}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        className="w-full"
      />
    </div>
  )
}

export default function MaterialPanel() {
  const { objects, selectedId, updateMaterial } = useEditorStore()
  const obj = objects.find((o) => o.id === selectedId)

  if (!obj) {
    return (
      <div className="flex flex-col h-full bg-[var(--color-surface)]">
        <p className="text-center text-[var(--color-text-dim)] text-xs mt-8 px-4 leading-relaxed">
          Select an object to edit its properties.
        </p>
      </div>
    )
  }

  const m = obj.material
  const update = (partial: Partial<MaterialConfig>) => updateMaterial(obj.id, partial)

  return (
    <div className="flex flex-col gap-4 p-3 bg-[var(--color-surface)]">
      {/* Object name */}
      <div>
        <span className="panel-header block mb-1">Name</span>
        <p className="text-sm text-indigo-300 font-medium truncate">{obj.name}</p>
      </div>

      {/* Transform */}
      <div>
        <span className="panel-header block mb-2">Transform</span>
        <div className="flex flex-col gap-2">
          {(['position', 'rotation', 'scale'] as const).map((prop) => (
            <div key={prop}>
              <span className="panel-label block mb-1 capitalize">{prop}</span>
              <div className="grid grid-cols-3 gap-1">
                {(['X', 'Y', 'Z'] as const).map((axis, i) => (
                  <div
                    key={axis}
                    className="flex items-center gap-1 bg-[var(--color-surface-3)] rounded px-1.5 py-1"
                  >
                    <span className={`text-[10px] font-bold font-mono leading-none ${
                      axis === 'X' ? 'text-red-400' :
                      axis === 'Y' ? 'text-green-400' :
                                     'text-blue-400'
                    }`}>{axis}</span>
                    <span className="text-xs font-mono tabular-nums text-[var(--color-text)]">
                      {obj[prop][i].toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--color-border)]" />

      {/* Material */}
      <div>
        <span className="panel-header block mb-3">Material</span>

        {/* Color */}
        <div className="flex items-center gap-2 mb-4">
          <Label className="panel-label">Color</Label>
          <div className="flex items-center gap-2 ml-auto">
            <input
              type="color"
              value={m.color}
              onChange={(e) => update({ color: e.target.value })}
              className="w-8 h-6 rounded cursor-pointer border border-[var(--color-border-2)] bg-transparent"
            />
            <Input
              type="text"
              value={m.color}
              onChange={(e) => {
                if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) update({ color: e.target.value })
              }}
              className="w-20 h-7 bg-[var(--color-surface-3)] border-[var(--color-border-2)] text-[var(--color-text)] text-xs font-mono px-2 focus-visible:ring-[var(--color-accent)]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <SliderRow label="Metalness" value={m.metalness} onChange={(v) => update({ metalness: v })} />
          <SliderRow label="Roughness" value={m.roughness} onChange={(v) => update({ roughness: v })} />
          <SliderRow label="Opacity"   value={m.opacity}   onChange={(v) => update({ opacity: v, transparent: v < 1 })} />
        </div>

        {/* Wireframe toggle */}
        <label className="flex items-center gap-2 mt-4 cursor-pointer">
          <div
            onClick={() => update({ wireframe: !m.wireframe })}
            className={`relative w-8 h-4 rounded-full transition-colors ${m.wireframe ? 'bg-indigo-600' : 'bg-[var(--color-border-2)]'}`}
          >
            <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform shadow-sm ${m.wireframe ? 'translate-x-4' : 'translate-x-0.5'}`} />
          </div>
          <span className="panel-label">Wireframe</span>
        </label>
      </div>

      {/* Geometry params */}
      {obj.params && Object.keys(obj.params).length > 0 && (
        <>
          <div className="border-t border-[var(--color-border)]" />
          <div>
            <span className="panel-header block mb-2">Geometry</span>
            <div className="flex flex-col gap-2">
              {Object.entries(obj.params).map(([key, val]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-xs text-[var(--color-text-dim)] capitalize">{key}</span>
                  <span className="text-xs text-[var(--color-text)] font-mono tabular-nums">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
