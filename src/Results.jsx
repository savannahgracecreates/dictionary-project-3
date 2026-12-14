import React from "react";
import Meaning from "./Meaning";
import "./Results.css";

export default function Results(props) {
  if (props.results) {
    return (
      <div className="Results">
        <h2>{props.results.word}</h2>
       <i>{props.results.phonetic}</i> 
        {props.results.meanings.map(function (meaning, index) {
  return (
    <Meaning key={index} meanings={meaning} />
  );
})}
      </div>
    );
  } else {
    return null;
  }
}