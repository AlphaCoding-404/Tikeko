import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import RoleProtectedRoute from "./components/client/PrivateRoute";

import Home from "./components/client/Home";
import Login from "./components/client/Login";
import Register from "./components/client/Register";
import EventDetails from "./components/client/EventDetails";
import Tickets from "./components/client/Tickets";
import Payment from "./components/client/Payment";
import OrganisateurDashboard from "./components/organisateur/OrgHome"
import AdminDashboard from "./components/administrateur/AdminHome"
import ForgotPassword from "./components/client/ForgotPassword";
import ResetPassword from "./components/client/ResetPassword";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Routes publiques */}
          <Route path="/"element={<Home />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Routes protégées */}
          <Route path="/event/:id" element={<EventDetails />} />
          <Route
            path="/tickets"
            element={
              <RoleProtectedRoute>
                <Tickets />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/payment/:id"
            element={
              <RoleProtectedRoute>
                <Payment />
              </RoleProtectedRoute>
            }
          />
           <Route
            path="/organisateur"
            element={
              <RoleProtectedRoute roles={["organisateur", "administrateur","super_administrateur"]}>
                <OrganisateurDashboard />
              </RoleProtectedRoute>
            }
          />
           <Route
            path="/administrateur"
            element={
              <RoleProtectedRoute roles={["administrateur", "super_administrateur"]}>
                <AdminDashboard />
              </RoleProtectedRoute>
            }
          />

          {/* Route inconnue → redirection */}
          <Route path="*" element={<Navigate to="/" />} /> 
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// ✅ Fix: éviter de recréer le root plusieurs fois
const rootElement = document.getElementById("app");
if (rootElement && !rootElement._reactRootContainer) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}

export default App;
