import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF, ContactShadows } from '@react-three/drei';

import CanvasLoader from '../Loader';

const Trophy = () => {
  const trophy = useGLTF('./gold_trophy/scene.gltf');

  return (
    <mesh>
      {/* Balanced Studio Lighting */}
      <ambientLight intensity={2} /> 
      <directionalLight position={[0, 15, 10]} intensity={5} />
      <directionalLight position={[-15, 5, 5]} intensity={3} color="#915eff" />
      <pointLight position={[10, 10, 10]} intensity={4} />
      
      <spotLight
        position={[0, 25, 20]}
        angle={0.5}
        penumbra={1}
        intensity={6}
        castShadow
      />
      
      <primitive
        object={trophy.scene}
        scale={2.2}
        position={[0, -0.2, 0]} 
        rotation={[0, -0.2, 0]}
      />
    </mesh>
  );
};

const TrophyCanvas = () => {
  return (
    <Canvas
      shadows
      frameloop='demand' // Switched to demand for stability
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      camera={{ position: [0, 0, 10], fov: 25 }} 
    >
      <Suspense fallback={<CanvasLoader />}>
        <Trophy />
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={4}
        />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default TrophyCanvas;
