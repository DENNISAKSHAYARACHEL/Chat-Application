import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Talk from './Pages/Talk';
import Chat from './Pages/Chat';
import Start from './Pages/Start';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/talk/:user" element={<Talk />} />
        <Route path="/chat/:user1/:user2" element={<Chat/>} />
        <Route path="/" element={<Start />} />
      </Routes>
    </Router>
  );
};

export default App;
