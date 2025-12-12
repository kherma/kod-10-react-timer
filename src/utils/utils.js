export const prefixDigit = (digit) => String(digit).padStart(2, '0');

const timeTypes = ['hours', 'minutes', 'seconds', 'milliseconds'];

const calculateTimeType = {
  [timeTypes[0]]: (milliseconds) => (milliseconds / (1000 * 60 * 60)) % 24,
  [timeTypes[1]]: (milliseconds) => (milliseconds / (1000 * 60)) % 60,
  [timeTypes[2]]: (milliseconds) => (milliseconds / 1000) % 60,
  [timeTypes[3]]: (milliseconds) => (milliseconds % 1000) / 10,
};

export const formatTime = (milliseconds) => {
  const formattedTime = {};

  timeTypes.forEach(
    (timeType) =>
      (formattedTime[timeType] = prefixDigit(
        Math.floor(calculateTimeType[timeType](milliseconds))
      ))
  );

  return formattedTime;
};
