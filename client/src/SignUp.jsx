import './styles/Log.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

function SignUp({user, setUser}) {
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState("");
    const [filledFields, setFilledFields] = useState(true);
    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!user?.name || !user?.email || !user?.email.includes('@') || !user?.password) {
            setFilledFields(false);
            return;
        }
        setFilledFields(true);
        try {
            const response = await axios.post('http://localhost:8000/api/signup', {
                name: user.name,
                email: user.email,
                password: user.password
            });

            setUser({name: "", email: "", password: ""});
            // Navigate to the login page after successful signup
            navigate('/login');
        } catch (error) {
            const message = error.response?.data?.message || 'An error occurred during signup';
            console.error('Error signing up:', error.response?.data || error.message);
            setErrorMessage(message);
        }
    }

    return(
        <div className="log">
            <h1>Sign Up</h1>
            <div className="logForm">
                <input 
                    type="text" 
                    placeholder="Username" 
                    value = {user?.name || ""}
                    onChange = {(e) => setUser({...user, name: e.target.value})}    
                />
                <input 
                    type="email" 
                    placeholder="Email" 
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
                    <input type="checkbox" id="remember" />
                    Remember me
                </label>
                <Link to="/forgot-password">Forgot your password?</Link>
            </div>
            <div className="registerLink">
                <button onClick = {handleSignUp}>
                    Sign Up
                </button>
                {filledFields === false && <p className="error">Please fill in all fields</p>}
                {errorMessage && <p className="error">{errorMessage}</p>}
                <p>
                    Already have an account? 
                    <Link to="/login">
                        log in
                    </Link> 
                </p>
            </div>
        </div>
    )
}

export default SignUp;