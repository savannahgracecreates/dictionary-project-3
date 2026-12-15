
import React, {useState} from "react";
import axios from "axios";
import "./Dictionary.css";
import Results from "./Results";
import Photos from "./Photos.jsx";


export default function Dictionary(props){
    let key = "d39d6443520afb97te34a49a61faf9o3";
    let [keyword, setKeyword]= useState(props.defaultKeyword);
    let [results, setResults]= useState (null);
    let [loaded, setLoaded]= useState(false);
    let [photos, setPhotos] = useState(null);

    function handleResponse(response) {
        setResults(response.data);
      }
      function handlePhotoResponse(response) {
        console.log(response);
        setPhotos(response.data.photos);
      }

      function search() {
        let apiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${key}`;
        axios.get(apiUrl).then(handleResponse);
    
    let photoKey = "d39d6443520afb97te34a49a61faf9o3"
        let photoApiUrl = `https://api.shecodes.io/images/v1/search?query=${keyword}&key=${photoKey}`;
        axios.get(photoApiUrl).then(handlePhotoResponse);
    
    
    }
      

      function handleSubmit(event) {
        event.preventDefault();
        search();
    
      }

function handleKeywordChange (event) {
    setKeyword(event.target.value);
}

function load() {
setLoaded(true);
search();
}


if (loaded){
    return (
        <div className="Dictionary">
            <section>
            <form onSubmit={handleSubmit}>
                <input type="search" onChange={handleKeywordChange}
                autoFocus={true}
                defaultValue={props.defaultKeyword}/>
                 <button type="submit" className="search-button">
        Search
      </button>
            </form>
            <div className="hint"><p>
                search an English word, such as: kerfuffle, exuberant, bamboozle, shenanigans... </p></div>
            </section>
            <Results results={results}/>
            <Photos photos={photos} />
        </div>
    )
}
    else {
       load();
}}