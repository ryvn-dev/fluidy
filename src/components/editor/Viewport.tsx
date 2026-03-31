'use client'

import { useCallback, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, GizmoHelper, GizmoViewport, Environment, Stats } from '@react-three/drei'
import * as THREE from 'three'
import { useEditorStore } from '@/store/editorStore'
import SceneObject from './SceneObject'

export default function Viewport() {
  const { objects, selectedId, transformMode, selectObject, undo, redo, removeObject, duplicateObject } = useEditorStore()

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      const store = useEditorStore.getState()

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault()
        if (e.shiftKey) redo()
        else undo()
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault()
        if (store.selectedId) duplicateObject(store.selectedId)
        return
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (store.selectedId) removeObject(store.selectedId)
        return
      }

      switch (e.key.toLowerCase()) {
        case 'g': store.setTransformMode('translate'); break
        case 'r': store.setTransformMode('rotate'); break
        case 's': store.setTransformMode('scale'); break
        case 'escape': store.selectObject(null); break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [undo, redo, removeObject, duplicateObject])

  const handleCanvasClick = useCallback(() => {
    // deselect only if clicking empty space — handled by stopPropagation in SceneObject
  }, [])

  return (
    <div className="relative w-full h-full bg-[#1a1a2e]">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        camera={{ position: [4, 4, 6], fov: 50 }}
        onPointerMissed={() => selectObject(null)}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[8, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.4} />

        {/* Environment */}
        <Environment preset="city" background={false} />

        {/* Grid */}
        <Grid
          args={[20, 20]}
          position={[0, -0.001, 0]}
          cellColor="#3a3a5c"
          sectionColor="#5a5a8a"
          fadeDistance={25}
          infiniteGrid
        />

        {/* Objects */}
        {objects.map((obj) => (
          <SceneObject
            key={obj.id}
            object={obj}
            transformMode={transformMode}
            isSelected={obj.id === selectedId}
          />
        ))}

        {/* Camera controls — disabled when transforming */}
        <OrbitControls makeDefault enableDamping dampingFactor={0.08} />

        {/* Orientation gizmo */}
        <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport axisColors={['#ff6b6b', '#69db7c', '#74c0fc']} labelColor="white" />
        </GizmoHelper>

        {/* Perf stats (dev only) */}
        {process.env.NODE_ENV === 'development' && <Stats />}
      </Canvas>

      {/* Transform mode badge */}
      <div className="absolute bottom-4 left-4 flex gap-1 pointer-events-none">
        {(['translate', 'rotate', 'scale'] as const).map((mode) => (
          <span
            key={mode}
            className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wide ${
              transformMode === mode
                ? 'bg-indigo-500/90 text-white shadow-sm'
                : 'bg-[#12122a]/80 text-[#8888aa] border border-[#2a2a4a]'
            }`}
          >
            <span className="opacity-60 mr-0.5">{mode === 'translate' ? 'G' : mode === 'rotate' ? 'R' : 'S'}</span>
            {mode}
          </span>
        ))}
      </div>
    </div>
  )
}
