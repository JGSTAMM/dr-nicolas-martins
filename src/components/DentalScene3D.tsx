'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export interface DentalScene3DProps {
  variant?: 'landing' | 'links'
}

// Polynomial smooth minimum for organic anatomical blending
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

// Smooth maximum for organic carving (occlusal fossa, grooves, furcation)
function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k)
}

function sdSphere(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  r: number
): number {
  const dx = px - cx
  const dy = py - cy
  const dz = pz - cz
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r
}

function sdRoundedBox(
  px: number,
  py: number,
  pz: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const qx = Math.abs(px) - bx
  const qy = Math.abs(py) - by
  const qz = Math.abs(pz) - bz
  const mx = Math.max(qx, 0)
  const my = Math.max(qy, 0)
  const mz = Math.max(qz, 0)
  return (
    Math.sqrt(mx * mx + my * my + mz * mz) +
    Math.min(Math.max(qx, Math.max(qy, qz)), 0) -
    r
  )
}

function sdTaperedCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r1: number,
  r2: number
): number {
  const bax = bx - ax
  const bay = by - ay
  const baz = bz - az
  const pax = px - ax
  const pay = py - ay
  const paz = pz - az
  const baDot = bax * bax + bay * bay + baz * baz
  const h = Math.min(
    Math.max((pax * bax + pay * bay + paz * baz) / baDot, 0),
    1
  )
  const dx = pax - bax * h
  const dy = pay - bay * h
  const dz = paz - baz * h
  const r = r1 + (r2 - r1) * h
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r
}

// Signed Distance Field for an Anatomical 3D Molar Tooth
function molarSDF(x: number, y: number, z: number): number {
  // Subtle organic cervical constriction around y = -0.05
  const neckFactor = Math.exp(-Math.pow((y + 0.08) * 2.2, 2)) * 0.12
  const wx = x * (1 + neckFactor)
  const wz = z * (1 + neckFactor)

  // 1. Main Crown Body (rounded molar block)
  let d = sdRoundedBox(wx, y - 0.56, wz, 0.52, 0.34, 0.44, 0.36)

  // 2. Cervical Trunk connecting crown to root bifurcation
  const trunk = sdRoundedBox(wx, y - 0.06, wz, 0.38, 0.24, 0.32, 0.26)
  d = smin(d, trunk, 0.18)

  // 3. Four Anatomical Occlusal Cusps (mesiobuccal, distobuccal, mesiolingual, distolingual)
  const cuspRadius = 0.42
  const cuspY = 0.84
  const cuspX = 0.42
  const cuspZ = 0.34

  const c1 = sdSphere(wx, y, wz, cuspX, cuspY, cuspZ, cuspRadius)
  const c2 = sdSphere(wx, y, wz, -cuspX, cuspY, cuspZ, cuspRadius)
  const c3 = sdSphere(wx, y, wz, cuspX, cuspY, -cuspZ, cuspRadius)
  const c4 = sdSphere(wx, y, wz, -cuspX, cuspY, -cuspZ, cuspRadius)

  d = smin(d, c1, 0.2)
  d = smin(d, c2, 0.2)
  d = smin(d, c3, 0.2)
  d = smin(d, c4, 0.2)

  // 4. Central Occlusal Fossa & Developmental Cross Grooves
  const centralPit = sdSphere(wx, y, wz, 0, 1.38, 0, 0.44)
  d = smax(d, -centralPit, 0.14)

  const grooveX = sdTaperedCapsule(
    wx,
    y,
    wz,
    -0.65,
    1.22,
    0,
    0.65,
    1.22,
    0,
    0.15,
    0.15
  )
  const grooveZ = sdTaperedCapsule(
    wx,
    y,
    wz,
    0,
    1.22,
    -0.52,
    0,
    1.22,
    0.52,
    0.15,
    0.15
  )
  d = smax(d, -grooveX, 0.08)
  d = smax(d, -grooveZ, 0.08)

  // 5. Two Curved Anatomical Molar Roots (Mesial & Distal with natural apical curve)
  const leftRootUpper = sdTaperedCapsule(
    x,
    y,
    z,
    -0.32,
    -0.05,
    0.0,
    -0.48,
    -0.84,
    -0.04,
    0.31,
    0.2
  )
  const leftRootLower = sdTaperedCapsule(
    x,
    y,
    z,
    -0.48,
    -0.84,
    -0.04,
    -0.28,
    -1.52,
    -0.1,
    0.2,
    0.06
  )
  const leftRoot = smin(leftRootUpper, leftRootLower, 0.12)

  const rightRootUpper = sdTaperedCapsule(
    x,
    y,
    z,
    0.32,
    -0.05,
    0.0,
    0.46,
    -0.84,
    0.04,
    0.31,
    0.2
  )
  const rightRootLower = sdTaperedCapsule(
    x,
    y,
    z,
    0.46,
    -0.84,
    0.04,
    0.26,
    -1.48,
    0.1,
    0.2,
    0.06
  )
  const rightRoot = smin(rightRootUpper, rightRootLower, 0.12)

  d = smin(d, leftRoot, 0.18)
  d = smin(d, rightRoot, 0.18)

  // Clean furcation arch between the two roots
  const furcation = sdSphere(x, y, z, 0, -0.78, 0, 0.25)
  d = smax(d, -furcation, 0.08)

  return d
}

