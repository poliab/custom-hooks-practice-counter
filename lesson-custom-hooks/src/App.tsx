
import { useCounter } from './useCounter';
import './App.css'; // Імпортуємо наш файл зі стилями

export const Counter = () => {
  const { count, inc, dec, reset, changeStep } = useCounter(0, 1, 3);

  const handleChangeStepClick = () => {
    alert('Крок змінено на 5');
    changeStep(5);
  };

  return (
    <div className="card">
      <div className="badge-auto">⏰ Автоскидання через 3 сек</div>
      <h2 className="counter-value">{count}</h2>
      
      <div className="button-group">
        <button className="btn-primary" onClick={inc}>Збільшити</button>
        <button className="btn-secondary" onClick={dec}>Зменшити</button>
      </div>

      <div className="button-group-section">
        <button className="btn-reset" onClick={reset}>Скинути</button>
        <button className="btn-action" onClick={handleChangeStepClick}>Встановити крок 5</button>
      </div>
    </div>
  );
};

export const CounterWithoutAutoReset = () => {
  const { count, inc, dec, reset, changeStep } = useCounter(5, 5, 0);
 
  const handleChangeStepClick = () => {
    alert("Крок змінено на 10");
    changeStep(10);
  };

  return (
    <div className="card">
      <div className="badge-lock">🔒 Без автоскидання</div>
      <h2 className="counter-value">{count}</h2>
      
      <div className="button-group">
        <button className="btn-primary" onClick={inc}>Збільшити</button>
        <button className="btn-secondary" onClick={dec}>Зменшити</button>
      </div>

      <div className="button-group-section">
        <button className="btn-reset" onClick={reset}>Скинути</button>
        <button className="btn-action" onClick={handleChangeStepClick}>Встановити крок 10</button>
      </div>
    </div>
  );
};