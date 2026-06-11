import './styles/App.css';
import Login from './Login.jsx';
import SignUp from './SignUp.jsx';
import Home from './Home.jsx';
import {useState} from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App(){
  const [user, setUser] = useState({name: "", email: "", password: ""});
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Login user={user} setUser={setUser} />} />
          <Route path='/login' element={<Login user={user} setUser={setUser} />} />
          <Route path="/signUp" element={<SignUp user={user} setUser={setUser} />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;