function molarGradient(x: number, y: number, z: number): [number, number, number] {
  const eps = 0.0025
  const dx = molarSDF(x + eps, y, z) - molarSDF(x - eps, y, z)
  const dy = molarSDF(x, y + eps, z) - molarSDF(x, y - eps, z)
  const dz = molarSDF(x, y, z + eps) - molarSDF(x, y, z - eps)
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1
  return [dx / len, dy / len, dz / len]
}

// Generates a smooth manifold 3D BufferGeometry using Surface Nets
function createAnatomicalToothGeometry(): THREE.BufferGeometry {
  const nx = 44
  const ny = 52
  const nz = 40

  const minX = -1.35
  const maxX = 1.35
  const minY = -1.78
  const maxY = 1.42
  const minZ = -1.2
  const maxZ = 1.2

  const dx = (maxX - minX) / (nx - 1)
  const dy = (maxY - minY) / (ny - 1)
  const dz = (maxZ - minZ) / (nz - 1)

  const field = new Float32Array(nx * ny * nz)
  const idx = (ix: number, iy: number, iz: number) =>
    (iz * ny + iy) * nx + ix

  for (let iz = 0; iz < nz; iz++) {
    const z = minZ + iz * dz
    for (let iy = 0; iy < ny; iy++) {
      const y = minY + iy * dy
      for (let ix = 0; ix < nx; ix++) {
        const x = minX + ix * dx
        field[idx(ix, iy, iz)] = molarSDF(x, y, z)
      }
    }
  }

  const cellVertexIndex = new Int32Array(nx * ny * nz).fill(-1)
  const positions: number[] = []
  const normals: number[] = []

  const cornerOffsets = [
    [0, 0, 0],
    [1, 0, 0],
    [0, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ]

  const cubeEdges = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]

  // 1. Place one vertex inside each active surface cell
  for (let iz = 0; iz < nz - 1; iz++) {
    for (let iy = 0; iy < ny - 1; iy++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        let mask = 0
        const vals = new Float32Array(8)
        for (let c = 0; c < 8; c++) {
          const [ox, oy, oz] = cornerOffsets[c]
          const v = field[idx(ix + ox, iy + oy, iz + oz)]
          vals[c] = v
          if (v < 0) mask |= 1 << c
        }

        if (mask === 0 || mask === 255) continue

        let sx = 0
        let sy = 0
        let sz = 0
        let crossings = 0

        for (let e = 0; e < 12; e++) {
          const [a, b] = cubeEdges[e]
          const va = vals[a]
          const vb = vals[b]
          if ((va < 0) !== (vb < 0)) {
            const t = va / (va - vb)
            const [ax, ay, az] = cornerOffsets[a]
            const [bx, by, bz] = cornerOffsets[b]
            sx += ax + (bx - ax) * t
            sy += ay + (by - ay) * t
            sz += az + (bz - az) * t
            crossings++
          }
        }

        let vx = minX + (ix + sx / crossings) * dx
        let vy = minY + (iy + sy / crossings) * dy
        let vz = minZ + (iz + sz / crossings) * dz

        // Two Newton projection steps onto zero-isosurface for silky enamel finish
        for (let step = 0; step < 2; step++) {
          const f = molarSDF(vx, vy, vz)
          const [gx, gy, gz] = molarGradient(vx, vy, vz)
          vx -= f * gx * 0.65
          vy -= f * gy * 0.65
          vz -= f * gz * 0.65
        }

        const [nxv, nyv, nzv] = molarGradient(vx, vy, vz)
        const vId = positions.length / 3
        cellVertexIndex[idx(ix, iy, iz)] = vId
        positions.push(vx, vy, vz)
        normals.push(nxv, nyv, nzv)
      }
    }
  }

  // 2. Connect surface cell vertices with properly oriented quads
  const indices: number[] = []
  const emitQuad = (
    c00: number,
    c10: number,
    c11: number,
    c01: number,
    flip: boolean
  ) => {
    if (c00 < 0 || c10 < 0 || c11 < 0 || c01 < 0) return
    if (!flip) {
      indices.push(c00, c10, c11, c00, c11, c01)
    } else {
      indices.push(c00, c11, c10, c00, c01, c11)
    }
  }

  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const v0 = field[idx(ix, iy, iz)] < 0

        // Edge along +X
        if (ix < nx - 1) {
          const v1 = field[idx(ix + 1, iy, iz)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix, iy - 1, iz - 1)],
              cellVertexIndex[idx(ix, iy, iz - 1)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix, iy - 1, iz)],
              !v0
            )
          }
        }

        // Edge along +Y
        if (iy < ny - 1) {
          const v1 = field[idx(ix, iy + 1, iz)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix - 1, iy, iz - 1)],
              cellVertexIndex[idx(ix - 1, iy, iz)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix, iy, iz - 1)],
              !v0
            )
          }
        }

        // Edge along +Z
        if (iz < nz - 1) {
          const v1 = field[idx(ix, iy, iz + 1)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix - 1, iy - 1, iz)],
              cellVertexIndex[idx(ix, iy - 1, iz)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix - 1, iy, iz)],
              !v0
            )
          }
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  )
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  geometry.computeBoundingSphere()
  return geometry
}

