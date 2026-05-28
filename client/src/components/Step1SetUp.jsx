import React from 'react'
import { motion } from "motion/react"
import {
    FaUserTie,
    FaBriefcase,
    FaFileUpload,
    FaMicrophoneAlt,
    FaChartLine,
} from "react-icons/fa";
import { useState } from 'react';
import axios from "axios"
import { ServerUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import { HiSparkles } from 'react-icons/hi';

function Step1SetUp({ onStart }) {
    const {userData}= useSelector((state)=>state.user)
    const dispatch = useDispatch()
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [mode, setMode] = useState("Technical");
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [resumeText, setResumeText] = useState("");
    const [analysisDone, setAnalysisDone] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);


    const handleUploadResume = async () => {
        if (!resumeFile || analyzing) return;
        setAnalyzing(true)

        const formdata = new FormData()
        formdata.append("resume", resumeFile)

        try {
            const result = await axios.post(ServerUrl + "/api/interview/resume", formdata, { withCredentials: true })

            console.log(result.data)

            setRole(result.data.role || "");
            setExperience(result.data.experience || "");
            setProjects(result.data.projects || []);
            setSkills(result.data.skills || []);
            setResumeText(result.data.resumeText || "");
            setAnalysisDone(true);

            setAnalyzing(false);

        } catch (error) {
            console.log(error)
            setAnalyzing(false);
        }
    }

    const handleStart = async () => {
        setLoading(true)
        try {
           const result = await axios.post(ServerUrl + "/api/interview/generate-questions" , {role, experience, mode , resumeText, projects, skills } , {withCredentials:true}) 
           console.log(result.data)
           if(userData){
            dispatch(setUserData({...userData , credits:result.data.creditsLeft}))
           }
           setLoading(false)
           onStart(result.data)

        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className='min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 px-4 py-12 relative overflow-hidden'
        >
            {/* Background Grid Mesh */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50 pointer-events-none z-0 animate-grid-slide" />

            <div className='w-full max-w-5xl bg-white dark:bg-zinc-900 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-200/60 dark:border-zinc-800/80 grid md:grid-cols-2 overflow-hidden relative z-10'>

                {/* Left Panel */}
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className='relative bg-slate-50 dark:bg-zinc-900/50 p-12 flex flex-col justify-between border-r border-slate-100 dark:border-zinc-800/50'
                >
                    <div className="space-y-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 uppercase tracking-widest">
                            Configure Suite
                        </span>
                        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-tight">
                            Personalize Your <br />
                            <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">AI Interview</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                            Configure your role persona. Uploading a resume allows our intelligence layers to customize deep-context questions mapped specifically to your stack.
                        </p>
                    </div>

                    <div className='space-y-4.5 mt-8'>
                        {
                            [
                                {
                                    icon: <FaUserTie className="text-emerald-600 text-lg" />,
                                    text: "Custom Role Alignment",
                                },
                                {
                                    icon: <FaMicrophoneAlt className="text-emerald-600 text-lg" />,
                                    text: "Immersive Voice Prompts",
                                },
                                {
                                    icon: <FaChartLine className="text-emerald-600 text-lg" />,
                                    text: "Transcripts & Grading",
                                },
                            ].map((item, index) => (
                                <motion.div key={index}
                                    whileHover={{ scale: 1.02, x: 4 }}
                                    className='flex items-center space-x-4 bg-white dark:bg-zinc-950 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-sm cursor-pointer transition-all duration-300'
                                >
                                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600">
                                        {item.icon}
                                    </div>
                                    <span className='text-slate-700 dark:text-slate-200 text-sm font-semibold'>{item.text}</span>
                                </motion.div>
                            ))
                        }
                    </div>
                </motion.div>

                {/* Right Form Panel */}
                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="p-12 bg-white dark:bg-zinc-900 flex flex-col justify-between"
                >
                    <div className="space-y-6">
                        <h3 className='text-2xl font-bold text-slate-800 dark:text-white tracking-tight'>
                            Interview Details
                        </h3>

                        <div className='space-y-4'>
                            {/* Role Input */}
                            <div className='relative group'>
                                <FaUserTie className='absolute top-4.5 left-4.5 text-slate-400 group-focus-within:text-emerald-500 transition-colors duration-300' />
                                <input 
                                    type='text' 
                                    placeholder='Role (e.g. Frontend Engineer)'
                                    className='w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition font-medium text-slate-700 dark:text-white text-sm placeholder:text-slate-400'
                                    onChange={(e) => setRole(e.target.value)} 
                                    value={role} 
                                />
                            </div>

                            {/* Experience Input */}
                            <div className='relative group'>
                                <FaBriefcase className='absolute top-4.5 left-4.5 text-slate-400 group-focus-within:text-emerald-500 transition-colors duration-300' />
                                <input 
                                    type='text' 
                                    placeholder='Experience (e.g. 2 years)'
                                    className='w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition font-medium text-slate-700 dark:text-white text-sm placeholder:text-slate-400'
                                    onChange={(e) => setExperience(e.target.value)} 
                                    value={experience} 
                                />
                            </div>

                            {/* Mode Select */}
                            <div className="relative">
                                <select 
                                    value={mode}
                                    onChange={(e) => setMode(e.target.value)}
                                    className='w-full py-3.5 px-4.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition font-medium text-slate-700 dark:text-white text-sm cursor-pointer appearance-none'
                                >
                                    <option value="Technical">Technical Engineering Mock</option>
                                    <option value="HR">HR Behavioral Mock</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                </div>
                            </div>

                            {/* Resume Upload Dropzone */}
                            {!analysisDone && (
                                <motion.div
                                    whileHover={{ scale: 0.99 }}
                                    onClick={() => document.getElementById("resumeUpload").click()}
                                    className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 bg-slate-50 dark:bg-zinc-950 overflow-hidden ${
                                        resumeFile 
                                            ? "border-emerald-500 bg-emerald-500/[0.02]" 
                                            : "border-slate-200 hover:border-emerald-500 dark:border-zinc-800 hover:bg-emerald-500/[0.01]"
                                    }`}
                                >
                                    {analyzing && (
                                        <div className="absolute left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent top-0 animate-[bounce_2s_infinite]" />
                                    )}

                                    <FaFileUpload className={`text-3xl mx-auto mb-3 transition-colors duration-300 ${resumeFile ? "text-emerald-500" : "text-slate-400"}`} />

                                    <input 
                                        type="file"
                                        accept="application/pdf"
                                        id="resumeUpload"
                                        className='hidden'
                                        onChange={(e) => setResumeFile(e.target.files[0])} 
                                    />

                                    <p className='text-xs font-semibold text-slate-600 dark:text-slate-300'>
                                        {resumeFile ? resumeFile.name : "Drop your PDF resume here, or click to browse"}
                                    </p>
                                    <span className="text-[10px] text-slate-400 mt-1 block">PDF files up to 5MB</span>

                                    {resumeFile && (
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleUploadResume()
                                            }}
                                            className='mt-4 w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-4 rounded-xl text-xs shadow-md transition cursor-pointer flex items-center justify-center gap-1.5'
                                        >
                                            {analyzing ? "Parsing & Optimizing..." : "Analyze Resume Stack"}
                                        </motion.button>
                                    )}
                                </motion.div>
                            )}

                            {/* Resume Analysis Display */}
                            {analysisDone && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className='bg-emerald-500/[0.02] border border-emerald-500/20 rounded-2xl p-5 space-y-4 shadow-sm'
                                >
                                    <div className="flex items-center gap-2 border-b border-emerald-500/10 pb-2 mb-2">
                                        <HiSparkles className="text-emerald-500" />
                                        <h3 className='text-xs font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider'>
                                            Resume Intelligence Report
                                        </h3>
                                    </div>

                                    {projects.length > 0 && (
                                        <div>
                                            <p className='font-bold text-slate-700 dark:text-slate-300 text-xs mb-1.5'>
                                                Parsed Projects:
                                            </p>
                                            <ul className='list-disc list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1 leading-relaxed pl-1'>
                                                {projects.map((p, i) => (
                                                    <li key={i} className="truncate">{p}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {skills.length > 0 && (
                                        <div>
                                            <p className='font-bold text-slate-700 dark:text-slate-300 text-xs mb-1.5'>
                                                Aligned Skills:
                                            </p>
                                            <div className='flex flex-wrap gap-1.5'>
                                                {skills.slice(0, 8).map((s, i) => (
                                                    <span key={i} className='bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.8 rounded-lg text-[10px] font-semibold border border-emerald-500/10'>{s}</span>
                                                ))}
                                                {skills.length > 8 && (
                                                    <span className="text-[10px] text-slate-400 font-semibold self-center">+{skills.length - 8} more</span>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    <motion.button
                        onClick={handleStart}
                        disabled={!role || !experience || loading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className='w-full disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-2xl text-sm font-bold transition duration-300 shadow-lg shadow-emerald-500/10 cursor-pointer mt-8 flex items-center justify-center gap-2'
                    >
                        {loading ? "Constructing Session..." : "Initialize Session"}
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default Step1SetUp
