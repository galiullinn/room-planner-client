import { OrbitControls, OrthographicCamera } from "@react-three/drei";

export const Scene2D = () => {
  return (
    <>
      <OrthographicCamera
        makeDefault
        position={[0, 20, 0]}
        zoom={40}
        near={0.1}
        far={1000}
        up={[0, 0, -1]}
      />
      <OrbitControls
        makeDefault
        enableRotate={false}
        enablePan
        enableZoom
        zoomToCursor
        minZoom={10}
        maxZoom={480}
      />
    </>
  );
};