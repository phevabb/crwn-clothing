import React, { useState } from 'react';
import './signup.scss';
import { Link } from 'react-router-dom';
import  {signup} from "../../services/api";
import { useNavigate } from 'react-router-dom';


const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        email: '',
        full_name:'',
        password: '',
        confirm_password: '',
        date_of_birth: '',
        gender: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.full_name.trim()) newErrors.full_name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
        if (formData.password !== formData.confirm_password) newErrors.confirm_password = 'Passwords do not match';
        if (!formData.date_of_birth) newErrors.date_of_birth = 'Date of Birth is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            // Simulate API call
            try{
                const response = await signup(formData);
                console.log(response);

                if (response.status === 201) {
                    navigate("/signin");
                }
            }
            catch(e) {
                console.log(e);
            }finally {
                setIsSubmitting(false);
            }



        }
    };



    return (
        <div className="signup-container">
            <div className="signup-card">
                <h1>Create Your Premium Account</h1>
                <p className="subtitle">Join our exclusive community today</p>

                <form onSubmit={handleSubmit}>
                    {/* full name*/}
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="full_name"
                            value={formData.full_name}
                            onChange={handleChange}
                            className={errors.full_name ? 'error' : ''}
                            placeholder="Enter your full name"
                        />
                        {errors.full_name && <span className="error-message">{errors.full_name}</span>}
                    </div>

                    {/* email */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'error' : ''}
                            placeholder="Enter your email"
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-row">
                        {/* first password */}
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={errors.password ? 'error' : ''}
                                placeholder="Create a password (min 8 characters)"
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>

                        {/* repeat password*/}
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Repeat Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirm_password"
                                value={formData.confirm_password}
                                onChange={handleChange}
                                className={errors.confirm_password ? 'error' : ''}
                                placeholder="Repeat your password"
                            />
                            {errors.confirm_password && <span className="error-message">{errors.confirm_password}</span>}
                        </div>
                    </div>

                    <div className="form-row">
                        {/* date of birth */}
                        <div className="form-group">
                            <label htmlFor="date_of_birth">Date of Birth</label>
                            <input
                                type="date"
                                id="date_of_birth"
                                name="date_of_birth"
                                value={formData.date_of_birth}
                                onChange={handleChange}
                                className={errors.date_of_birth ? 'error' : ''}
                            />
                            {errors.date_of_birth && <span className="error-message">{errors.date_of_birth}</span>}
                        </div>

                        <div className="form-group">
                            <label>Gender</label>
                            <div className="radio-group">
                                {/* male  */}
                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Male"
                                        checked={formData.gender === 'Male'}
                                        onChange={handleChange}
                                    />
                                    Male
                                </label>

                                {/* female */}
                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Female"
                                        checked={formData.gender === 'Female'}
                                        onChange={handleChange}
                                    />
                                    Female
                                </label>

                            </div>
                            {errors.gender && <span className="error-message">{errors.gender}</span>}
                        </div>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="submit-btn">
                        {isSubmitting ? 'Creating Account...' : 'Get Premium Access'}
                    </button>

                    <p className="terms">
                        By signing up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                        <br/>
                        Already have an account?<Link to="/signin">Sign-in</Link> .
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Signup;