import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile, updateUserName } from "../redux/authSlice";
import Account from "../components/Account";
import {useLocation} from "react-router-dom";

function User() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { firstName, lastName,userName, error } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [draftUserName, setDraftUserName] = useState("");
  const { accounts } = useSelector((state) => state.accounts); // Assuming you have an accounts slice in your Redux store

 useEffect(() => {
  dispatch(fetchUserProfile());
}, [dispatch]);

useEffect(() => {
  if (location.state?.openEdit && userName) {
    setDraftUserName(userName);
    setIsEditing(true);
  }
}, [location.state, userName]);
  
  const handleEditClick = () => {
   setDraftUserName(userName); // Initialize draft with current userName
    setIsEditing(true);
  };

  const handleSave = () => {
    dispatch(
      updateUserName({userName: draftUserName})
    );
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <main className="main">
      <div className="header">
        {error && <p style={{ color: "red" }}>{error}</p>}
        {isEditing ? (
          <>
   <div className="edit-section">
            <h2 className="edit-title">Informations de l'utilisateur</h2>
    <div className="edit-form">
      <div className="edit-form-row">
        <label htmlFor="user-name">pseudo :</label>
        <input
          type="text"
          id="user-name"
          value={draftUserName}
          onChange={(e) => setDraftUserName(e.target.value)}
        />
      </div>
      <div className="edit-form-row">
        <label htmlFor="first-name">Prénom :</label>
        <input type="text" id="first-name" value={firstName} disabled />
      </div>
      <div className="edit-form-row">
        <label htmlFor="last-name">Nom :</label>
        <input type="text" id="last-name" value={lastName} disabled />
      </div>
      <div className="edit-form-actions">
        <button className="edit-button" onClick={handleSave}>Enregistrer</button>
        <button className="edit-button" onClick={handleCancel}>Annuler</button>
      </div>
    </div>
   </div>
          </>
        ) : (
          <>
            <h1>
              Content de vous revoir, <br />
              <br />
              {firstName} {lastName}!
            </h1>
            <button className="edit-button" onClick={handleEditClick}>
             Editer le nom d'utilisateur
            </button>
          </>
        )}
      </div>
      <h2 className="sr-only">Comptes</h2>
      {accounts.map((account) => (
        <Account
          key={account.id}
          id={account.id}
          title={account.title}
          amount={account.amount}
          description={account.description}
        />
      ))}
    </main>
  );
}

export default User;
