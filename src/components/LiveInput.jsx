import { useState } from "react";

export default function LiveInput() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Form Handling</h2>

      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>
        Live Preview: {name || "Waiting for you to type..."}
      </p>
    </div>
  );
}