import{useNavigate}from"react-router-dom";

function Account({ id, title, amount, description }) {
  const navigate = useNavigate();
  return (
    <section className="account">
      <div className="account-content-wrapper">
        <h3 className="account-title">{title}</h3>
        <p className="account-amount">{amount}</p>
        <p className="account-amount-description">{description}</p>
      </div>
      <div className="account-content-wrapper cta">
        <button className="account-arrow" onClick={() => navigate(`/user/accounts/${id}/transactions`)}>
          <i className="fa fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}

export default Account;