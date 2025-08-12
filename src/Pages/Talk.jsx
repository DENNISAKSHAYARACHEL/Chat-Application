import React, { useEffect, useState } from 'react';
import { useNavigate, useParams,Link } from 'react-router-dom';
import { db,auth } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { signOut} from "firebase/auth";
 
const Talk = () => {
    const navigate = useNavigate();
  const { user } = useParams(); // this will get the :user from the URL
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const userCollectionRef = collection(db, "users");
      const data = await getDocs(userCollectionRef);
      const allUsers = data.docs.map((doc) => doc.data().name);
      setUsers(allUsers);
    };

    fetchUsers();
  }, []);
    const handleLogout = async () => {
  try {
    await signOut(auth); // Sign the user out
    navigate("/");       // Redirect to home or login
  } catch (err) {
    console.error("Logout failed:", err.message); // Debug log
    alert("Logout failed!");
  }
};

  return (
    <div className="container">
      <h1>Welcome, {user} 👋</h1>
      <button onClick={handleLogout}>Log Out</button>
      <h3>Other Talksy Users:</h3>
      
      <ul>
  {users.map((u, index) => (
    user !== u && (
      <li key={index}>
        <Link to={`/chat/${user}/${u}`}>{u}</Link>
      </li>
    )
  ))}
</ul>
    </div>
  );
};

export default Talk;

