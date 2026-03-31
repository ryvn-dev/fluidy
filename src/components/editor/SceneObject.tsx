'use client'

import { useRef, useCallback } from 'react'
import { ThreeEvent } from '@react-three/fiber'
import { TransformControls } from '@react-three/drei'
import * as THREE from 'three'
import { SceneObject as SceneObjectType, TransformMode, useEditorStore } from '@/store/editorStore'

interface Props {
  object: SceneObjectType
  transformMode: TransformMode
  isSelected: boolean
}

export default function SceneObject({ object, transformMode, isSelected }: Props) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const { selectObject, updateTransform } = useEditorStore()

  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation()
      selectObject(object.id)
    },
    [object.id, selectObject]
  )

  const handleTransformChange = useCallback(() => {
    if (!meshRef.current) return
    const m = meshRef.current
    updateTransform(object.id, {
      position: [m.position.x, m.position.y, m.position.z],
      rotation: [m.rotation.x, m.rotation.y, m.rotation.z],
      scale: [m.scale.x, m.scale.y, m.scale.z],
    })
  }, [object.id, updateTransform])

  if (!object.visible) return null

  const geo = buildGeometry(object)

  return (
    <>
      <mesh
        ref={meshRef}
        position={object.position}
        rotation={object.rotation}
        scale={object.scale}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        {geo}
        <meshStandardMaterial
          color={object.material.color}
          metalness={object.material.metalness}
          roughness={object.material.roughness}
          wireframe={object.material.wireframe}
          transparent={object.material.transparent}
          opacity={object.material.opacity}
        />
      </mesh>
      {isSelected && meshRef.current && (
        <TransformControls
          object={meshRef.current}
          mode={transformMode === 'select' ? 'translate' : transformMode}
          onObjectChange={handleTransformChange}
        />
      )}
    </>
  )
}

function buildGeometry(obj: SceneObjectType) {
  const p = obj.params ?? {}
  switch (obj.type) {
    case 'box':
      return <boxGeometry args={[p.width ?? 1, p.height ?? 1, p.depth ?? 1]} />
    case 'sphere':
      return <sphereGeometry args={[p.radius ?? 0.5, p.widthSegments ?? 32, p.heightSegments ?? 16]} />
    case 'cylinder':
      return <cylinderGeometry args={[p.radiusTop ?? 0.5, p.radiusBottom ?? 0.5, p.height ?? 1, p.radialSegments ?? 32]} />
    case 'cone':
      return <coneGeometry args={[p.radius ?? 0.5, p.height ?? 1, p.radialSegments ?? 32]} />
    case 'torus':
      return <torusGeometry args={[p.radius ?? 0.4, p.tube ?? 0.15, p.radialSegments ?? 16, p.tubularSegments ?? 48]} />
    case 'plane':
      return <planeGeometry args={[p.width ?? 2, p.height ?? 2]} />
    default:
      return <boxGeometry args={[1, 1, 1]} />
  }
}
