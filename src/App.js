import React, { useState } from "react";
import UserList from './components/UserList';
import Profile from './components/Profile';

function App() {
  const [users, setUsers] = useState([
    { name: "Moussa", age: 25 },
    { name: "Awa", age: 30 },
  ]); // ✅ tableau au lieu de null

  const [selectedUser, setSelectedUser] = useState(null); // ✅ null par défaut

  return (
    <div>
      <h1>Application de Débogage</h1>
      <UserList users={users} onSelect={setSelectedUser} />
      <Profile user={selectedUser} />
    </div>
  );
}

export default App;
