"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.current.appendChild(renderer.domElement)

    // Create multiple geometric shapes
    const geometry1 = new THREE.IcosahedronGeometry(1, 0)
    const geometry2 = new THREE.TorusGeometry(0.8, 0.3, 16, 100)
    const geometry3 = new THREE.OctahedronGeometry(1, 0)

    const material = new THREE.MeshPhongMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    })

    const mesh1 = new THREE.Mesh(geometry1, material)
    const mesh2 = new THREE.Mesh(geometry2, material)
    const mesh3 = new THREE.Mesh(geometry3, material)

    mesh1.position.set(-4, 2, 0)
    mesh2.position.set(4, -2, 0)
    mesh3.position.set(0, 3, -2)

    scene.add(mesh1, mesh2, mesh3)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    const pointLight1 = new THREE.PointLight(0x3b82f6, 1)
    const pointLight2 = new THREE.PointLight(0x8b5cf6, 1)

    pointLight1.position.set(5, 5, 5)
    pointLight2.position.set(-5, -5, 5)

    scene.add(ambientLight, pointLight1, pointLight2)

    camera.position.z = 8

    // Mouse movement
    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener("mousemove", handleMouseMove)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      mesh1.rotation.x += 0.005
      mesh1.rotation.y += 0.005
      mesh2.rotation.x -= 0.003
      mesh2.rotation.y -= 0.003
      mesh3.rotation.x += 0.004
      mesh3.rotation.y -= 0.004

      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
      geometry1.dispose()
      geometry2.dispose()
      geometry3.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0" style={{ mixBlendMode: "screen" }} />
}
