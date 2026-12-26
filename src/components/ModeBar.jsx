import styles from "../styles/ModeBar.module.css"

export default function ModeBar() {
  return (
    <>
      <nav className={styles.modeBarContainer}>
        <button
          className={`${styles.modeTab} ${styles.modeTabActive}`}
          data-color="#ff6b4a"
          data-mode="pomodoro"
          data-time="1500"
          type="button"
        >
          Pomodoro
        </button>
        <button
          className={styles.modeTab}
          data-color="#45dfa4"
          data-mode="short"
          data-time="300"
          type="button"
        >
          Short Rest
        </button>
        <button
          className={styles.modeTab}
          data-color="#8691fd"
          data-mode="long"
          data-time="900"
          type="button"
        >
          Long Rest
        </button>
      </nav>
    </>
  );
}
{
  /* <nav className="modebar-container">
  <button id="pomodoro-mode-btn" className="mode-button" aria-pressed="true">
    POMODORO
  </button>
  <button id="short-rest-mode-btn" className="mode-button" aria-pressed="false">
    SHORT REST
  </button>
  <button id="long-rest-mode-btn" className="mode-button" aria-pressed="false">
    LONG REST
  </button>
</nav> */
}
