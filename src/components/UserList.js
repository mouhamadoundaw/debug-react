import React from "react";

function UserList({ users, onSelect }) {
  if (!users || users.length === 0) {
    return <p>Aucun utilisateur disponible.</p>; // ✅ gestion cas vide
  }

  return (
    <ul>
      {users.map((user, index) => (
        <li key={index} onClick={() => onSelect(user)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

export default UserList;
