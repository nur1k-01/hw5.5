import FocusInput from "./FocusInput.jsx";
import NumberList from "./NumberList.jsx"; // Исправили на NumberList
import Counter from "./Counter.jsx";

function App() {
  return (
    <div className="container">
      <h1>React Hooks Homework</h1>

      <FocusInput />
      <NumberList /> {/* Исправили на NumberList */}
      <Counter />
    </div>
  );
}

export default App;