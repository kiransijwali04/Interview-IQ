import React from 'react'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import { motion } from "motion/react";
import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText
} from "react-icons/bs";
import { HiSparkles } from "react-icons/hi";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AuthModel from '../components/AuthModel';
import hrImg from "../assets/HR.png";
import techImg from "../assets/tech.png";
import confidenceImg from "../assets/confi.png";
import creditImg from "../assets/credit.png";
import evalImg from "../assets/ai-ans.png";
import resumeImg from "../assets/resume.png";
import pdfImg from "../assets/pdf.png";
import analyticsImg from "../assets/history.png";
import Footer from '../components/Footer';

function Home() {
  const { userData } = useSelector((state) => state.user)
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate()

  return (
    <div className='min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col relative overflow-hidden selection:bg-emerald-500/20 selection:text-emerald-900'>
      
      {/* Premium Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none z-0 animate-grid-slide" />

      {/* Floating Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0,transparent_60%)] rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.06)_0,transparent_60%)] rounded-full blur-3xl pointer-events-none z-0" />

      <Navbar />

      <div className='flex-1 px-6 py-20 relative z-10'>
        <div className='max-w-6xl mx-auto'>

          {/* Sparkle Badge */}
          <div className='flex justify-center mb-6'>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className='bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-200 text-xs font-semibold px-4.5 py-1.8 rounded-full flex items-center gap-2 border border-slate-200/60 dark:border-zinc-800 shadow-[0_4px_15px_rgba(0,0,0,0.03)]'
            >
              <HiSparkles size={14} className="text-emerald-500 animate-pulse" />
              AI-Powered Professional Mock Interview Platform
            </motion.div>
          </div>

          {/* Hero Header */}
          <div className='text-center mb-24'>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className='text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-4xl mx-auto text-slate-800 dark:text-white'
              >
                Ace Your Next Round with <br />
                <span className='relative inline-block mt-2'>
                  <span className='bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent'>
                    AI Intelligence
                  </span>
                  <span className="absolute left-0 bottom-0.5 w-full h-[3px] bg-gradient-to-r from-emerald-500/30 to-teal-400/30 rounded-full"></span>
                </span>
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className='text-slate-500 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed'
            >
              Interactive, role-specific mock interviews featuring real-time audio transcripts, adaptive follow-ups, and in-depth communication grading.
            </motion.p>

            {/* Action Buttons */}
            <div className='flex flex-wrap justify-center gap-4.5 mt-10'>
              <motion.button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true)
                    return;
                  }
                  navigate("/interview")
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='bg-slate-900 dark:bg-emerald-600 hover:opacity-95 text-white font-semibold px-8 py-3.5 rounded-2xl shadow-lg shadow-slate-900/10 dark:shadow-emerald-500/10 transition cursor-pointer flex items-center gap-2'
              >
                Start Free Interview <BsRobot />
              </motion.button>

              <motion.button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true)
                    return;
                  }
                  navigate("/history")
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-slate-200 font-semibold px-8 py-3.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-zinc-850 shadow-sm transition cursor-pointer'
              >
                View Analytics & History
              </motion.button>
            </div>
          </div>

          {/* Core Steps Section */}
          <div className='flex flex-col md:flex-row justify-center items-stretch gap-8 mb-28 relative z-10'>
            {
              [
                {
                  icon: <BsRobot size={22} />,
                  step: "STEP 1",
                  title: "Persona Selection",
                  desc: "Upload your PDF resume. AI parses your target job, past experience, and projects to customize questions.",
                  color: "from-emerald-500 to-emerald-600"
                },
                {
                  icon: <BsMic size={22} />,
                  step: "STEP 2",
                  title: "Immersive Voice Suite",
                  desc: "Answer aloud via speech recognition. AI listens, keeps time, and generates dynamic behavioral follow-up prompts.",
                  color: "from-teal-500 to-teal-600"
                },
                {
                  icon: <BsClock size={22} />,
                  step: "STEP 3",
                  title: "Real-Time Scoring",
                  desc: "Get immediate reports detailing correctness, posture confidence, grammatical flow, and detailed response tips.",
                  color: "from-emerald-600 to-teal-500"
                }
              ].map((item, index) => (
                <motion.div key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="bg-white dark:bg-zinc-900 rounded-[28px] border border-slate-200/60 dark:border-zinc-800/80 p-8 flex-1 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.06)] hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${item.color} text-white flex items-center justify-center shadow-md shadow-emerald-500/10`}>
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold tracking-widest block uppercase mb-1">{item.step}</span>
                      <h3 className="font-bold text-slate-800 dark:text-white text-lg tracking-tight mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            }
          </div>

          {/* Features Section */}
          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='text-3xl sm:text-4xl font-extrabold tracking-tight text-center mb-16 text-slate-800 dark:text-white'
            >
              Advanced AI <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">Capabilities</span>
            </motion.h2>

            <div className='grid md:grid-cols-2 gap-8'>
              {
                [
                  {
                    image: evalImg,
                    icon: <BsBarChart size={18} />,
                    title: "Communication Evaluation",
                    desc: "Our neural evaluators grade each query based on syntax, vocabulary structure, speech confidence, and technical delivery."
                  },
                  {
                    image: resumeImg,
                    icon: <BsFileEarmarkText size={18} />,
                    title: "Tailored Resume Mapping",
                    desc: "Analyze project text and skills from your uploaded PDF to build realistic scenario-based inquiries matching target roles."
                  },
                  {
                    image: pdfImg,
                    icon: <BsFileEarmarkText size={18} />,
                    title: "PDF Analytics Report",
                    desc: "Generate professional offline summaries of your score card, completed transcript answers, and custom mentor advice."
                  },
                  {
                    image: analyticsImg,
                    icon: <BsBarChart size={18} />,
                    title: "Trend Performance Maps",
                    desc: "Review historical mock tests, identify core knowledge gaps, and watch confidence ratings increase over time."
                  }
                ].map((item, index) => (
                  <motion.div key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className='bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800/80 rounded-[28px] p-8 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.03)] hover:border-slate-300 transition-all duration-300'
                  >
                    <div className='flex flex-col sm:flex-row items-center gap-8'>
                      <div className='w-full sm:w-1/2 flex justify-center bg-slate-50 dark:bg-zinc-850 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800/50'>
                        <img src={item.image} alt={item.title} className='w-full h-auto object-contain max-h-40 rounded-lg' />
                      </div>

                      <div className='w-full sm:w-1/2 space-y-4'>
                        <div className='bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-10 h-10 rounded-xl flex items-center justify-center'>
                          {item.icon}
                        </div>
                        <div>
                          <h3 className='font-bold text-slate-800 dark:text-white text-lg tracking-tight mb-2'>{item.title}</h3>
                          <p className='text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed'>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              }
            </div>
          </div>

          {/* Modes Section */}
          <div className='mb-20'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='text-3xl sm:text-4xl font-extrabold tracking-tight text-center mb-16 text-slate-800 dark:text-white'
            >
              Enterprise <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">Interview Suites</span>
            </motion.h2>

            <div className='grid md:grid-cols-2 gap-8'>
              {
                [
                  {
                    img: hrImg,
                    title: "HR Behavioral Suite",
                    desc: "Simulate corporate culture matching. Grades communication clarity, soft-skills confidence, and response structuring."
                  },
                  {
                    img: techImg,
                    title: "Technical Engineering Deck",
                    desc: "Deep core questioning on coding principles, architecture layouts, algorithm setups, and project logic."
                  },
                  {
                    img: confidenceImg,
                    title: "Clarity Audio Analytics",
                    desc: "Understands user speech pacing (words per minute), vocabulary patterns, and confidence values dynamically."
                  },
                  {
                    img: creditImg,
                    title: "Transactional Credits System",
                    desc: "Enjoy seamless, atomic credit payments backed by safe signature verifications."
                  }
                ].map((mode, index) => (
                  <motion.div key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800/80 rounded-[28px] p-8 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.03)] hover:border-slate-300 transition-all duration-300"
                  >
                    <div className='flex items-center justify-between gap-6'>
                      <div className="w-1/2 space-y-3">
                        <h3 className="font-bold text-slate-800 dark:text-white text-lg tracking-tight">
                          {mode.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {mode.desc}
                        </p>
                      </div>

                      {/* Right Image Bezel */}
                      <div className="w-1/2 flex justify-end">
                        <div className="p-3 bg-slate-50 dark:bg-zinc-850 rounded-2xl border border-slate-100 dark:border-zinc-800/50">
                          <img
                            src={mode.img}
                            alt={mode.title}
                            className="w-24 h-24 object-contain rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              }
            </div>
          </div>

        </div>
      </div>

      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}

      <Footer />
    </div>
  )
}

export default Home
