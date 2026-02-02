import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Components/Home";
import Logologin from "./pages/logologin";
import Dashboard from "./pages/Dashboard";

function App() {
  // user login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>

        {/* Login page - default */}
        <Route
          path="/"
          element={<Logologin onLogin={() => setIsLoggedIn(true)} />}
        />

        {/* Home page - protected */}
        <Route
          path="/home"
          element={
            isLoggedIn ? <Home /> : <Navigate to="/" replace />
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
