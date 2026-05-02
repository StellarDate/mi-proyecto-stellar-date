import React from "react";

function Encabezado(props) {
  return (
    <div>
      <img
        src={props.logo}
        alt="logo"
        style={{
          // Tamaño del logo
          width: "90px",

          display: "block",

          // Centra el logo
          margin: "0 auto"
        }}
      />

      <h1
        style={{
          // Centra el título
          textAlign: "center",

          // Cambia color del título
          color: "#5b0f8a",

          // Tamaño del título
          fontSize: "42px"
        }}
      >
        Stellar Date
      </h1>

      <hr
        style={{
          // Cambia color de línea
          border: "2px solid #c2185b",

          // Largo de línea
          width: "80px"
        }}
      />
    </div>
  );
}

export default Encabezado;