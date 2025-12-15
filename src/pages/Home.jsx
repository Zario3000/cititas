import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Plataforma de Citas Médicas</h1>
      <p>Agenda tus citas médicas de forma rápida y segura.</p>

      <button onClick={() => navigate("/login")}>
        Iniciar Sesión
      </button>

      <button onClick={() => navigate("/register")}>
        Registrarse
      </button>
    </div>
  );
}

export default Home;
