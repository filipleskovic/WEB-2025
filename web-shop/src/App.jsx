// App.jsx
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import Home from "./pages/Home";
import AdminPage from "./pages/AdminPage";
import LoginForm from "./pages/AuthForm";
import styles from "./App.module.css";
import CartPage from "./pages/CartPage";

export default function App() {
  const [user, setUser] = useState(null); // Firebase user object
  const [isAdmin, setIsAdmin] = useState(false); // Admin flag

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Dohvati isAdmin iz Firestore
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        setIsAdmin(userDoc.exists() ? userDoc.data().isAdmin : false);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "2rem" }} className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        {isAdmin && <Link to="/admin">Admin</Link>}
        {user ? (
          <button onClick={handleLogout} className="btn btn-link">
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>

      <Routes>
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route
          path="/cart"
          element={
            user ? <CartPage userId={user.uid} /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/login"
          element={!user ? <LoginForm /> : <Navigate to="/" />}
        />
        <Route
          path="/admin"
          element={user && isAdmin ? <AdminPage /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
