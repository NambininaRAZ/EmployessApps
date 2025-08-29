import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LogOut, LayoutDashboard, Users } from "lucide-react";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { token, saveToken, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <BrowserRouter>
      {token ? (
        <>
          {/* Navbar */}
          <div className="p-4 bg-blue-900 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2 font-semibold text-lg">
              <LayoutDashboard size={22} className="cursor-pointer" />
              <span>Tableau de bord</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-gray-300 cursor-pointer">
                <Users size={20} />
                <span>Employés</span>
              </div>
              <button
                onClick={() => setShowLogoutModal(true)}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 px-3 py-1.5 rounded-2xl transition"
                title="Déconnexion"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>

          {/* Routes */}
          <Routes>
            <Route path="/employees" element={<Employees token={token} />} />
            <Route path="*" element={<Navigate to="/employees" />} />
          </Routes>

          {/* Logout Modal */}
          {showLogoutModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
              <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm relative">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Confirmation
                </h2>
                <p className="text-gray-600 mb-6">
                  Êtes-vous sûr de vouloir vous déconnecter ?
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="px-6 py-2 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
                  >
                    Non
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setShowLogoutModal(false);
                    }}
                    className="px-6 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
                  >
                    Oui
                  </button>
                </div>
              </div>
            </div>
          )}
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
