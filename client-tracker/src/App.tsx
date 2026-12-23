type Client = { name: string; amount: number };

const clients: Client[] = [
  { name: "Asha", amount: 5000 },
  { name: "Rahul", amount: 8000 },
  { name: "Priya", amount: 3000 },
];

function App() {
  const total = clients.reduce((sum, c) => sum + c.amount, 0);
  return (
    <div>
      <h1>Client Invoice Tracker</h1>
      <p>Track who owes you money</p>
      <h2>Total pending: ₹{total}</h2>
      <ul>
        {clients.map((c) => (
          <li key={c.name}>
            {c.name} - ₹{c.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
