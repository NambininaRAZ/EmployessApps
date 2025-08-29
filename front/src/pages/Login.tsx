import { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

interface Props {
  onLogin: (token: string) => void;
}

export default function Login({ onLogin }: Props) {
  const [email, setEmail] = useState("admin@local.dev");
  const [password, setPassword] = useState("Admin@12345");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { email, password });
      onLogin(res.data.token);
        toast.success("Connecté avec succès !");
    } catch {
      setError("Identifiants invalides !");
      toast.error("Connection refusé !");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 shadow rounded w-96 space-y-4"
      >
        <h1 className="text-xl font-bold text-center">Authentification</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full border p-2 rounded"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button 
          type="submit" 
          className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700"
        >
          Se connecter
        </button>
      </form>
    </div>
  );
}
