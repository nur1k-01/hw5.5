import React, { useState, useMemo } from 'react';

function NumbersList() {
  const numbers = [10, 15, 20, 25, 30, 35, 40];

  const [update, setUpdate] = useState(0);

  const filteredNumbers = useMemo(() => {
    console.log("Фильтрация выполнена");
    return numbers.filter((num) => num > 20);
  }, []);

  return (
    <div className="card">
      <h2>Числа больше 20</h2>

      <ul>
        {filteredNumbers.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>

      <button
        className="btn"
        onClick={() => setUpdate(update + 1)}
      >
        Обновить ({update})
      </button>
    </div>
  );
}

export default NumbersList;
