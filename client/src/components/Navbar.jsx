import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from "motion/react"
import { BsRobot, BsCoin } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAstronaut } from "react-icons/fa";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ServerUrl } from '../App';
import { setUserData } from '../redux/userSlice';
import AuthModel from './AuthModel';

function Navbar() {
    const {userData} = useSelector((state)=>state.user)
    const [showCreditPopup,setShowCreditPopup] = useState(false)
    const [showUserPopup,setShowUserPopup] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [showAuth, setShowAuth] = useState(false);

    const handleLogout = async () => {
        try {
            await axios.get(ServerUrl + "/api/auth/logout" , {withCredentials:true})
            dispatch(setUserData(null))
            setShowCreditPopup(false)
            setShowUserPopup(false)
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='bg-slate-50 dark:bg-zinc-950 flex justify-center px-4 pt-6'>
            <motion.div 
                initial={{opacity:0 , y:-40}}
                animate={{opacity:1 , y:0}}
                transition={{duration: 0.3}}
                className='w-full max-w-6xl bg-white dark:bg-zinc-900 shadow-[0_8px_30px_rgba(0,0,0,0.02)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] border border-slate-200/60 dark:border-zinc-800/80 px-8 py-4 flex justify-between items-center relative'
            >
                <div className='flex items-center gap-3 cursor-pointer' onClick={() => navigate("/")}>
                    <div className='bg-slate-900 dark:bg-emerald-600 text-white p-2 rounded-lg'>
                        <BsRobot size={18}/>
                    </div>
                    <h1 className='font-semibold hidden md:block text-lg text-slate-800 dark:text-white'>InterviewIQ.AI</h1>
                </div>

                <div className='flex items-center gap-6 relative'>
                    <div className='relative'>
                        <button 
                            onClick={()=>{
                                if(!userData){
                                    setShowAuth(true)
                                    return;
                                }
                                setShowCreditPopup(!showCreditPopup);
                                setShowUserPopup(false)
                            }} 
                            className='flex items-center gap-2 bg-emerald-500/10 dark:bg-emerald-500/5 px-4 py-2 rounded-full text-md hover:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold transition shadow-sm'
                        >
                            <BsCoin size={20}/>
                            {userData?.credits || 0}
                        </button>

                        {showCreditPopup && (
                            <div className='absolute right-[-50px] mt-3 w-64 bg-white dark:bg-zinc-900 shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-slate-200/80 dark:border-zinc-800/80 rounded-xl p-5 z-50'>
                                <p className='text-sm text-slate-500 dark:text-slate-400 mb-4'>Need more credits to continue interviews?</p>
                                <button 
                                    onClick={()=> {
                                        setShowCreditPopup(false);
                                        navigate("/pricing");
                                    }} 
                                    className='w-full bg-slate-900 dark:bg-emerald-600 text-white py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition'
                                >
                                    Buy more credits
                                </button>
                            </div>
                        )}
                    </div>

                    <div className='relative'>
                        <button
                            onClick={()=>{
                                 if(!userData){
                                    setShowAuth(true)
                                    return;
                                }
                                setShowUserPopup(!showUserPopup);
                                setShowCreditPopup(false)
                            }} 
                            className='w-9 h-9 bg-slate-950 dark:bg-zinc-850 hover:scale-105 border border-slate-200 dark:border-zinc-850 text-white rounded-full flex items-center justify-center font-semibold transition'
                        >
                            {userData ? userData?.name.slice(0,1).toUpperCase() : <FaUserAstronaut size={16}/>}
                        </button>

                        {showUserPopup && (
                            <div className='absolute right-0 mt-3 w-48 bg-white dark:bg-zinc-900 shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-slate-200/80 dark:border-zinc-800/80 rounded-xl p-4 z-50'>
                                <p className='text-md text-emerald-600 dark:text-emerald-400 font-semibold mb-1'>{userData?.name}</p>
                                <button onClick={()=>{ setShowUserPopup(false); navigate("/history"); }} className='w-full text-left text-sm py-2 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400 font-medium transition'>Interview History</button>
                                <button onClick={handleLogout} className='w-full text-left text-sm py-2 flex items-center gap-2 text-red-500 dark:text-red-400 hover:opacity-80 transition font-semibold'>
                                    <HiOutlineLogout size={16}/>
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {showAuth && <AuthModel onClose={()=>setShowAuth(false)}/>}
        </div>
    )
}

export default Navbar
