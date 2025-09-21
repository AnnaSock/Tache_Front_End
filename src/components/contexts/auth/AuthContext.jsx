import { useState } from "react";
import { Context } from "../../../config/Context";
import { useNavigate } from "react-router-dom";
export const AuthContext = Context;

export default function MyAuthProvider({ children }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const seConnecter = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Erreur de connexion");
      } else {
        localStorage.setItem("token", data.token);
        // Correction de la faute de frappe dans la route
        navigate("/dashbord");
      }
    } catch (err) {
      setError("Erreur réseau");
      console.error(err);
    }

    setIsLoading(false);
  };
  return (
    <AuthContext.Provider
      value={{
        email,
        setEmail,
        password,
        setPassword,
        error,
        isLoading,
        seConnecter
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


