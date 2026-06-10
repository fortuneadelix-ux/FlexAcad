import './styles/Log.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function SignUp({user, setUser}) {

    const [filledFields, setFilledFields] = useState(true);
    const handleSignUp = () => {
        if (!user?.name || !user?.email || !user?.email.includes('@') || !user?.password) {
            setFilledFields(false);
            return;
        }
        alert(`Sign up attempted with: ${user?.name}, ${user?.email}, ${user?.password}`);
        setFilledFields(true);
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
                <button onClick = {() => {handleSignUp()}}>
                    Sign Up
                </button>
                {filledFields === false && <p className="error">Please fill in all fields</p>}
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