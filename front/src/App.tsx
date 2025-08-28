import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { token, saveToken, logout } = useAuth();

  return (
    <BrowserRouter>
      {token ? (
        <>
          <div className="p-4 bg-gray-800 text-white flex justify-between">
            <span>Dashboard</span>
            <button onClick={logout} className="bg-red-500 px-3 rounded">Logout</button>
          </div>
          <Routes>
            <Route path="/employees" element={<Employees token={token} />} />
            <Route path="*" element={<Navigate to="/employees" />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login onLogin={saveToken} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
