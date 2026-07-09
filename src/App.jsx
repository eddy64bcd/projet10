import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import User from "./pages/User";
import TransactionPage from "./pages/TransactionPage";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/user" element={<User />} />
        <Route path="/settings" element={<User />} />
        <Route path="/user/accounts/:accountId/transactions" element={<TransactionPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
