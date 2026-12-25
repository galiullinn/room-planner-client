import { useState } from "react";
import { PlannerViewport } from "@/widgets/planner-viewport";
import { PlannerSidebar } from "@/widgets/planner-sidebar";
import { PlannerToolbar } from "@/widgets/planner-toolbar";
import styles from "./PlannerPage.module.css";

interface PlannerPageProps {
  className?: string;
}

const PlannerPage = (props: PlannerPageProps) => {
  const { className } = props;
  const [collapsed, setCollapsed] = useState<boolean>(false);
  
  const toggleCollapsed = () => {
    setCollapsed(prev => !prev);
  };

  return (
    <div 
      className={`
        ${styles.planner} 
        ${className ?? ""}
        ${collapsed ? styles.collapsed : ""}
      `}
    >
      <PlannerViewport className={styles.viewport} />
      <PlannerSidebar
        className={styles.sidebar}
        toggleCollapsed={toggleCollapsed}
      />
      <PlannerToolbar className={styles.toolbar} />
    </div>
  );
};

export default PlannerPage;
