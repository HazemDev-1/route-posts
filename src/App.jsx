import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";
import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";

const Private = ({ children }) => (useAuth().token ? children : <Navigate to="/login" replace />);
const Guest = ({ children }) => (useAuth().token ? <Navigate to="/" replace /> : children);

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Guest><Login /></Guest>} />
          <Route path="/signup" element={<Guest><Signup /></Guest>} />
          <Route path="/" element={<Private><Home /></Private>} />
          <Route path="/posts/:id" element={<Private><PostDetails /></Private>} />
          <Route path="/profile" element={<Private><Profile /></Private>} />
          <Route path="/change-password" element={<Private><ChangePassword /></Private>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
