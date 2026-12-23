import { useState } from "react";
import "./App.css";
type Client = { name: string; amount: number; paid: boolean };

function App() {
  const [clients, setClients] = useState<Client[]>([
    { name: "Asha", amount: 5000, paid: true },
    { name: "Rahul", amount: 8000, paid: false },
    { name: "Priya", amount: 3000, paid: false },
  ]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const total = clients
    .filter((c) => !c.paid)
    .reduce((sum, c) => sum + c.amount, 0);
  function deleteClient(nameToDelete: string) {
    setClients(clients.filter((c) => c.name !== nameToDelete));
  }
  return (
    <div className="app">
      <h1>Client Invoice Tracker</h1>
      <p>Track who owes you money</p>
      <h2>Total pending: ₹{total}</h2>
      <div className="form">
        <input
          placeholder="Client name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          onClick={() => {
            setClients([
              ...clients,
              { name, amount: Number(amount), paid: false },
            ]);
            setName("");
            setAmount("");
          }}
        >
          Add Client
        </button>
      </div>
      <ul>
        {clients.map((c) => (
          <li
            key={c.name}
            className={c.paid ? "client paid" : "client pending"}
          >
            <span>{c.name}</span>
            <span>₹{c.amount}</span>
            <span>{c.paid ? "Paid" : "Pending"}</span>
            <button onClick={() => deleteClient(c.name)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
