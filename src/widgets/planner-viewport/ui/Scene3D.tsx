import { OrbitControls, PerspectiveCamera } from "@react-three/drei";

export const Scene3D = () => {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[8, 8, 8]}
        fov={50}
      />
      <OrbitControls
        makeDefault
        enableRotate
        enablePan
        enableZoom
        minDistance={2}
        maxDistance={100}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
};