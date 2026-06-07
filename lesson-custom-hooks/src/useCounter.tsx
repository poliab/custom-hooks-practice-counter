import { useState, useEffect } from 'react';

export const useCounter = (startValue = 0, startStep = 1, autoResetTime = 0) => {
  const [count, setCount] = useState(startValue);
  const [step, setStep] = useState(startStep);

  useEffect(() => {
    if (autoResetTime <= 0) return;

    const intervalId = setInterval(() => {
      setCount(startValue);
    }, autoResetTime * 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [autoResetTime, startValue]);

  const inc = () => {
    setCount((prev) => prev + step);
  };

  const dec = () => {
    setCount((prev) => prev - step);
  };

  const reset = () => {
    setCount(startValue);
    setStep(startStep);
  };

  const changeStep = (newStep: number) => {
    setStep(newStep);
  };

  return { count, inc, dec, reset, changeStep };
};
