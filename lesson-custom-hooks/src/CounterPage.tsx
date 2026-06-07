import { Counter, CounterWithoutAutoReset } from './App';

export const CounterPage = () => {
  return (
    <div className="container">
      <h1 className="title">🧪 Лабораторія кастомних хуків React</h1>
      <div className="flex-layout">
        <Counter />
        <CounterWithoutAutoReset />
      </div>
    </div>
  );
};