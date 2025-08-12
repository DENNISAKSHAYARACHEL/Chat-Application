import React from "react";
import { useNavigate } from "react-router-dom";


const Start = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>Welcome to <span>Talksy</span></h1>
        <p>Connect. Chat. Share. Anytime, anywhere.</p>
        <button onClick={() => navigate("/home")}>Get Started</button>
      </div>
    </div>
  );
};

export default Start;
