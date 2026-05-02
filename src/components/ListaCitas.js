import React from "react";
import Cita from "./Cita";

function ListaCitas(props) {
  return (
    <div>
      <h2
        style={{
          // Cambia color del título
          color: "#5b0f8a",

          // Tamaño del título
          fontSize: "28px",

          // Espacio inferior
          marginBottom: "15px"
        }}
      >
        Lista de citas
      </h2>

      {props.citas.length === 0 ? (
        <p
          style={{
            // Color del mensaje
            color: "#555"
          }}
        >
          No hay citas registradas
        </p>
      ) : (
        props.citas.map((cita, index) => (
          <Cita
            key={index}
            cita={cita}
            index={index}
            eliminarCita={props.eliminarCita}
            cambiarEstado={props.cambiarEstado}
            editarCita={props.editarCita}
          />
        ))
      )}
    </div>
  );
}

export default ListaCitas;