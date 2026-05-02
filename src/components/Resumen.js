import React from "react";

function Resumen(props) {
  return (
    <div>
      <p
        style={{
          // Tamaño del texto
          fontSize: "18px",

          // Cambia color del texto
          color: "#5b0f8a",

          // Negrilla
          fontWeight: "bold",

          // Espacio inferior
          marginBottom: "15px"
        }}
      >
        Total de citas: {props.total}
      </p>
    </div>
  );
}

export default Resumen;