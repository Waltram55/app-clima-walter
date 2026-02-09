import { useState } from "react";
import Buscador from "./components/Buscador";

function App() {
  const [clima, setClima] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "e2d6db3a238d225e426d3f7485719107"; // Pon aquí la llave de OpenWeather

  const obtenerClima = async (ciudad) => {
    try {
      setError(null);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`,
      );
      const datos = await res.json();

      if (datos.cod === "404") {
        setError("Ciudad no encontrada");
        setClima(null);
      } else {
        setClima(datos);
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    }
  };

  const obtenerFondo = () => {
    if (!clima) return "linear-gradient(to bottom, #2c3e50, #000000)"; // Fondo inicial
    const condicion = clima.weather[0].main.toLowerCase();

    if (condicion.includes("cloud"))
      return "linear-gradient(to bottom, #5D4157, #A8CABA)"; // Nublado
    if (condicion.includes("rain"))
      return "linear-gradient(to bottom, #000046, #1CB5E0)"; // Lluvia
    if (condicion.includes("clear"))
      return "linear-gradient(to bottom, #2980B9, #6DD5FA)"; // Despejado

    return "linear-gradient(to bottom, #2c3e50, #000000)"; // Default
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to bottom, #2c3e50, #000000)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <h1>🌦️ Weather Master</h1>

      <Buscador alBuscar={obtenerClima} />

      {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

      {clima && (
        <div
          style={{
            marginTop: "30px",
            background: "rgba(255, 255, 255, 0.05)",
            padding: "40px",
            borderRadius: "30px",
            backdropFilter: "blur(15px)",
            textAlign: "center",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            width: "350px",
            animation: "fadeIn 0.8s ease", // Esto hará que aparezca suavemente
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "300",
              marginBottom: "5px",
            }}
          >
            {clima.name}
          </h2>
          <span style={{ fontSize: "0.9rem", opacity: 0.6 }}>
            {clima.sys.country}
          </span>

          {/* Icono dinámico de la API */}
          <img
            src={`https://openweathermap.org/img/wn/${clima.weather[0].icon}@4x.png`}
            alt="clima-icon"
          />

          <p style={{ fontSize: "4rem", fontWeight: "800", margin: "0" }}>
            {Math.round(clima.main.temp)}°C
          </p>

          <p
            style={{
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontSize: "0.8rem",
              marginTop: "10px",
              color: "#00d2ff",
            }}
          >
            {clima.weather[0].description}
          </p>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              margin: "20px 0",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              fontSize: "0.9rem",
            }}
          >
            <div>
              <p style={{ opacity: 0.5, marginBottom: "5px" }}>Humedad</p>
              <p>{clima.main.humidity}%</p>
            </div>
            <div>
              <p style={{ opacity: 0.5, marginBottom: "5px" }}>Viento</p>
              <p>{clima.wind.speed} km/h</p>
            </div>
          </div>
        </div>
      )}
      {/* --- FOOTER DE AUTOR --- */}
      <footer
        style={{
          marginTop: "40px",
          padding: "20px",
          textAlign: "center",
          fontSize: "0.9rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          width: "100%",
          maxWidth: "400px",
          color: "rgba(255, 255, 255, 0.6)",
          letterSpacing: "1px",
        }}
      >
        Desarrollado con ❤️ por
        <span
          style={{
            display: "block",
            color: "#00d2ff",
            fontWeight: "bold",
            fontSize: "1.1rem",
            marginTop: "5px",
            textShadow: "0 0 10px rgba(0, 210, 255, 0.5)",
          }}
        >
          WALTER MDG
        </span>
        <p style={{ fontSize: "0.7rem", marginTop: "10px" }}>
          © 2026 • Full Stack Developer
        </p>
      </footer>
    </div>
  );
}

export default App;
