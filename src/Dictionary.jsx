
import React, {useState} from "react";
import axios from "axios";
import "./Dictionary.css";
import Results from "./Results";


export default function Dictionary(){
    let key = "d39d6443520afb97te34a49a61faf9o3";
    let [keyword, setKeyword]= useState("");
    let [results, setResults]= useState (null);

    function handleResponse(response) {
        setResults(response.data);
      }

      function search(event) {
        event.preventDefault();
    
    let apiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${key}`;
    axios.get(apiUrl).then(handleResponse);}

function handleKeywordChange (event) {
    setKeyword(event.target.value);

}
    return (
        <div className="Dictionary">
            <section>
            <form onSubmit={search}>
                <input type="search" onChange={handleKeywordChange}
                autoFocus={true}/>
                 <button type="submit" className="search-button">
        Search
      </button>
            </form>
            <div className="hint"><p>
                search a word or phrase</p></div>
            </section>
            <Results results={results}/>
        </div>
    )
}