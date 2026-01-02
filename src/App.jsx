import { useEffect, useState } from "react";
import "./App.css";

function App(){

  const [theme, setTheme] = useState(()=>{
    return localStorage.getItem("theme") || "light"
  })

  useEffect(()=>{
    localStorage.setItem("theme", theme)
  },[theme])

  return(
    <div className={`app ${theme}`}>
      <h1>Current Theme: {theme}</h1>
      <label className="switch">
      <input type="checkbox" onClick={()=> setTheme(theme === "light" ? "dark" : "light")} value="Switch Theme"/>
      <span className="slider round"></span>
      </label>
    </div>
  );
}

export default App;