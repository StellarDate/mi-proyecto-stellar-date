import React from "react";

function Cita(props) {
  return (
    <div
      style={{
        // Color de fondo de tarjeta
        background: "#f4ecff",

        // Espacio interno
        padding: "15px",

        // Separación entre citas
        marginBottom: "12px",

        // Bordes redondos
        borderRadius: "10px"
      }}
    >
      <p>Nombre: {props.cita.nombre}</p>

      <p>Servicio: {props.cita.servicio}</p>

      <p>Fecha: {props.cita.fecha}</p>

      <p>Hora: {props.cita.hora}</p>

      <p>Estado: {props.cita.estado}</p>

      <button
        // Edita servicio
        onClick={() =>
          props.editarCita(props.index)
        }

        style={{
          // Color botón editar
          background: "#5b0f8a",
          color: "white",
          border: "none",
          padding: "8px",
          marginRight: "8px"
        }}
      >
        Editar
      </button>

      <button
        // Cambia estado
        onClick={() =>
          props.cambiarEstado(props.index)
        }

        style={{
          // Color botón estado
          background: "#f39c12",
          color: "white",
          border: "none",
          padding: "8px",
          marginRight: "8px"
        }}
      >
        Estado
      </button>

      <button
        // Elimina cita
        onClick={() =>
          props.eliminarCita(props.index)
        }

        style={{
          // Color botón eliminar
          background: "#c2185b",
          color: "white",
          border: "none",
          padding: "8px"
        }}
      >
        Eliminar
      </button>
    </div>
  );
}

export default Cita;