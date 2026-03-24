import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home"; 
import LoginPage from "./LoginPage";
import BookTicket from "./Components/BookTicket";
import Exhibits from "./Components/Exhibits"; 
import ContactUs from "./Components/ContactUs";
import UserDashboard from "./Components/UserDashboard";
import AdminPage from "./Components/AdminPage";
import About from './Components/About';
import Signup from "./Components/Signup";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminProtectedRoute from "./Components/AdminProtectedRoute";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/book-ticket" element={<ProtectedRoute><BookTicket /></ProtectedRoute>} />
        <Route path="/exhibits" element={<Exhibits />} /> 
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/user-dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminProtectedRoute><AdminPage /></AdminProtectedRoute>} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;