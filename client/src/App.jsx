import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  const API_URL = "http://localhost:5000/api";

  const fetchItems = async () => {
    const res = await axios.get(`${API_URL}/items`);
    setItems(res.data);
  };

  const addItem = async () => {
    if (!name.trim()) return;

    await axios.post(`${API_URL}/items`, {
      name,
    });

    setName("");
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="container">
      <h1>TP3 Docker App</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Ajouter un item"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addItem}>Ajouter</button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item._id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;