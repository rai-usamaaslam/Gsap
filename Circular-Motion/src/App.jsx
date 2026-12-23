import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Cyls from './Cyls'
const App = () => {

  return (
    <Canvas camera={{fov:35}}>
      <OrbitControls />
      <ambientLight />
      <Cyls/>

      </Canvas>

  )
}

export default App
