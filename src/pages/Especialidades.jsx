import { useEffect, useState } from "react";
import { api } from "../services/api";

function Especialidades() {
  const [especialidades, setEspecialidades] = useState([]);

  useEffect(() => {
    api.get("/especialidades")
      .then(res => setEspecialidades(res.data))
      .catch(() => {
        // Datos temporales (mientras no exista backend)
        setEspecialidades([
          { id: 1, nombre: "Medicina General" },
          { id: 2, nombre: "Pediatría" },
          { id: 3, nombre: "Odontología" }
        ]);
      });
  }, []);

  return (
    <div>
      <h2>Especialidades Médicas</h2>
      <ul>
        {especialidades.map(e => (
          <li key={e.id}>{e.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default Especialidades;
