import { TarefasProvider } from "./contexts/TarefasContext";
import { PaginaTarefas } from "./pages/PaginaTarefas";
import "./App.css";

function App() {
  return (
    <TarefasProvider>
      <div className="app">
        <PaginaTarefas />
      </div>
    </TarefasProvider>
  );
}

export default App;
