
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  async function loadData() {
    const res = await fetch("/api/items");
    setItems(await res.json());
  }

  useEffect(() => {
    fetch("/api")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage("Backend connection failed"));

    loadData().catch(console.error);
  }, []);

  async function addItem(e) {
    e.preventDefault();
    if (!name.trim()) return;

    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });

    if (res.ok) {
      setName("");
      await loadData();
    }
  }

  return (
    <main style={{ fontFamily: "Arial", padding: 30 }}>
      <h1>Practical 12 - Full Stack CI/CD</h1>
      <h3>{message}</h3>

      <form onSubmit={addItem}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter item name"
        />
        <button type="submit">Add Item</button>
      </form>

      <h2>Items</h2>
      <ul>
        {items.map(item => (
          <li key={item._id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
