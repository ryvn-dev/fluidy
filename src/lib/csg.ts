import * as THREE from 'three'
import { SUBTRACTION, ADDITION, INTERSECTION, Brush, Evaluator } from 'three-bvh-csg'
import { SceneObject, CSGOperation } from '@/store/editorStore'

function buildBrush(obj: SceneObject): Brush {
  const p = obj.params ?? {}
  let geo: THREE.BufferGeometry

  switch (obj.type) {
    case 'sphere':
      geo = new THREE.SphereGeometry(p.radius ?? 0.5, p.widthSegments ?? 32, p.heightSegments ?? 16)
      break
    case 'cylinder':
      geo = new THREE.CylinderGeometry(p.radiusTop ?? 0.5, p.radiusBottom ?? 0.5, p.height ?? 1, p.radialSegments ?? 32)
      break
    case 'cone':
      geo = new THREE.ConeGeometry(p.radius ?? 0.5, p.height ?? 1, p.radialSegments ?? 32)
      break
    case 'torus':
      geo = new THREE.TorusGeometry(p.radius ?? 0.4, p.tube ?? 0.15, p.radialSegments ?? 16, p.tubularSegments ?? 48)
      break
    case 'plane':
      geo = new THREE.PlaneGeometry(p.width ?? 2, p.height ?? 2)
      break
    default:
      geo = new THREE.BoxGeometry(p.width ?? 1, p.height ?? 1, p.depth ?? 1)
  }

  const brush = new Brush(geo)
  brush.position.set(...obj.position)
  brush.rotation.set(...obj.rotation)
  brush.scale.set(...obj.scale)
  brush.updateMatrixWorld()
  return brush
}

const OP_MAP = {
  union: ADDITION,
  subtract: SUBTRACTION,
  intersect: INTERSECTION,
}

export interface CSGResult {
  geometry: THREE.BufferGeometry
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
}

export function performCSG(target: SceneObject, tool: SceneObject, op: CSGOperation): CSGResult | null {
  try {
    const evaluator = new Evaluator()
    const brushA = buildBrush(target)
    const brushB = buildBrush(tool)

    const result = evaluator.evaluate(brushA, brushB, OP_MAP[op])

    // Clean up
    brushA.geometry.dispose()
    brushB.geometry.dispose()

    return {
      geometry: result.geometry,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
    }
  } catch (err) {
    console.error('CSG operation failed:', err)
    return null
  }
}
