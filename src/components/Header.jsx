import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import logo from "../assets/img/logo.png";
import logo2 from "../assets/img/argentBankLogo.webp";

function Header() {
  const { isLoggedIn, userName, firstName } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
   <div className="header-nav">
    <nav className="main-nav">
     
        {isLoggedIn ? (
          <>
      <Link className="main-nav-logo" to="/">
        <img className="main-nav-logo-image" src={logo} alt="Argent Bank Logo" />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      <div className="main-nav-items">
              <span className="nav-username">{userName || firstName}</span>
              <i className="fa fa-user nav-icon "></i>
            <Link className="main-nav-item" to="/settings" state={{openEdit: true}}>
              <i className="fa fa-cog nav-icon"></i>
            </Link>
            <button className="main-nav-item nav-btn" onClick={handleSignOut}>
              <i className="fa fa-power-off nav-icon"></i>
            </button>
       </div>
          </>
          ) : (
              <>
            <Link className="main-nav-logo" to="/"> 
              <img className="main-nav-logo-image" src={logo2} alt="Argent Bank Logo" />  
            </Link>
            <Link className="main-nav-item" to="/sign-in">
              <i className="fa fa-user-circle user-icon"></i> Se connecter
            </Link>
         </>       
        )}
      
    </nav>
  </div>
  );
}

export default Header;