import './styles/Log.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Login({user, setUser}) {

    const [filledFields, setFilledFields] = useState(true);
    const handleLogin = () => {
        if (!user?.email || !user?.password) {
            setFilledFields(false);
            return;
        }
        alert(`Login attempted with: ${user?.email}`);
        setFilledFields(true);
    }

    return(
        <div className="log">
            <h1>Login</h1>
            <div className="logForm">
                <input 
                    type="text" 
                    placeholder="e-mail" 
                    value = {user?.email || ""}
                    onChange = {(e) => setUser({...user, email: e.target.value})}    
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value = {user?.password || ""}
                    onChange = {(e) => setUser({...user, password: e.target.value})}    
                />
            </div>
            <div className="logOptions">
                <label htmlFor="remember">
                    <input 
                        type="checkbox" 
                        id="remember" 
                    />
                    Remember me
                </label>
                <Link to="/forgot-password">Forgot your password?</Link>
            </div>
            <div className="registerLink">
                <button
                    onClick = {() => {handleLogin()}}
                >
                    Login
                </button>
                {filledFields === false && <p className="error">Please fill in all fields</p>}
                <p>
                    Don't have an account? 
                    <Link to="/signUp">
                        sign up
                    </Link> 
                </p>
            </div>
        </div>
    )
}



export default Login;