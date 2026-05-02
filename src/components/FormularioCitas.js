import React, { useState } from "react";

function FormularioCitas(props) {
  // Guarda nombre
  const [nombre, setNombre] = useState("");

  // Guarda servicio
  const [servicio, setServicio] = useState("");

  // Guarda fecha
  const [fecha, setFecha] = useState("");

  // Guarda hora
  const [hora, setHora] = useState("");

  // Guarda nueva cita
  const guardar = () => {
    if (nombre === "" || servicio === "") {
      alert("Complete datos");
      return;
    }

    props.agregarCita({
      nombre,
      servicio,
      fecha,
      hora,
      estado: "Pendiente"
    });

    setNombre("");
    setServicio("");
    setFecha("");
    setHora("");
  };

  return (
    <div>
      <h2>Agendar cita</h2>

      <input
        // Texto guía
        placeholder="Nombre"
        value={nombre}
        onChange={(e) =>
          setNombre(e.target.value)
        }
      />

      <input
        placeholder="Servicio"
        value={servicio}
        onChange={(e) =>
          setServicio(e.target.value)
        }
      />

      <input
        // Campo fecha
        type="date"
        value={fecha}
        onChange={(e) =>
          setFecha(e.target.value)
        }
      />

      <input
        // Campo hora
        type="time"
        value={hora}
        onChange={(e) =>
          setHora(e.target.value)
        }
      />

      <button onClick={guardar}>
        Guardar cita
      </button>
    </div>
  );
}

export default FormularioCitas;