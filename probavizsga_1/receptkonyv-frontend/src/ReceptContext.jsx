import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const ReceptContext = createContext();

export function ReceptProvider({ children }) {
  const [receptek, setReceptek] = useState([]);
  const [kategoriak, setKategoriak] = useState([]);
  const [kivalasztottRecept, setKivalasztottRecept] = useState(null);
  const [szurtKategoria, setSzurtKategoria] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [receptRes, katRes] = await Promise.all([
          axios.get("http://localhost:8000/api/recepteks"),
          axios.get("http://localhost:8000/api/kategorias"),
        ]);
        setReceptek(receptRes.data);
        setKategoriak(katRes.data);
      } catch (err) {
        console.error("Hiba az adatok betöltésekor:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const szurtReceptek = szurtKategoria
    ? receptek.filter((r) => String(r.kat_id) === String(szurtKategoria))
    : receptek;

  return (
    <ReceptContext.Provider
      value={{
        receptek,
        kategoriak,
        kivalasztottRecept,
        setKivalasztottRecept,
        szurtKategoria,
        setSzurtKategoria,
        szurtReceptek,
        loading,
      }}
    >
      {children}
    </ReceptContext.Provider>
  );
}

export function useRecept() {
  return useContext(ReceptContext);
}
