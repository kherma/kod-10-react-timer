import { useState, useEffect, useRef } from 'react';
import styles from './StopWatch.module.scss';
import Display from '../Display/Display';
import Controls from '../Controls/Controls';

const StopWatch = () => {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isActive && !isPaused) {
      timerRef.current = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => {
      clearInterval(timerRef.current);
    };
  }, [isActive, isPaused]);

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const tooglePause = () => {
    setIsPaused((previsPaused) => !previsPaused);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimer(0);
  };

  return (
    <div className={styles.stopWatch}>
      <Display timer={timer} />
      <Controls
        isActive={isActive}
        isPaused={isPaused}
        handleStart={handleStart}
        tooglePause={tooglePause}
        handleReset={handleReset}
      />
    </div>
  );
};

export default StopWatch;
