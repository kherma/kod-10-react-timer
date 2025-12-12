import Button from '../Button/Button';

const Controls = ({
  isActive,
  isPaused,
  handleStart,
  tooglePause,
  handleReset,
}) => {
  return (
    <div>
      <Button text='Start' onClick={handleStart} />
      <Button
        text={isActive && isPaused ? 'Resume' : 'Pause'}
        onClick={tooglePause}
      />
      <Button text='Reset' onClick={handleReset} />
    </div>
  );
};

export default Controls;
