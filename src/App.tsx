import { useState } from "react";
import "./App.css";
import validateEmail from "./Validation.ts";

function App() {
  const [email, setEmail] = useState("");
  const handle = () => {
    setEmail("")
    if (validateEmail(email)) {
      alert("true!!!");
    } else {
      alert("false");
    }
  };

  return (
    <section>
      <input
        value={email}
        type="text"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handle}>Submit email</button>
    </section>
  );
}

export default App;
