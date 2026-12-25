import { Button } from "@/shared/ui/button";
import { toggleGridVisibility, useGridVisibility } from "@/entities/scene";
import GridIcon from "@/shared/assets/icons/grid.svg?react";
import GridOffIcon from "@/shared/assets/icons/grid-off.svg?react";
import styles from "./GridVisibilitySwitcher.module.css";

interface GridVisibilitySwitcherProps {
  className?: string;
}

export const GridVisibilitySwitcher = (props: GridVisibilitySwitcherProps) => {
  const { className } = props;
  const gridVisibility = useGridVisibility();

  return (
    <Button
      className={`${styles.root} ${className ?? ""}`}
      onClick={toggleGridVisibility}
    >
      {
        gridVisibility
        ? <GridIcon width={20} height={20} />
        : <GridOffIcon width={20} height={20} />
      }
    </Button>
  );
};