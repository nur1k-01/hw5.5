import React, { useRef } from 'react'; // ОБЯЗАТЕЛЬНО ДОБАВЛЯЕМ ЭТУ СТРОКУ

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="card">
      <h2>1. useRef</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Введите текст..."
        className="input"
      />

      <button className="btn" onClick={handleFocus}>
        Фокус
      </button>
    </div>
  );
}

export default FocusInput;