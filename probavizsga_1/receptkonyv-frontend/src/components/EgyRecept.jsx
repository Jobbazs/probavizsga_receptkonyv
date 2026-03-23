import { useRecept } from "../ReceptContext";

export default function EgyRecept() {
  const { kivalasztottRecept } = useRecept();

  if (!kivalasztottRecept) return null;

  const { nev, leiras, kep_eleresi_ut, kategoria } = kivalasztottRecept;

  return (
    <div className="egy-recept">
      <h2>{nev}</h2>
      <span className="kategoria-badge">{kategoria?.nev}</span>
      {kep_eleresi_ut && (
        <img
          src={`http://localhost:8000/${kep_eleresi_ut}`}
          alt={nev}
          className="recept-kep"
          onError={(e) => (e.target.style.display = "none")}
        />
      )}
      <p className="leiras">{leiras}</p>
    </div>
  );
}
