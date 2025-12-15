import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Panel del Usuario</h2>
      <p>Bienvenida: {user}</p>

      <button onClick={() => navigate("/agendar")}>
        📅 Agendar Cita
      </button>

      <button onClick={() => alert("Aquí verás tus citas")}>
        📋 Mis Citas
      </button>

      <br /><br />

      <button onClick={logout}>
        Cerrar Sesión
      </button>
    </div>
  );
}

export default Dashboard;


