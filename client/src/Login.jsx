import './styles/Log.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

function Login({user, setUser}) {
    const navigate = useNavigate();

    const [filledFields, setFilledFields] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const handleLogin = async (e) => {
        e.preventDefault();
        // Verifying that all fields are filled
        if (!user?.email || !user?.password) {
            setFilledFields(false);
            return;
            }
        setFilledFields(true);
        // Attempting to log in the user
        try {
            // Sending a POST request to the server with the user's email and password
            const response = await axios.post('http://localhost:8000/api/login', {
                email: user.email,
                password: user.password
            });
            /*
                If the login is successful, the server will respond with a token 
                that can be used for authenticated requests. 
                We store this token in localStorage and navigate to the home page.
            */
            const token = response.data.token;

            token && localStorage.setItem('token', token);
            // Navigating to the home page after successful login
            navigate('/home');
        } catch (error) {
            const message = error.response?.data?.message || 'An error occurred during login';
            console.error('Error logging in:', error.response?.data || error.message);
            setErrorMessage(message);
        }            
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
                    onClick = {handleLogin}
                >
                    Login
                </button>
                {filledFields === false && <p className="error">Please fill in all fields</p>}
                {errorMessage && <p className="error">{errorMessage}</p>}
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