import { useEffect, useState } from "react";
import { getClients } from "../../api/clientApi";

function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    getClients()
      .then((res) => setClients(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>Clients</h2>

      <ul>
        {clients.map((c) => (
          <li key={c.clientId}>
            {c.clientName} ({c.monthlyPostCount} posts)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Clients;