export default function DentalScene3D({
  variant = 'landing',
}: DentalScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isSupported, setIsSupported] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    try {
      const testCanvas = document.createElement('canvas')
      const gl =
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl')
      if (!gl) {
        setIsSupported(false)
        return
      }
    } catch {
      setIsSupported(false)
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0, 9.2)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const masterGroup = new THREE.Group()
    scene.add(masterGroup)

    // Anatomical 3D Molar Tooth (Pearlescent Porcelain under Gold Studio Lighting)
    const toothGeometry = createAnatomicalToothGeometry()
    const toothMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xfaf8f5),
      emissive: new THREE.Color(0x1f190e),
      emissiveIntensity: 0.14,
      roughness: 0.14,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.65,
      sheenColor: new THREE.Color(0xf5e1a4),
      reflectivity: 0.95,
    })

    const toothMesh = new THREE.Mesh(toothGeometry, toothMaterial)
    toothMesh.scale.setScalar(1.08)
    masterGroup.add(toothMesh)

    // Golden Precision Orbital Rings
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xd4af37),
      metalness: 0.94,
      roughness: 0.18,
      emissive: new THREE.Color(0x876514),
      emissiveIntensity: 0.25,
    })

    const ringGeometry1 = new THREE.TorusGeometry(2.35, 0.022, 16, 120)
    const ringMesh1 = new THREE.Mesh(ringGeometry1, ringMaterial)
    ringMesh1.rotation.x = Math.PI / 2.8
    ringMesh1.rotation.y = 0.25
    masterGroup.add(ringMesh1)

    const ringGeometry2 = new THREE.TorusGeometry(2.68, 0.014, 16, 120)
    const ringMesh2 = new THREE.Mesh(ringGeometry2, ringMaterial)
    ringMesh2.rotation.y = Math.PI / 3.5
    ringMesh2.rotation.x = -Math.PI / 5
    masterGroup.add(ringMesh2)

    // Floating Golden Particles
    const particleCount = 60
    const particleGeometry = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 2.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      particlePositions[i * 3 + 2] = radius * Math.cos(phi)
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    )

    const particleMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(0xf5e1a4),
      size: 0.068,
      transparent: true,
      opacity: 0.85,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    masterGroup.add(particles)

    // Studio Lighting Setup for Porcelain Highlights & Gold Reflections on Black
    const ambientLight = new THREE.AmbientLight(0xfff8eb, 1.15)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf5e1a4, 1.55)
    fillLight.position.set(-6, 3, 4)
    scene.add(fillLight)

    const goldenRimLight = new THREE.DirectionalLight(0xd4af37, 2.6)
    goldenRimLight.position.set(-5, -4, -5)
    scene.add(goldenRimLight)

    const goldAccentLight = new THREE.PointLight(0xd4af37, 2.1, 18)
    goldAccentLight.position.set(2, -4, 3)
    scene.add(goldAccentLight)

    // Interactive State (Mouse + Scroll Parallax)
    let targetMouseX = 0
    let targetMouseY = 0
    let currentMouseX = 0
    let currentMouseY = 0
    let targetScroll = 0
    let currentScroll = 0

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    let animationFrameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const elapsed = clock.getElapsedTime()
      const isDesktop = window.innerWidth >= 1024

      currentMouseX += (targetMouseX - currentMouseX) * 0.06
      currentMouseY += (targetMouseY - currentMouseY) * 0.06
      currentScroll += (targetScroll - currentScroll) * 0.07

      if (variant === 'landing' && isDesktop) {
        // Hero starts clearly framed on the right, then glides smoothly across the background on scroll
        const baseOffsetX = Math.cos(currentScroll * Math.PI * 1.4) * 2.15
        const baseOffsetY =
          0.15 + Math.sin(currentScroll * Math.PI * 2) * 0.35
        masterGroup.position.x = baseOffsetX + currentMouseX * 0.28
        masterGroup.position.y = baseOffsetY - currentMouseY * 0.22
        masterGroup.position.z = -Math.sin(currentScroll * Math.PI) * 1.1
        masterGroup.scale.setScalar(1.02 - currentScroll * 0.14)
      } else {
        // Mobile or /links page: gentle centered background presence
        masterGroup.position.x = currentMouseX * 0.2
        masterGroup.position.y = 0.2 - currentMouseY * 0.15
        masterGroup.position.z = -1.2
        masterGroup.scale.setScalar(isDesktop ? 0.95 : 0.78)
      }

      if (!prefersReducedMotion) {
        toothMesh.position.y = Math.sin(elapsed * 1.15) * 0.1
        masterGroup.rotation.y =
          elapsed * 0.24 + currentScroll * Math.PI * 2 + currentMouseX * 0.65
        masterGroup.rotation.x =
          0.12 +
          Math.sin(elapsed * 0.65) * 0.08 +
          currentMouseY * 0.35 +
          currentScroll * 0.25
        masterGroup.rotation.z = -0.06 + Math.sin(currentScroll * Math.PI) * 0.12

        ringMesh1.rotation.z = elapsed * 0.32
        ringMesh2.rotation.z = -elapsed * 0.25
        particles.rotation.y = -elapsed * 0.12
      }

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      renderer.dispose()
      toothGeometry.dispose()
      toothMaterial.dispose()
      ringGeometry1.dispose()
      ringGeometry2.dispose()
      ringMaterial.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [variant])

  if (!isSupported) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    />
  )
}
