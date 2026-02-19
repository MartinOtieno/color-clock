// my imports
import { useState, useEffect } from "react";
import { format } from "date-fns";
import "./App.css";

export default function App() {

  // setting and storing the current time 
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
// cleanup funuction
    return () => clearInterval(timer);

  }, []);

  return (
// rendering the functions
    <div>

      <div>
        <h1>Color Digital Clock</h1>
        <p>{format(currentTime, "EEEE, MMMM do, yyyy")}</p>
        <p>{format(currentTime, "hh:mm:ss a")}</p>
      </div>

    </div>

  );
}
