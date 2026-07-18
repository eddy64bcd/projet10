import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateCategory, updateNote } from "../redux/transactionsSlice";

const CATEGORIES = ["Alimentation", "Abonnements", "Shopping", "Transport", "Santé", "Economie", "Autre"];

function TransactionRow({ transaction, accountId }) {
  const dispatch = useDispatch();

  // isOpen et editingNote restent en local : c'est du pur état d'interface,
  // pas une donnée métier à partager ailleurs dans l'app.
  const [isOpen, setIsOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(false);

  // Note en cours de saisie : on garde un brouillon local pendant l'édition,
  // et on ne dispatch vers Redux qu'une fois la saisie terminée (onBlur).
  const [draftNote, setDraftNote] = useState(transaction.note);

  const handleCategoryChange = (e) => {
    dispatch(updateCategory({ accountId, id: transaction.id, category: e.target.value }));
  };

  const handleNoteBlur = () => {
    dispatch(updateNote({ accountId, id: transaction.id, note: draftNote }));
    setEditingNote(false);
  };

  return (
    <>
      {/* Ligne principale */}
      <tr
        className={`transaction-row ${isOpen ? "transaction-row--open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <td className="transaction-date">{transaction.date}</td>
        <td className="transaction-description">{transaction.description}</td>
        <td className="transaction-amount">{transaction.amount}</td>
        <td className="transaction-balance">{transaction.balance}</td>
        <td className="transaction-chevron">
          <i className={`fa ${isOpen ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
        </td>
      </tr>

      {/* Détails dépliables */}
      {isOpen && (
        <tr className="transaction-details">
          <td colSpan="5" className="transaction-details-td">
            <div className="transaction-details-content">
              <div className="transaction-detail-row">
                <span className="detail-label">Type de transaction</span>
                <span className="detail-value">{transaction.transactionType}</span>
              </div>

              <div className="transaction-detail-row">
                <span className="detail-label">Catégorie</span>
                  <span className="detail-value">
                   <span className="select-wrapper">
                   <select
                    className="detail-select"
                    value={transaction.category}
                    onChange={handleCategoryChange}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    </select>
                    
                  <i className="fa fa-pencil select-icon"></i>
                   </span>
                </span>
              </div>

              <div className="transaction-detail-row">
                <span className="detail-label">Note</span>
                <span className="detail-value">
                  {editingNote ? (
                    <input
                      className="detail-input"
                      type="text"
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      onBlur={handleNoteBlur}
                      autoFocus
                      onClick={(e) => e.stopPropagation()}
                    />
                   ) : (
                    <>
                      {transaction.note || "—"}
                      <button
                        className="detail-edit-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDraftNote(transaction.note);
                          setEditingNote(true);
                        }}
                      >
                        <i className="fa fa-pencil"></i>
                      </button>
                    </>
                  )}
                </span>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default TransactionRow;
