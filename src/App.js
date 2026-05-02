import React, { useState } from "react";
import logo from "./logo.png";
import Encabezado from "./components/Encabezado";
import FormularioCitas from "./components/FormularioCitas";
import Buscador from "./components/Buscador";
import Resumen from "./components/Resumen";
import ListaCitas from "./components/ListaCitas";
import Historial from "./components/Historial";
import PiePagina from "./components/PiePagina";

function App() {
  // Guarda todas las citas
  const [citas, setCitas] = useState([]);

  // Guarda texto del buscador
  const [busqueda, setBusqueda] = useState("");

  // Agrega una cita nueva
  const agregarCita = (cita) => {
    setCitas([...citas, cita]);
  };

  // Elimina una cita
  const eliminarCita = (index) => {
    const nuevas = citas.filter((_, i) => i !== index);
    setCitas(nuevas);
  };

  // Cambia estado pendiente o confirmada
  const cambiarEstado = (index) => {
    const nuevas = [...citas];

    nuevas[index].estado =
      nuevas[index].estado === "Pendiente"
        ? "Confirmada"
        : "Pendiente";

    setCitas(nuevas);
  };

  // Edita servicio de la cita
  const editarCita = (index) => {
    const nuevo = prompt(
      "Nuevo servicio:",
      citas[index].servicio
    );

    if (nuevo) {
      const nuevas = [...citas];
      nuevas[index].servicio = nuevo;
      setCitas(nuevas);
    }
  };

  // Filtra por nombre
  const citasFiltradas = citas.filter((cita) =>
    cita.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <div
      style={{
        // Fondo principal
        background:
          "linear-gradient(135deg,#2d0b59,#5b0f8a,#c2185b)",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          width: "750px",
          margin: "0 auto"
        }}
      >
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <Encabezado logo={logo} />

          <FormularioCitas agregarCita={agregarCita} />
        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <Resumen total={citas.length} />

          <Buscador
            busqueda={busqueda}
            setBusqueda={setBusqueda}
          />

          <ListaCitas
            citas={citasFiltradas}
            eliminarCita={eliminarCita}
            cambiarEstado={cambiarEstado}
            editarCita={editarCita}
          />

          <Historial total={citas.length} />
        </div>

        <PiePagina />
      </div>
    </div>
  );
}

export default App;