import styles from './Display.module.scss';
import { formatTime } from '../../utils/utils';

const Display = ({ timer }) => {
  const { hours, minutes, seconds, milliseconds } = formatTime(timer);

  return (
    <div className={styles.display}>
      <span>{hours}</span>:<span>{minutes}</span>:<span>{seconds}</span>.
      <span>{milliseconds}</span>
    </div>
  );
};

export default Display;
