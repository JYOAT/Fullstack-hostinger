import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState(0);

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Error fetching message:", err));
  }, []);

  return (
    <>
      <h3>DATA {message}</h3>
    </>
  );
}

export default App;
