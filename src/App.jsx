import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import User from "./pages/User";
import TransactionPage from "./pages/TransactionPage";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/user" element={<PrivateRoute><User /></PrivateRoute>} />
        <Route path="/settings" element={<PrivateRoute><User /></PrivateRoute>} />
        <Route path="/user/accounts/:accountId/transactions" element={<PrivateRoute><TransactionPage /></PrivateRoute>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
