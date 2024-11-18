import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./components/Admin/Login";
import Dashboard from "./components/Admin/Dashboard";
import AllPartners from "./components/Admin/AllPartners";
import ApprovedPartners from "./components/Admin/ApprovedPartners";
import PendingPartners from "./components/Admin/PendingPartners";



import SideandTopBar from "./components/SideandTopBar";
import './index.css'

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

const AppContent = () => {
  const location = useLocation();

  // Do not show the SideandTopBar on the /login route
  const showSideAndTopBar = location.pathname !== "/login";

  return (
    <div className={`app-container ${location.pathname === "/login" ? "login-page" : ""}`}>
      {/* Conditionally render SideandTopBar */}
      {showSideAndTopBar && <SideandTopBar />}

      <div className={`content-container ${location.pathname === "/login" ? "login-page-content" : ""}`}>
        <Routes>
          <Route path="/login" element={<Login />} /> 
          <Route path="/" element={<Dashboard />} /> 
          <Route path="/allpartners" element={<AllPartners/>} />
          <Route path="/approvedpartners" element={<ApprovedPartners/>} />
          <Route path="/pendingpartners" element={<PendingPartners/>} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
