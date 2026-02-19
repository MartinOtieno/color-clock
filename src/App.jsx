import { useState, useEffect } from "react"
import "./App.css"
import {format} from "date-fns";

export default function App() {
  const [currentTime, setCurrentTime] =useState(new Date());

  useEffect (()=>{
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // cleanup funtion to prevent memory leak
    return () => clearInterval(timer);
  }, []);


  return (
    <div>
      <div>
        <h1>Color Digital Clock</h1>

        <p>{format(currentTime, "EEEE, MMMM do, yyyy")}</p>
        <p>{format(currentTime, "hh:mm:ss a")}</p>
      </div>
    </div>
  );
}


