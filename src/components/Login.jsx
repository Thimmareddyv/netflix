import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSignIn = () => {
        navigate('/browse');
    };

    return (
        <div className="relative min-h-screen w-full bg-hero-pattern bg-no-repeat bg-center bg-cover bg-fixed">
            <div className="bg-black w-full h-full lg:bg-opacity-50 absolute">
                <nav className="px-12 py-5">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" alt="logo" className="h-12" />
                </nav>
                <div className="flex justify-center">
                    <div className="bg-black/75 p-16 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                        <h2 className="text-white text-4xl mb-8 font-semibold">Sign In</h2>
                        <div className="flex flex-col gap-4">
                            <div className="relative">
                                <input
                                    id="email"
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    type="email"
                                    className="block rounded-md px-6 pt-6 pb-1 w-full text-md text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0 peer"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute text-md text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                                >
                                    Email or phone number
                                </label>
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password"
                                    className="block rounded-md px-6 pt-6 pb-1 w-full text-md text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0 peer"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="password"
                                    className="absolute text-md text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3"
                                >
                                    Password
                                </label>
                            </div>
                        </div>
                        <button onClick={handleSignIn} className="bg-red-600 py-3 text-white rounded-md w-full mt-10 hover:bg-red-700 transition">
                            Sign In
                        </button>
                        <div className="flex flex-row items-center gap-4 mt-8 justify-between">
                            <div className="flex flex-row items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 accent-neutral-500" />
                                <p className="text-white text-sm font-light">Remember me</p>
                            </div>
                            <p className="text-white text-sm font-light cursor-pointer hover:underline">Need help?</p>
                        </div>
                        <div className="text-neutral-500 mt-12">
                            <p>New to Netflix? <span className="text-white ml-1 hover:underline cursor-pointer">Sign up now.</span></p>
                            <p className="text-xs mt-4">This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="text-blue-600 cursor-pointer hover:underline">Learn more.</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
