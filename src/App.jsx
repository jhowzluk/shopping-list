import "./App.css";
import Item from "./components/Item/Item";
import { useState } from "react";

function App() {
  const [item, setItem] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredItems = item.filter(i => {
    if (filter === "all") return true;
    if (filter === "bought") return i.bought;
    if (filter === "pending") return !i.bought;
  });

  function add() {
    setItem([...item, { id: Date.now(), name, quantity: Number(quantity), bought: false }]);
    setName("");
    setQuantity("");
  }

  function toggleBought(id) {
    setItem(item.map((it) =>
      it.id === id ? { ...it, bought: !it.bought } : it
    ));
  }

  function remove(id) {
    setItem(item.filter((it) => it.id !== id));
  }

  return (
    <div className="container">
      <div className="add-form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome do item"
        />
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button onClick={() => name && quantity > 0 && add()}>Adicionar</button>
      </div>
      <div className="filters">
        <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
          Todos
        </button>
        <button className={filter === "bought" ? "active" : ""} onClick={() => setFilter("bought")}>
          Comprados
        </button>
        <button className={filter === "pending" ? "active" : ""} onClick={() => setFilter("pending")}>
          Pendentes
        </button>
      </div>
      <ul>
        {filteredItems.map((i) => (
          <Item 
            key={i.id} 
            name={i.name} 
            quantity={i.quantity} 
            bought={i.bought} 
            onToggleBought={() => toggleBought(i.id)} 
            onRemove={() => remove(i.id)}
          />
        ))}
      </ul>
      <p>Total: {item.length} | Comprados: {item.filter(i => i.bought).length} | Pendentes: {item.filter(i => !i.bought).length}</p>
    </div>
  );
}

export default App;
