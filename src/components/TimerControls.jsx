import styles from "../styles/TimerControls.module.css"

export default function TimerControls() {
  return (
    <>
      <div className={styles.controls}>
        <button
          aria-label="Reset timer"
          className={styles.controlsResetBtn}
          id="resetBtn"
          title="Reset to start"
          type="button"
        >
          <span className={styles.controlsResetIcon}>↺</span>
        </button>

        <button
          aria-label="Start or pause timer"
          className={styles.controlsPlayBtn}
          id="playPaseBtn"
          type="button"
        >
          <span className={styles.controlsPlayIcon} id="playIcon">
            ▶
          </span>
          <span className={styles.controlsPlayLabel}  id="playLabel">
            start
          </span>
        </button>
      </div>
    </>
  );
}
