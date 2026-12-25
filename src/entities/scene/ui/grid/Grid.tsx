import { Grid as GridHelper } from "@react-three/drei";
import { DoubleSide } from "three";
import { useGridVisibility } from "../../model/scene.store";

export const Grid = () => {
  const gridVisibility = useGridVisibility();

  return (
    <GridHelper
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={1}
      cellColor="#787878"
      sectionSize={1}
      sectionThickness={1}
      sectionColor="#787878"
      infiniteGrid={false}
      followCamera={false}
      visible={gridVisibility}
      side={DoubleSide}
    />
  );
};