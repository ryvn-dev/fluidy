'use client'

import { useEditorStore, MaterialConfig } from '@/store/editorStore'

interface SliderProps {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (v: number) => void
}

function Slider({ label, value, min = 0, max = 1, step = 0.01, onChange }: SliderProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between">
        <span className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</span>
        <span className="text-[10px] text-gray-300 font-mono">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 appearance-none rounded-full bg-[#2a2a4a] accent-indigo-500 cursor-pointer"
      />
    </div>
  )
}

export default function MaterialPanel() {
  const { objects, selectedId, updateMaterial } = useEditorStore()
  const obj = objects.find((o) => o.id === selectedId)

  if (!obj) {
    return (
      <div className="flex flex-col h-full bg-[#12122a]">
        <div className="px-3 py-2 border-b border-[#2a2a4a]">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Properties</span>
        </div>
        <p className="text-center text-gray-600 text-xs mt-8 px-4">
          Select an object to edit its properties.
        </p>
      </div>
    )
  }

  const m = obj.material

  const update = (partial: Partial<MaterialConfig>) => updateMaterial(obj.id, partial)

  return (
    <div className="flex flex-col h-full bg-[#12122a] overflow-y-auto">
      <div className="px-3 py-2 border-b border-[#2a2a4a]">
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Properties</span>
      </div>

      <div className="flex flex-col gap-4 p-3">
        {/* Object name */}
        <div>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Name</span>
          <p className="text-sm text-indigo-300 font-mono truncate">{obj.name}</p>
        </div>

        {/* Transform info */}
        <div>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Transform</span>
          <div className="grid grid-cols-3 gap-1">
            {(['position', 'rotation', 'scale'] as const).map((prop) => (
              <div key={prop} className="text-[10px] text-gray-500">
                <span className="block text-gray-500 capitalize mb-0.5">{prop}</span>
                <span className="text-gray-400 font-mono">
                  {obj[prop].map((v: number) => v.toFixed(2)).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#2a2a4a]" />

        {/* Material */}
        <div>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Material</span>

          {/* Color */}
          <div className="flex items-center gap-2 mb-3">
            <label className="text-[10px] text-gray-400 uppercase tracking-wider">Color</label>
            <div className="flex items-center gap-2 ml-auto">
              <input
                type="color"
                value={m.color}
                onChange={(e) => update({ color: e.target.value })}
                className="w-8 h-6 rounded cursor-pointer border border-[#3a3a5a] bg-transparent"
              />
              <input
                type="text"
                value={m.color}
                onChange={(e) => {
                  if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) update({ color: e.target.value })
                }}
                className="w-20 bg-[#0a0a20] border border-[#3a3a5a] text-gray-300 text-[10px] font-mono px-2 py-1 rounded outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Slider label="Metalness" value={m.metalness} onChange={(v) => update({ metalness: v })} />
            <Slider label="Roughness" value={m.roughness} onChange={(v) => update({ roughness: v })} />
            <Slider label="Opacity" value={m.opacity} onChange={(v) => update({ opacity: v, transparent: v < 1 })} />
          </div>

          {/* Wireframe toggle */}
          <label className="flex items-center gap-2 mt-3 cursor-pointer">
            <div
              onClick={() => update({ wireframe: !m.wireframe })}
              className={`relative w-8 h-4 rounded-full transition-colors ${m.wireframe ? 'bg-indigo-600' : 'bg-[#3a3a5a]'}`}
            >
              <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${m.wireframe ? 'translate-x-4' : 'translate-x-0.5'}`} />
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Wireframe</span>
          </label>
        </div>

        {/* Geometry params */}
        {obj.params && Object.keys(obj.params).length > 0 && (
          <>
            <div className="border-t border-[#2a2a4a]" />
            <div>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Geometry</span>
              <div className="flex flex-col gap-2">
                {Object.entries(obj.params).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500 capitalize">{key}</span>
                    <span className="text-[10px] text-gray-300 font-mono">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
