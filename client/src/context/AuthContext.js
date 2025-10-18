// src/context/AuthContext.js
import React, { useContext, useState, useEffect } from "react";
import { auth } from "../services/firebase"; 
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import axios from "axios"; // ✅ add axios

const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Signup function
  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  // Login function
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Logout function
  function logout() {
    return signOut(auth);
  }

  // Listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setLoading(false);

      if (user) {
        try {
          // ✅ Sync Firebase user with backend MySQL Users table
          await axios.post("http://localhost:5000/api/users/sync-firebase-user", {
            firebase_uid: user.uid,
            email: user.email,
            name: user.displayName || (user.email ? user.email.split("@")[0] : "Unknown"),
          });
          console.log("✅ User synced with backend");
        } catch (err) {
          console.error("❌ Failed to sync user:", err);
        }
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
