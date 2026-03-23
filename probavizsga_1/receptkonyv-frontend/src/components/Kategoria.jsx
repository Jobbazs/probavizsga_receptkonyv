import { useRecept } from "../ReceptContext";

export default function Kategoria() {
  const { kategoriak, szurtKategoria, setSzurtKategoria, setKivalasztottRecept } = useRecept();

  const handleChange = (e) => {
    setSzurtKategoria(e.target.value);
    setKivalasztottRecept(null);
  };

  return (
    <div className="kategoria-wrapper">
      <label htmlFor="kategoria-select">Szűrés kategória szerint</label>
      <select
        id="kategoria-select"
        value={szurtKategoria}
        onChange={handleChange}
      >
        <option value="">— Összes kategória —</option>
        {kategoriak.map((k) => (
          <option key={k.id} value={k.id}>
            {k.nev}
          </option>
        ))}
      </select>
    </div>
  );
}
