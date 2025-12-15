import { useState } from "react";

function AgendarCita() {
  const [especialidad, setEspecialidad] = useState("");
  const [medico, setMedico] = useState("");
  const [horario, setHorario] = useState("");

  const especialidades = ["Medicina General", "Odontología","Psicología"];
 const medicos = {
  "Medicina General": ["Dr. Pérez", "Dr. Gómez"],
  "Odontología": ["Dr. Ramírez"],
  "Psicología": ["Dra. Torres"]
};
  const horarios = ["08:00", "09:00", "10:00", "11:00", "12:00"];

  const confirmar = () => {
    if (especialidad && medico && horario) {
      alert(`Cita registrada:
${especialidad}
${medico}
${horario}`);
    } else {
      alert("Completa todos los campos");
    }
  };

  return (
    <div>
      <h2>Agendar Cita</h2>

      <select onChange={e => setEspecialidad(e.target.value)}>
        <option value="">Selecciona especialidad</option>
        {especialidades.map(e => (
          <option key={e}>{e}</option>
        ))}
      </select>

      {especialidad && (
        <select onChange={e => setMedico(e.target.value)}>
          <option value="">Selecciona médico</option>
          {medicos[especialidad].map(m => (
            <option key={m}>{m}</option>
          ))}
        </select>
      )}

      {medico && (
        <select onChange={e => setHorario(e.target.value)}>
          <option value="">Selecciona horario</option>
          {horarios.map(h => (
            <option key={h}>{h}</option>
          ))}
        </select>
      )}

      <br /><br />
      <button onClick={confirmar}>Confirmar Cita</button>
    </div>
  );
}

export default AgendarCita;
