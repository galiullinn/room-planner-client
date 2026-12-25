import { Button } from "@/shared/ui/button";
import SidebarIcon from "@/shared/assets/icons/sidebar.svg?react";
import styles from "./PlannerSidebar.module.css";

interface PlannerSidebarProps {
  className?: string;
  toggleCollapsed: () => void;
}

export const PlannerSidebar = (props: PlannerSidebarProps) => {
  const { className, toggleCollapsed } = props;

  return (
    <div className={`${styles.sidebar} ${className ?? ""}`}>
      <div className={styles.header}>
        <Button onClick={toggleCollapsed}>
          <SidebarIcon width={20} height={20} />
        </Button>
      </div>
    </div>
  );
};