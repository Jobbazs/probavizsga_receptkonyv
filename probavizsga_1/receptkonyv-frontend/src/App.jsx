import { ReceptProvider } from "./ReceptContext";
import Kategoria from "./components/Kategoria";
import TablazatReceptek from "./components/TablazatReceptek";
import EgyRecept from "./components/EgyRecept";
import "./App.css";

export default function App() {
  return (
    <ReceptProvider>
      <div className="app">
        <header>
          <h1>Receptkönyv</h1>
          <p>Böngéssz a receptek között</p>
        </header>
        <main>
          <Kategoria />
          <TablazatReceptek />
          <EgyRecept />
        </main>
      </div>
    </ReceptProvider>
  );
}
