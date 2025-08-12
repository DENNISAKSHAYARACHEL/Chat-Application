import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { db } from '../firebase';
import { addDoc, collection } from 'firebase/firestore';

const Home = () => {
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const handleRegister = async () => {
    if (!email || !password || !user) {
      setError("Fill all fields!");
      return;
    }
    if (password.length < 6) {
      setError("Password too short!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      await addDoc(collection(db, "users"), {
        name: user,
        email: email
      });
      navigate(`/talk/${user}`);
    } catch (err) {
      console.log("Register error:", err.message);
      setError(err.message);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(`/talk/${user}`);
    } catch (err) {
      console.log("Login error:", err.message);
      setError("Login failed!");
    }
  };



  return (
    <div className="container">
      <h1>Welcome to Talksy!</h1>
      <input onChange={(e) => setUser(e.target.value)} placeholder='Username' />
      <input onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
      <input onChange={(e) => setPassword(e.target.value)} placeholder='Password' type="password" />
      <button onClick={handleRegister}>Register</button>
      <button onClick={handleLogin}>Log In</button>
      
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Home;
