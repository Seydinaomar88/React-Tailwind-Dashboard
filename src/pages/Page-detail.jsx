import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserById } from "../services/userService";

const PageDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // getUserById attend un number
    const userId = Number(id);
    const foundUser = getUserById(userId);
    setUser(foundUser);
  }, [id]);

  if (!user) {
    return <p>Utilisateur non trouvé</p>;
  }

  return (
    <div>
    <div className="classe text-center mt-[50px] border-2 w-75 m-auto border-blue-500 p-3 bg-blue-500 text-white">
      <h2>Détail utilisateur</h2>
      <p>Nom: {user.nom}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Créé le: {new Date(user.createdAt).toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default PageDetail;