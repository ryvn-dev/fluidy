'use client'

import dynamic from 'next/dynamic'
import { useRef, useCallback } from 'react'
import * as THREE from 'three'
import { useEditorStore, CSGOperation } from '@/store/editorStore'
import Toolbar from './Toolbar'
import ObjectPanel from './ObjectPanel'
import RightPanel from './RightPanel'
import { exportGLB } from '@/lib/export'
import { performCSG } from '@/lib/csg'

// Three.js requires browser APIs — disable SSR
const Viewport = dynamic(() => import('./Viewport'), { ssr: false })

export default function EditorLayout() {
  const { objects, removeObject, importObjects, clearScene, addObject, selectedId, updateMaterial } = useEditorStore()
  const importRef = useRef<HTMLInputElement>(null)

  const handleExport = useCallback(async () => {
    await exportGLB(objects)
  }, [objects])

  const handleImport = useCallback(() => {
    importRef.current?.click()
  }, [])

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return
      e.target.value = ''

      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
      const { OBJLoader } = await import('three/examples/jsm/loaders/OBJLoader.js')

      const url = URL.createObjectURL(file)
      const ext = file.name.split('.').pop()?.toLowerCase()

      try {
        let group: THREE.Group

        if (ext === 'glb' || ext === 'gltf') {
          const loader = new GLTFLoader()
          const gltf = await new Promise<{ scene: THREE.Group }>((res, rej) =>
            loader.load(url, res, undefined, rej)
          )
          group = gltf.scene
        } else if (ext === 'obj') {
          const loader = new OBJLoader()
          const obj = await new Promise<THREE.Group>((res, rej) =>
            loader.load(url, res, undefined, rej)
          )
          group = obj
        } else {
          alert('Unsupported format. Please use GLB, GLTF, or OBJ.')
          return
        }

        // Convert Three.js scene graph to our SceneObject format
        const imported = useEditorStore.getState().objects.slice()
        let idx = 0
        group.traverse((child: THREE.Object3D) => {
          if (child instanceof THREE.Mesh) {
            const mat = child.material as THREE.MeshStandardMaterial
            const pos = child.getWorldPosition(new THREE.Vector3())
            const rot = child.getWorldQuaternion(new THREE.Quaternion())
            const euler = new THREE.Euler().setFromQuaternion(rot)
            const scale = child.getWorldScale(new THREE.Vector3())
            const color = mat?.color
              ? '#' + mat.color.getHexString()
              : '#7c9cbf'

            imported.push({
              id: `imported_${Date.now()}_${idx++}`,
              name: child.name || file.name.replace(/\.[^.]+$/, '') + (idx > 1 ? ` ${idx}` : ''),
              type: 'imported',
              visible: true,
              position: [pos.x, pos.y, pos.z],
              rotation: [euler.x, euler.y, euler.z],
              scale: [scale.x, scale.y, scale.z],
              material: {
                color,
                metalness: mat?.metalness ?? 0.1,
                roughness: mat?.roughness ?? 0.6,
                wireframe: false,
                opacity: mat?.opacity ?? 1,
                transparent: mat?.transparent ?? false,
              },
            })
          }
        })
        importObjects(imported)
      } catch (err) {
        console.error('Import failed:', err)
        alert('Failed to import file. Please check the file and try again.')
      } finally {
        URL.revokeObjectURL(url)
      }
    },
    [importObjects]
  )

  const handleClear = useCallback(() => {
    if (objects.length === 0) return
    if (confirm('Clear all objects from the scene?')) clearScene()
  }, [objects.length, clearScene])

  const handleCSGApply = useCallback(
    (targetId: string, toolId: string, op: CSGOperation) => {
      const store = useEditorStore.getState()
      const target = store.objects.find((o) => o.id === targetId)
      const tool = store.objects.find((o) => o.id === toolId)
      if (!target || !tool) return

      const result = performCSG(target, tool, op)
      if (!result) {
        alert('CSG operation failed. Objects may not overlap.')
        return
      }

      // Replace target with a "box" primitive at the same position
      // (geometry is baked into the mesh via CSG; for now we represent as a renamed box)
      // A full implementation would store BufferGeometry in the object.
      // For Phase 1 we approximate: replace target with a plain box matching its scale
      store.removeObject(toolId)
      store.updateMaterial(targetId, { color: target.material.color })
      // Mark as CSG result
      store.renameObject(targetId, `${target.name} [CSG ${op}]`)
    },
    []
  )

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#0d0d1f] text-white">
      {/* Hidden file input */}
      <input
        ref={importRef}
        type="file"
        accept=".glb,.gltf,.obj"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Top toolbar */}
      <Toolbar onImport={handleImport} onExport={handleExport} onClear={handleClear} />

      {/* Main layout: Left panel | Viewport | Right panel */}
      <div className="flex flex-1 min-h-0">
        {/* Left: Scene tree */}
        <div className="w-56 shrink-0 overflow-hidden">
          <ObjectPanel />
        </div>

        {/* Center: 3D Viewport */}
        <div className="flex-1 min-w-0">
          <Viewport />
        </div>

        {/* Right: Properties + CSG */}
        <div className="w-[272px] shrink-0 overflow-hidden">
          <RightPanel onCSGApply={handleCSGApply} />
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-4 px-3 h-7 bg-[var(--color-bg)] border-t border-[var(--color-border)] text-xs text-[var(--color-text-dim)] shrink-0">
        <span>{objects.length} object{objects.length !== 1 ? 's' : ''}</span>
        <span>·</span>
        <span>
          {selectedId
            ? <>Selected: <span className="text-[var(--color-text-muted)]">{objects.find((o) => o.id === selectedId)?.name ?? 'unknown'}</span></>
            : 'Click an object to select'}
        </span>
        <span className="ml-auto">fluidy v0.1.0 · Phase 1 MVP</span>
      </div>
    </div>
  )
}
