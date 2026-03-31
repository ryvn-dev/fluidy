import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export type PrimitiveType = 'box' | 'sphere' | 'cylinder' | 'cone' | 'torus' | 'plane'
export type TransformMode = 'select' | 'translate' | 'rotate' | 'scale'
export type CSGOperation = 'union' | 'subtract' | 'intersect'

export interface MaterialConfig {
  color: string
  metalness: number
  roughness: number
  wireframe: boolean
  opacity: number
  transparent: boolean
}

export interface SceneObject {
  id: string
  name: string
  type: PrimitiveType | 'imported'
  visible: boolean
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  material: MaterialConfig
  // geometry params for primitives
  params?: Record<string, number>
}

interface HistoryEntry {
  objects: SceneObject[]
  selectedId: string | null
}

interface EditorState {
  objects: SceneObject[]
  selectedId: string | null
  transformMode: TransformMode
  history: HistoryEntry[]
  historyIndex: number

  // Actions
  addObject: (type: PrimitiveType) => void
  removeObject: (id: string) => void
  selectObject: (id: string | null) => void
  renameObject: (id: string, name: string) => void
  toggleVisible: (id: string) => void
  updateTransform: (
    id: string,
    transform: Partial<{ position: [number, number, number]; rotation: [number, number, number]; scale: [number, number, number] }>
  ) => void
  updateMaterial: (id: string, material: Partial<MaterialConfig>) => void
  setTransformMode: (mode: TransformMode) => void
  duplicateObject: (id: string) => void
  undo: () => void
  redo: () => void
  pushHistory: () => void
  importObjects: (objects: SceneObject[]) => void
  clearScene: () => void
}

const DEFAULT_MATERIAL: MaterialConfig = {
  color: '#7c9cbf',
  metalness: 0.1,
  roughness: 0.6,
  wireframe: false,
  opacity: 1,
  transparent: false,
}

const PRIMITIVE_DEFAULTS: Record<PrimitiveType, { name: string; params: Record<string, number> }> = {
  box: { name: 'Box', params: { width: 1, height: 1, depth: 1 } },
  sphere: { name: 'Sphere', params: { radius: 0.5, widthSegments: 32, heightSegments: 16 } },
  cylinder: { name: 'Cylinder', params: { radiusTop: 0.5, radiusBottom: 0.5, height: 1, radialSegments: 32 } },
  cone: { name: 'Cone', params: { radius: 0.5, height: 1, radialSegments: 32 } },
  torus: { name: 'Torus', params: { radius: 0.4, tube: 0.15, radialSegments: 16, tubularSegments: 48 } },
  plane: { name: 'Plane', params: { width: 2, height: 2 } },
}

let objectCounter = 0

function makeId() {
  return `obj_${Date.now()}_${objectCounter++}`
}

export const useEditorStore = create<EditorState>()(
  immer((set, get) => ({
    objects: [],
    selectedId: null,
    transformMode: 'translate',
    history: [],
    historyIndex: -1,

    pushHistory: () => {
      set((state) => {
        const entry: HistoryEntry = {
          objects: JSON.parse(JSON.stringify(state.objects)),
          selectedId: state.selectedId,
        }
        // Drop future history if we branched
        state.history = state.history.slice(0, state.historyIndex + 1)
        state.history.push(entry)
        if (state.history.length > 50) state.history.shift()
        state.historyIndex = state.history.length - 1
      })
    },

    addObject: (type) => {
      get().pushHistory()
      set((state) => {
        const defaults = PRIMITIVE_DEFAULTS[type]
        const count = state.objects.filter((o) => o.type === type).length
        const obj: SceneObject = {
          id: makeId(),
          name: count > 0 ? `${defaults.name} ${count + 1}` : defaults.name,
          type,
          visible: true,
          position: [0, 0, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          material: { ...DEFAULT_MATERIAL, color: randomColor() },
          params: { ...defaults.params },
        }
        state.objects.push(obj)
        state.selectedId = obj.id
      })
    },

    removeObject: (id) => {
      get().pushHistory()
      set((state) => {
        state.objects = state.objects.filter((o) => o.id !== id)
        if (state.selectedId === id) state.selectedId = null
      })
    },

    selectObject: (id) => {
      set((state) => { state.selectedId = id })
    },

    renameObject: (id, name) => {
      set((state) => {
        const obj = state.objects.find((o) => o.id === id)
        if (obj) obj.name = name
      })
    },

    toggleVisible: (id) => {
      set((state) => {
        const obj = state.objects.find((o) => o.id === id)
        if (obj) obj.visible = !obj.visible
      })
    },

    updateTransform: (id, transform) => {
      set((state) => {
        const obj = state.objects.find((o) => o.id === id)
        if (!obj) return
        if (transform.position) obj.position = transform.position
        if (transform.rotation) obj.rotation = transform.rotation
        if (transform.scale) obj.scale = transform.scale
      })
    },

    updateMaterial: (id, material) => {
      set((state) => {
        const obj = state.objects.find((o) => o.id === id)
        if (obj) Object.assign(obj.material, material)
      })
    },

    setTransformMode: (mode) => {
      set((state) => { state.transformMode = mode })
    },

    duplicateObject: (id) => {
      get().pushHistory()
      set((state) => {
        const obj = state.objects.find((o) => o.id === id)
        if (!obj) return
        const copy: SceneObject = JSON.parse(JSON.stringify(obj))
        copy.id = makeId()
        copy.name = `${obj.name} Copy`
        copy.position = [obj.position[0] + 0.5, obj.position[1], obj.position[2] + 0.5]
        state.objects.push(copy)
        state.selectedId = copy.id
      })
    },

    undo: () => {
      const { historyIndex, history } = get()
      if (historyIndex <= 0) return
      set((state) => {
        state.historyIndex = historyIndex - 1
        const entry = history[historyIndex - 1]
        state.objects = JSON.parse(JSON.stringify(entry.objects))
        state.selectedId = entry.selectedId
      })
    },

    redo: () => {
      const { historyIndex, history } = get()
      if (historyIndex >= history.length - 1) return
      set((state) => {
        state.historyIndex = historyIndex + 1
        const entry = history[historyIndex + 1]
        state.objects = JSON.parse(JSON.stringify(entry.objects))
        state.selectedId = entry.selectedId
      })
    },

    importObjects: (objects) => {
      get().pushHistory()
      set((state) => { state.objects = objects })
    },

    clearScene: () => {
      get().pushHistory()
      set((state) => {
        state.objects = []
        state.selectedId = null
      })
    },
  }))
)

function randomColor() {
  const palette = [
    '#7c9cbf', '#bf7c7c', '#7cbf88', '#bfb27c',
    '#9c7cbf', '#7cbfb8', '#bf9c7c', '#a8bf7c',
  ]
  return palette[Math.floor(Math.random() * palette.length)]
}
