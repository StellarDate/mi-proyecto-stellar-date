import React from "react";

function Buscador(props) {
  return (
    <div>
      <input
        // Texto guía
        placeholder="Buscar por nombre"

        // Valor escrito
        value={props.busqueda}

        // Actualiza búsqueda
        onChange={(e) =>
          props.setBusqueda(e.target.value)
        }

        style={{
          // Ancho completo
          width: "100%",

          // Espacio interno
          padding: "10px",

          // Separación inferior
          marginBottom: "15px"
        }}
      />
    </div>
  );
}

export default Buscador;