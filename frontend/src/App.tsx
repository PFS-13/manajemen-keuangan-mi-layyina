import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000") // backend Express
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("Gagal konek ke backend"));
  }, []);

  return (
    <div>
      <h1>Aplikasi SPP</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
