import { useState } from "react";
import Account from "../components/Account";
import accountsData from "../data/accountsData";

function User() {
  // TODO: remplacer ces valeurs par celles récupérées depuis l'API/le state utilisateur
  const [firstName, setFirstName] = useState("Tony");
  const [lastName, setLastName] = useState("Jarvis");

  const [isEditing, setIsEditing] = useState(false);
  // Champs temporaires utilisés pendant l'édition, pour pouvoir annuler sans perdre les vraies valeurs
  const [draftFirstName, setDraftFirstName] = useState(firstName);
  const [draftLastName, setDraftLastName] = useState(lastName);

  const handleEditClick = () => {
    setDraftFirstName(firstName);
    setDraftLastName(lastName);
    setIsEditing(true);
  };

  const handleSave = () => {
    setFirstName(draftFirstName);
    setLastName(draftLastName);
    setIsEditing(false);
    // TODO: appel API pour persister le changement de nom côté serveur
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <main className="main bg-dark">
      <div className="header">
        {isEditing ? (
          <>
            <div className="input-wrapper">
              <label htmlFor="first-name">First name</label>
              <input
                type="text"
                id="first-name"
                value={draftFirstName}
                onChange={(e) => setDraftFirstName(e.target.value)}
              />
            </div>
            <div className="input-wrapper">
              <label htmlFor="last-name">Last name</label>
              <input
                type="text"
                id="last-name"
                value={draftLastName}
                onChange={(e) => setDraftLastName(e.target.value)}
              />
            </div>
            <button className="edit-button" onClick={handleSave}>
              Save
            </button>
            <button className="edit-button" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <h1>
              Welcome back
              <br />
              {firstName} {lastName}!
            </h1>
            <button className="edit-button" onClick={handleEditClick}>
              Edit Name
            </button>
          </>
        )}
      </div>
      <h2 className="sr-only">Accounts</h2>
      {accountsData.map((account) => (
        <Account
          key={account.id}
          title={account.title}
          amount={account.amount}
          description={account.description}
        />
      ))}
    </main>
  );
}

export default User;
