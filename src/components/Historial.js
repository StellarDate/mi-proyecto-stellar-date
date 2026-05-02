import React from "react";

function Historial(props) {
  return (
    <div>
      <p
        style={{
          // Espacio superior
          marginTop: "15px",

          // Cambia color del texto
          color: "#555",

          // Tamaño del texto
          fontSize: "16px"
        }}
      >
        Historial total generado: {props.total}
      </p>
    </div>
  );
}

export default Historial;