import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TransactionRow from "../components/TransactionRow";

function TransactionPage() {
  const { accountId } = useParams();
  const navigate = useNavigate();

  // On lit le compte depuis Redux au lieu de l'import statique transactionsData
  const account = useSelector((state) => state.transactions.accounts[accountId]);

  if (!account) {
    return <p>Compte introuvable.</p>;
  }

  return (
    <>
        <main className="main">
        {/* Carte du compte */}
        <div className="transaction-account-card">
          <div className="transaction-account-info">
            <h2 className="transaction-account-title">{account.title}</h2>
            <p className="transaction-account-amount">{account.amount}</p>
            <p className="transaction-account-desc">{account.description}</p>
          </div>
          <button
            className="transaction-close-btn"
            onClick={() => navigate("/user")}
            aria-label="Fermer"
          >
            <i className="fa fa-times"></i>
          </button>
        </div>

        {/* Tableau des transactions */}
        <div className="transaction-table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Montant</th>
                <th>Balance</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {account.transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  accountId={accountId}
                />
              ))}
            </tbody>
          </table>
        </div>
      </main>

    </>
  );
}

export default TransactionPage;
