
import React from "react";
import Synonyms from "./Synonyms.jsx";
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
        <br />
        <Synonyms synonyms={props.meanings.synonyms}/>
      </p>
    </div>
  );
}
