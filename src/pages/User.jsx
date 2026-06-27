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
  const [accounts, setAccounts] = useState([]);

  const getToken = () =>
    localStorage.getItem("token") || sessionStorage.getItem("token");

 useEffect(() => {
  if (location.state?.openEdit) {
    setIsEditing(true);
  }
  }, [location.state]);
  // Récupération du profil au chargement (via Redux)
  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  // Récupération des comptes (reste en fetch local, pas encore dans Redux)
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await fetch(
          "http://localhost:3001/api/v1/user/accounts",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${getToken()}`,
            },
          }
        );
        if (!response.ok) return;
        const data = await response.json();
        setAccounts(data.body);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAccounts();
  }, []);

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
            <h2 className="edit-title">Edit user info</h2>
    <div className="edit-form">
      <div className="edit-form-row">
        <label htmlFor="user-name">User name :</label>
        <input
          type="text"
          id="user-name"
          value={draftUserName}
          onChange={(e) => setDraftUserName(e.target.value)}
        />
      </div>
      <div className="edit-form-row">
        <label htmlFor="first-name">First name :</label>
        <input type="text" id="first-name" value={firstName} disabled />
      </div>
      <div className="edit-form-row">
        <label htmlFor="last-name">Last name :</label>
        <input type="text" id="last-name" value={lastName} disabled />
      </div>
      <div className="edit-form-actions">
        <button className="edit-button" onClick={handleSave}>Save</button>
        <button className="edit-button" onClick={handleCancel}>Cancel</button>
      </div>
    </div>
   </div>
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
      {accounts.map((account) => (
        <Account
          key={account.id || account._id}
          title={account.title}
          amount={account.amount}
          description={account.description}
        />
      ))}
    </main>
  );
}

export default User;
