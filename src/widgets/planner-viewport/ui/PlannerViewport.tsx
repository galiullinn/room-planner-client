import { Canvas } from "@react-three/fiber";
import { Grid, useViewMode } from "@/entities/scene";
import { Scene2D } from "./Scene2D";
import { Scene3D } from "./Scene3D";
import styles from "./PlannerViewport.module.css";

interface PlannerViewportProps {
  className?: string;
}

export const PlannerViewport = (props: PlannerViewportProps) => {
  const { className } = props;
  const viewMode = useViewMode();

  return (
    <Canvas
      className={`${styles.viewport} ${className ?? ""}`}
      shadows={true}
    >
      {viewMode === "2d" ? <Scene2D /> : <Scene3D />}
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[10, 10, 5]}
        intensity={1}
        castShadow={true}
      />
      <Grid />
    </Canvas>
  );
};