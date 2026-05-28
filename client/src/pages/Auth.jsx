import React from 'react'
import { BsRobot } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from 'axios';
import { ServerUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function Auth({ isModel = false }) {
    const dispatch = useDispatch()

    const handleGoogleAuth = async () => {
        const isPlaceholderKey = 
            !import.meta.env.VITE_FIREBASE_APIKEY || 
            import.meta.env.VITE_FIREBASE_APIKEY.includes("your") || 
            import.meta.env.VITE_FIREBASE_APIKEY.includes("placeholder") || 
            import.meta.env.VITE_FIREBASE_APIKEY === "";

        const isLocal = 
            import.meta.env.DEV || 
            window.location.hostname === "localhost" || 
            window.location.hostname === "127.0.0.1";

        if (isPlaceholderKey && isLocal) {
            console.log("Using local development bypass login...");
            try {
                const result = await axios.post(ServerUrl + "/api/auth/google", {
                    isDevBypass: true,
                    name: "Demo Candidate",
                    email: "candidate@interviewiq.dev"
                }, { withCredentials: true });
                dispatch(setUserData(result.data));
                return;
            } catch (bypassError) {
                console.error("Bypass login failed:", bypassError);
                dispatch(setUserData(null));
                return;
            }
        }

        try {
            if (!auth || !provider) {
                throw new Error("Firebase Auth/Provider is not initialized.");
            }
            const response = await signInWithPopup(auth, provider);
            let User = response.user;
            let name = User.displayName;
            let email = User.email;
            const idToken = await User.getIdToken();
            const result = await axios.post(ServerUrl + "/api/auth/google", { idToken, name, email }, { withCredentials: true });
            dispatch(setUserData(result.data));
        } catch (error) {
            console.error("Firebase Auth failed:", error);
            if (isLocal) {
                console.log("Attempting dev bypass fallback due to auth error...");
                try {
                    const result = await axios.post(ServerUrl + "/api/auth/google", {
                        isDevBypass: true,
                        name: "Demo Candidate",
                        email: "candidate@interviewiq.dev"
                    }, { withCredentials: true });
                    dispatch(setUserData(result.data));
                    return;
                } catch (bypassError) {
                    console.error("Fallback bypass login failed:", bypassError);
                }
            }
            dispatch(setUserData(null));
        }
    }

    return (
        <div className={`
            w-full 
            ${isModel ? "py-4" : "min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center px-6 py-20"}
        `}>
            <motion.div 
                initial={{ opacity: 0, y: -40 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 1.05 }}
                className={`
                    w-full 
                    ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
                    bg-white dark:bg-zinc-900 shadow-[0_8px_30px_rgba(0,0,0,0.02)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] border border-slate-200/60 dark:border-zinc-800/80
                `}
            >
                <div className='flex items-center justify-center gap-3 mb-6'>
                    <div className='bg-slate-900 dark:bg-emerald-600 text-white p-2.5 rounded-lg'>
                        <BsRobot size={18} />
                    </div>
                    <h2 className='font-semibold text-lg text-slate-800 dark:text-white'>InterviewIQ.AI</h2>
                </div>

                <h1 className='text-2xl md:text-3xl font-semibold text-center text-slate-800 dark:text-white leading-snug mb-4'>
                    Continue with
                    <span className='bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full inline-flex items-center gap-2 ml-2 text-sm font-bold'>
                        <IoSparkles size={16} className="animate-pulse" />
                        AI Smart Interview
                    </span>
                </h1>

                <p className='text-slate-500 dark:text-slate-400 text-center text-sm md:text-base leading-relaxed mb-8'>
                    Sign in to start AI-powered mock interviews, track your progress, and unlock detailed performance insights.
                </p>

                <motion.button 
                    onClick={handleGoogleAuth}
                    whileHover={{ opacity: 0.9, scale: 1.03 }}
                    whileTap={{ opacity: 1, scale: 0.98 }}
                    className='w-full flex items-center justify-center gap-3 py-3 bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white font-semibold rounded-full shadow-lg shadow-slate-900/10 dark:shadow-emerald-500/10 transition duration-300 cursor-pointer'
                >
                    <FcGoogle size={20} />
                    Continue with Google
                </motion.button>
            </motion.div>
        </div>
    )
}

export default Auth
