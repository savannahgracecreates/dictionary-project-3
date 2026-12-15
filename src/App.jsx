import { useState } from 'react'
import './App.css'
import Dictionary from "./Dictionary.jsx"; 


function App() {
  const [count, setCount] = useState(0)

  return (

      <div className='App'>
        <div className='container'>

<h1>Dictionary</h1>
<main>
<Dictionary defaultKeyword="Brouhaha"/>

          </main>
          <footer className="text-center mb-0">
        This project was coded by{" "}
        <a
          href="https://savannahgracecreative.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Savannah Grace
        </a>{" "}
        and is{" "}
        <a
          href="https://github.com/savannahgracecreates/"
          target="_blank"
          rel="noopener noreferrer"
        >
          open-sourced on GitHub
        </a>{" "}
        and{" "}
        <a
          href="https://dictionary-savvy.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          hosted on Netlify
        </a>
      </footer>
      </div>
      </div>
          
        
  )
}

export default App
