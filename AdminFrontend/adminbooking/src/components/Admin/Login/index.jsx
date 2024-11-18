import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post('http://127.0.0.1:8000/admin/admin_login', {
                email: email,
                password: password
            });

            if (response.data.access_token) {
                // Store the token in localStorage or sessionStorage
                localStorage.setItem('token', response.data.access_token);
                
                // Show success toast notification
                toast.success('Signed in successfully!', {
                    position: 'top-right',
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                });

                // Navigate to the home page after a short delay
                setTimeout(() => {
                    navigate('/');
                }, 1000);
            }
        } catch (error) {
            // Show error toast notification
            toast.error('Login failed. Please check your credentials.', {
                position: 'top-right',
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
            console.error('Login error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            {/* Toast container for displaying notifications */}
            <ToastContainer />
            <div className='flex-two-containers'>
                <div className='left-card'>
                    <div className='logo-card'>
                        <img src='../../../../images/Logo.svg' alt='Logo' />
                    </div>
                    <div className='main-text-left-card'>
                        <div>
                            <h1 className='main-head'>Check the Status</h1>
                            <p className='main-para-text'>It is a long established fact that a reader will be distracted by the readable
                                content of a page when looking at its layout...</p>
                            <div className='social-card-flex'>
                                <div className='social-card-images'>
                                    <img src='../../../../images/fb.svg' alt='Facebook' />
                                </div>
                                <div className='social-card-images'>
                                    <img src='../../../../images/twitter.svg' alt='Twitter' />
                                </div>
                                <div className='social-card-images'>
                                    <img src='../../../../images/linkdin.svg' alt='LinkedIn' />
                                </div>
                            </div>
                            <div className='social-card-flex'>
                                <p>Privacy Policy</p>
                                <p>Contact</p>
                                <p> © 2024 DexignZone</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='right-flex-container'>
                    <div>
                        <h1 className='main-welocome-head'>Welcome to Ventic</h1>
                        <p className='main-welocome-para'>Sign in by entering information below</p>
                        <form onSubmit={handleSubmit}>
                            <label htmlFor='emailFiled' className='llabel'>Email</label>
                            <br/>
                            <input
                                className='input-fields'
                                type='email'
                                id='emailFiled'
                                placeholder='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <br/>
                            <label htmlFor='passwordField' className='llabel'>Password</label>
                            <br/>
                            <input
                                className='input-fields'
                                type='password'
                                id='passwordField'
                                placeholder='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <br/>
                            <button className='sign-in-button' type='submit' disabled={loading}>
                                {loading ? <div className="loader"></div> : 'Sign In'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
