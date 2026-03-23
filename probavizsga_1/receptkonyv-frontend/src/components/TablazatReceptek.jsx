import { useRecept } from "../ReceptContext";
import SorRecept from "./SorRecept";

export default function TablazatReceptek() {
  const { szurtReceptek, loading } = useRecept();

  if (loading) return <p className="loading">Töltés...</p>;

  if (szurtReceptek.length === 0)
    return <p className="ures">Nincs recept ebben a kategóriában.</p>;

  return (
    <div className="tabla-container">
      <table>
        <thead>
          <tr>
            <th>Recept neve</th>
            <th>Kategória</th>
          </tr>
        </thead>
        <tbody>
          {szurtReceptek.map((recept) => (
            <SorRecept key={recept.id} recept={recept} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
