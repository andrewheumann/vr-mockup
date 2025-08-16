import * as THREE from 'three'
import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Html, OrbitControls, DragControls } from '@react-three/drei'
import { MathUtils } from 'three'

const material = new THREE.MeshStandardMaterial()
const geometries = [
  { geometry: new THREE.TetrahedronGeometry(2) },
  { geometry: new THREE.CylinderGeometry(0.8, 0.8, 2, 32) },
  { geometry: new THREE.ConeGeometry(1.1, 1.7, 32) },
  { geometry: new THREE.SphereGeometry(1.5, 32, 32) },
  { geometry: new THREE.IcosahedronGeometry(2) },
  { geometry: new THREE.TorusGeometry(1.1, 0.35, 16, 32) },
  { geometry: new THREE.OctahedronGeometry(2) },
  { geometry: new THREE.SphereGeometry(1.5, 32, 32) },
  { geometry: new THREE.BoxGeometry(2.5, 2.5, 2.5) }
]

function Geometries() {
  const n = 40
  const randProps = useMemo(() => Array.from({ length: n }, () => geometries[Math.floor(Math.random() * geometries.length)]), [])
  return randProps.map((prop, index) => {
    return (
      <Float key={index}>
        <mesh
          scale={MathUtils.randFloat(0.25, 0.5)}
          position={[MathUtils.randFloat(-8, 8), MathUtils.randFloat(-8, 8), MathUtils.randFloat(-8, 8)]}
          geometry={prop.geometry}
          material={material}
        />
      </Float>
    )
  })
}

function DraggableScreen({
  position,
  rotation,
  children,
  onDragStart,
  onDragEnd
}: {
  position: [number, number, number],
  rotation: [number, number, number],
  children: React.ReactNode,
  onDragStart: () => void,
  onDragEnd: () => void
}) {
  const [pos, setPos] = useState<[number, number, number]>([0, 0, 0])

  return (
    <group position={position} rotation={rotation}>
      <DragControls
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDrag={(localMatrix) => {
          // Extract position from the matrix and update the group position
          const newPos = new THREE.Vector3()
          localMatrix.decompose(newPos, new THREE.Quaternion(), new THREE.Vector3())
          setPos([newPos.x, newPos.y, newPos.z])
        }}
      >
        <mesh position={[0, 8, 0]} castShadow>
          <boxGeometry args={[2, 0.5, 0.2]} />
          <meshStandardMaterial color="gray" />
        </mesh>
      </DragControls>
      <group position={pos}>
        {children}
      </group>
    </group>
  )
}

function App() {
  const [orbitEnabled, setOrbitEnabled] = useState(true)

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 22.5] }}>
        <hemisphereLight groundColor="red" />
        <DraggableScreen
          position={[-20, 0, 0]}
          rotation={[0, Math.PI * 0.25, 0]}
          onDragStart={() => setOrbitEnabled(false)}
          onDragEnd={() => setOrbitEnabled(true)}
        >
          <Html style={{ userSelect: 'none' }} castShadow receiveShadow occlude="blending" transform>
            <iframe title="embed-left" width={500} height={400} src="https://threejs.org/" frameBorder={0} />
          </Html>
        </DraggableScreen>
        <DraggableScreen
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          onDragStart={() => setOrbitEnabled(false)}
          onDragEnd={() => setOrbitEnabled(true)}
        >
          <Html style={{ userSelect: 'none' }} castShadow receiveShadow occlude="blending" transform>
            <iframe title="embed" width={700} height={500} src="https://threejs.org/" frameBorder={0} />
          </Html>
        </DraggableScreen>
        <DraggableScreen
          position={[20, 0, 0]}
          rotation={[0, -Math.PI * 0.25, 0]}
          onDragStart={() => setOrbitEnabled(false)}
          onDragEnd={() => setOrbitEnabled(true)}
        >
          <Html style={{ userSelect: 'none' }} castShadow receiveShadow occlude="blending" transform>
            <iframe title="embed-right" width={500} height={400} src="https://threejs.org/" frameBorder={0} />
          </Html>
        </DraggableScreen>
        <Geometries />
        <Environment background preset="dawn" blur={0.8} />
        <ContactShadows position={[0, -9, 0]} opacity={0.7} scale={40} blur={1} />
        <OrbitControls enabled={orbitEnabled} />
      </Canvas>
    </div>
  )
}

export default App
