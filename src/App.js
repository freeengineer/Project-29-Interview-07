import axios from "axios";
import React, { useState, useEffect } from "react";
import "./styles.css";

function App() {
  // KODUNUZ BURAYA GELECEK
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios
      .get("https://randomuser.me/api?results=10")
      .then((response) => {
        setUsers(response.data.results);
      })
      .catch((error) => {
        console.error("Kullanıcılar alınırken hata oluştu:", error);
      });
  }, []);

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`;
    return fullName.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div>
      <h2>Kullanıcı Listesi</h2>

      <input
        type="text"
        placeholder="İsime göre filtrele"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <ul>
        {filteredUsers.map((user, index) => (
          <li key={index}>
            {user.name.title} {user.name.first} {user.name.last}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
