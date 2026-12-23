type Client = { name: string; amount: number; paid: boolean };
const clients: Client[] = [
  { name: "Asha", amount: 5000, paid: true },
  { name: "Rahul", amount: 8000, paid: false },
  { name: "Priya", amount: 3000, paid: false },
];

function App() {
  const total = clients
    .filter((c) => !c.paid)
    .reduce((sum, c) => sum + c.amount, 0);
  return (
    <div>
      <h1>Client Invoice Tracker</h1>
      <p>Track who owes you money</p>
      <h2>Total pending: ₹{total}</h2>
      <ul>
        {clients.map((c) => (
          <li key={c.name}>
            {c.name} - ₹{c.amount}-- {c.paid ? "Paid" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
