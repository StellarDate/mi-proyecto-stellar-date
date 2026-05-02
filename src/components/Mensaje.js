import React from "react";

function Mensaje(props) {
  return (
    <div>
      <p
        style={{
          color: "#c2185b",
          marginBottom: "10px",
          fontSize: "15px"
        }}
      >
        {props.texto}
      </p>
    </div>
  );
}

export default Mensaje;