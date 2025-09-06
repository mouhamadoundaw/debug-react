import React from "react";

function Profile({ user }) {
  if (!user) {
    return <p>Sélectionnez un utilisateur pour voir son profil.</p>; // ✅ gestion null
  }

  return (
    <div>
      <h2>Profil</h2>
      <p>Nom : {user.name}</p>
      <p>Âge : {user.age}</p>
    </div>
  );
}

export default Profile;
