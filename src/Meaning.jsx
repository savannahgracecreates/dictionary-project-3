
import React from "react";
import "./Meaning.css";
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
        <div className="definition">{props.meanings.definition}</div>
        <br />
        <div className="example"><em>{props.meanings.example}</em>
            </div>
        <br />
        <Synonyms synonyms={props.meanings.synonyms}/>
      </p>
    </div>
  );
}
