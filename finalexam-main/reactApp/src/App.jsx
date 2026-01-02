import { useEffect, useState } from 'react';
import './App.css';
import Homepage from './components/Homepage';
import Login from './components/Login';
import { Route, Routes, Link, useNavigate } from 'react-router-dom';
import Realtime from './components/Realtime';
import Projects from './components/Projects';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const navigate = useNavigate();

  useEffect(() => {

  }, [ navigate ]);

  const logout = () => {
  }

  return (
    <>
      <nav>
        <Link to="/projects">Projects</Link>|<Link to ="/chat">Chat</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/chat' element={<Realtime />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/login' element={<Login />} />
        <Route path ='*' element={<p>Page not found.</p>} />
      </Routes>
    </>
  );
}

export default App;
