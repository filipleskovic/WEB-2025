// AuthForm.jsx
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { auth, db } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false); // checkbox za admin
  const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user.getIdToken(); // Firebase token
  };

  const handleSignup = async () => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const uid = userCredential.user.uid;

    // Sprema u Firestore s uid kao dokument ID
    await setDoc(doc(db, "users", uid), {
      email,
      isAdmin,
    });

    return userCredential.user.getIdToken();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = isLogin ? await handleLogin() : await handleSignup();
      console.log("Firebase ID Token:", token);
      setError("");
      navigate("/"); // ide na home nakon login/signup
    } catch (err) {
      setError(
        isLogin
          ? "Invalid email or password"
          : "User already exists / invalid data"
      );
      console.error(err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="card-title text-center mb-3">
          {isLogin ? "Login" : "Signup"}
        </h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="isAdmin"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="isAdmin">
                Register as Admin
              </label>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 mb-2">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>
        <div className="text-center">
          <button className="btn btn-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Create an account" : "Already have an account?"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
