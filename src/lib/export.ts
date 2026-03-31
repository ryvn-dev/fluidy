import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { SceneObject } from '@/store/editorStore'

function buildMesh(obj: SceneObject): THREE.Mesh {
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

  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(obj.material.color),
    metalness: obj.material.metalness,
    roughness: obj.material.roughness,
    transparent: obj.material.transparent,
    opacity: obj.material.opacity,
  })

  const mesh = new THREE.Mesh(geo, mat)
  mesh.name = obj.name
  mesh.position.set(...obj.position)
  mesh.rotation.set(...obj.rotation)
  mesh.scale.set(...obj.scale)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

export async function exportGLB(objects: SceneObject[]): Promise<void> {
  const scene = new THREE.Scene()
  for (const obj of objects) {
    if (obj.visible) scene.add(buildMesh(obj))
  }

  const exporter = new GLTFExporter()
  const glb = await new Promise<ArrayBuffer>((resolve, reject) => {
    exporter.parse(scene, (result) => resolve(result as ArrayBuffer), reject, { binary: true })
  })

  const blob = new Blob([glb], { type: 'model/gltf-binary' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'fluidy-model.glb'
  a.click()
  URL.revokeObjectURL(url)

  // Dispose resources
  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry.dispose()
      ;(child.material as THREE.Material).dispose()
    }
  })
}
