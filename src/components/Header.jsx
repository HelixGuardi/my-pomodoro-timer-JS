import { useState } from "react";
import { Spin } from "@theme-toggles/react";
import "@theme-toggles/react/styles/spin.css";
import styles from "../styles/Header.module.css"

export default function Header() {
  const [toggled, setToggled] = useState(false);

  return (
    <header>
      <div>
        <span className={styles.modeIndicator}></span>
        <h1 className={styles.appTitle}>My Pomodoro Timer</h1>
      </div>
      <Spin
        className={styles.themeToggleBtn}
        toggled={toggled}
        onClick={() => setToggled((value) => !value)}
        duration={500}
        aria-label="Change between light and dark mode"
        title="Toggle Theme"
      />
    </header>
  );
}

 