import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {login} from "../../services/api";
import {setCurrentUser} from "../../redux/user/user.actions";
import {connect} from "react-redux";

function SignIn({ setCurrentUser }) {   // <-- Get from props
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');


    const handleSubmit = async (event) => {
        event.preventDefault();
        const credentials = { email, password };
        setIsLoading(true);

        try {
            const response = await login(credentials); // axios post
            console.log(response);

            if (response.data.token || response.status === 200) {
                // Store token
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user)); // ✅ store user


                // Dispatch user to Redux
                const user = response.data.user;
                setCurrentUser(user); // ✅ Now from props

                // Navigate
                navigate("/");
            }
        } catch (error) {
            console.error(error);

            if(error.response && error.response.data) {
                const backendError =
                    error.response.data.non_field_errors?.[0] ||
                    error.response.detail ||
                    "Something went wrong. Please try logging in.";
                setErrorMessage(backendError);
            } else  {
                setErrorMessage("Unable to connect. Please check you network");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='sign-in'>
            <h2 className='title'>Welcome Back</h2>
            <span className='subtitle'>Sign in to access your account</span>

            <form className='sign-in-form' onSubmit={handleSubmit}>
                {errorMessage && (
                    <div className="error-message">
                        {errorMessage}
                    </div>
                )}
                <div className="form-group">

                    <label htmlFor="email">Email Address</label>
                    <input
                        className="form-input"
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        className="form-input"
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button className='submit-btn' type='submit' disabled={isLoading}>
                    {isLoading ? <span className="spinner"></span> : 'Sign In'}
                </button>

                <div className="additional-options">
                    <a href="#forgot" className="forgot-password">Forgot password?</a>
                    <span className="divider">|</span>
                    <Link to='/Signup' className="create-account">Create Account</Link>
                </div>
            </form>
        </div>
    );
}

const mapDispatchToProps = dispatch => ({
    setCurrentUser: (user) => dispatch(setCurrentUser(user)),
});

export default connect(null, mapDispatchToProps)(SignIn);

