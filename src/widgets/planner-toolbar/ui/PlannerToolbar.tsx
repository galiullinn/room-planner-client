import { ViewModeSwitcher } from "@/features/view-mode-switcher";
import styles from "./PlannerToolbar.module.css";
import { GridVisibilitySwitcher } from "@/features/grid-visibility-switcher";

interface PlannerToolbarProps {
  className?: string;
}

export const PlannerToolbar = (props: PlannerToolbarProps) => {
  const { className } = props;

  return (
    <div className={`${styles.toolbar} ${className ?? ""}`}>
      <ViewModeSwitcher />
      <GridVisibilitySwitcher />
    </div>
  );
};