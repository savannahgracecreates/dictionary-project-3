import React from "react";
import Meaning from "./Meaning";
import "./Results.css";

export default function Results(props) {
  if (props.results) {
    return (
      <div className="Results">
        <section>
        <h2>{props.results.word}</h2>
       <i className="phoneticText">{props.results.phonetic}</i> 
       </section>
        {props.results.meanings.map(function (meaning, index) {
  return (
    <section key={index}>
    <Meaning  meanings={meaning} />
    </section>
  );
})}
      </div>
    );
  } else {
    return null;
  }
}