import { Button } from "@/shared/ui/button";
import { toggleViewMode, useViewMode } from "@/entities/scene";
import styles from "./ViewModeSwitcher.module.css";

interface ViewModeSwitcherProps {
  className?: string;
}

export const ViewModeSwitcher = (props: ViewModeSwitcherProps) => {
  const { className } = props;
  const viewMode = useViewMode();

  return (
    <Button
      className={`${styles.root} ${className ?? ""}`}
      onClick={toggleViewMode}  
    >
      {viewMode === "2d" ? "2D" : "3D"}
    </Button>
  );
};