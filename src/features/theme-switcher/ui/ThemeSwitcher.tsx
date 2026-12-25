import { Button } from "@/shared/ui/button";
import { toggleTheme, useTheme } from "../model/theme.store";
import LightIcon from "@/shared/assets/icons/light.svg?react";
import DarkIcon from "@/shared/assets/icons/dark.svg?react";
import styles from "./ThemeSwitcher.module.css";

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher = (props: ThemeSwitcherProps) => {
  const { className } = props;
  const theme = useTheme();

  return (
    <Button
      className={`${styles.root} ${className ?? ""}`}
      onClick={toggleTheme}
    >
      {
        theme === "light"
        ? <LightIcon width={20} height={20} />
        : <DarkIcon width={20} height={20} />
      }
    </Button>
  );
};