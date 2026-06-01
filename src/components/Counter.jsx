import React, { useState, useCallback } from 'react'; // ОБЯЗАТЕЛЬНО ДОБАВЛЯЕМ ЭТУ СТРОКУ

function Button({ onClick, text }) {
  return (
    <button className="btn" onClick={onClick}>
      {text}
    </button>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  const increase = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const reset = useCallback(() => {
    setCount(0);
  }, []);

  return (
    <div className="card">
      <h2>Счётчик: {count}</h2>

      <div className="buttons">
        <Button onClick={increase} text="Увеличить" />
        <Button onClick={reset} text="Сбросить" />
      </div>
    </div>
  );
}

export default Counter;