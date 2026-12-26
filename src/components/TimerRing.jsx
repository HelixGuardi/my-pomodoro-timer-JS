import styles from "../styles/TimerRing.module.css"

export default function TimerRing(){
  return(
    <>
      <div className={styles.timerRingContainer}>
        <svg viewBox="0 0 200 200" role="timer" aria-hidden="true">
          <circle className={styles.ringTrack} cx="100" cy="100" r="90" />
          <circle className={styles.ringProgress} stroke= "#ff6b4a" cx="100" cy="100" r="90" />
        </svg>
        <div className={styles.timerDisplay}>
          <output>25:00</output>
          <span> 🍅 Focus </span>
      </div>
      </div>
    </>
  )
}