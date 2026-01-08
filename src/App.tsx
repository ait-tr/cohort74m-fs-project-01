import "./App.css";
import Counter from "./components/Counter/Counter";
import Goodbye from "./components/Goodbye/Goodbye";

function App() {
  return (
    <>
      <p className="heading">Hello, World!</p>
      {/* props */}
      {/* <Greetings name="Alisher" />
      <Greetings name="Vadim" /> */}

      <Goodbye familyName="Khamidov" score={90} />
      <Goodbye familyName="Khamidov" />

      <Counter />
      <Counter />
    </>
  );
}

export default App;

// Задание
// Создайте компонент Goodbye
// компонент должен возвращать параграф с текстом Goodbye, <family_name>

// соответственно у компонента должен быть пропс familyName
// Создайте два элемента с разными фамилиями

// дополнительно добавьте score - числовой пропс
// Goodbye, John, your score is 97
