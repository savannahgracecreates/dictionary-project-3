
import React from "react";

export default function Meaning(props) {
  console.log(props.meanings);

  if (!props.meanings) {
    return null;
  }

  return (
    <div className="Meaning">
      <h3>{props.meanings.partOfSpeech}</h3>
      <p>
        {props.meanings.definition}
        <br />
        <em>{props.meanings.example}</em>
      </p>
    </div>
  );
}
