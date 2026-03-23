import { useRecept } from "../ReceptContext";

export default function SorRecept({ recept }) {
  const { kivalasztottRecept, setKivalasztottRecept } = useRecept();
  const kivalasztott = kivalasztottRecept?.id === recept.id;

  return (
    <tr
      className={kivalasztott ? "sor-kivalasztott" : ""}
      onClick={() => setKivalasztottRecept(kivalasztott ? null : recept)}
    >
      <td>{recept.nev}</td>
      <td>{recept.kategoria?.nev ?? "—"}</td>
    </tr>
  );
}
