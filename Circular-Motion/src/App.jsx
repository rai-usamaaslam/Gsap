import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import{Bloom,EffectComposer} from '@react-three/postprocessing'
import Cyls from './Cyls'
const App = () => {

  return (
    <Canvas flat camera={{ fov: 40 }}>
      <OrbitControls />
      <ambientLight />
      <Cyls />
      <EffectComposer>
        <Bloom
          intensity={3.0} // The bloom intensity.
          luminanceThreshold={0} // luminance threshold. Raise this value to mask out darker elements in the scene.
          luminanceSmoothing={0} // smoothness of the luminance threshold. Range is [0, 1]
          mipmapBlur // Enables or disables
        />

      </EffectComposer>
    </Canvas>
  );
}

export default App
