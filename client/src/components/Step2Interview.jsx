import React from 'react'
import maleVideo from "../assets/videos/male-ai.mp4"
import femaleVideo from "../assets/videos/female-ai.mp4"
import Timer from './Timer'
import { motion } from "motion/react"
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import { useState } from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import axios from "axios"
import { ServerUrl } from '../App'
import { BsArrowRight } from 'react-icons/bs'

function Step2Interview({ interviewData, onFinish }) {
  const { interviewId, questions, userName } = interviewData;
  const [isIntroPhase, setIsIntroPhase] = useState(true);

  const [isMicOn, setIsMicOn] = useState(true);
  const recognitionRef = useRef(null);
  const [isAIPlaying, setIsAIPlaying] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(
    questions[0]?.timeLimit || 60
  );
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState("female");
  const [subtitle, setSubtitle] = useState("");

  const videoRef = useRef(null);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const femaleVoice =
        voices.find(v =>
          v.name.toLowerCase().includes("zira") ||
          v.name.toLowerCase().includes("samantha") ||
          v.name.toLowerCase().includes("female")
        );

      if (femaleVoice) {
        setSelectedVoice(femaleVoice);
        setVoiceGender("female");
        return;
      }

      const maleVoice =
        voices.find(v =>
          v.name.toLowerCase().includes("david") ||
          v.name.toLowerCase().includes("mark") ||
          v.name.toLowerCase().includes("male")
        );

      if (maleVoice) {
        setSelectedVoice(maleVoice);
        setVoiceGender("male");
        return;
      }

      setSelectedVoice(voices[0]);
      setVoiceGender("female");
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [])

  const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

  const speakText = (text, shouldStartMic = false) => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      const humanText = text
        .replace(/,/g, ", ... ")
        .replace(/\./g, ". ... ");

      const utterance = new SpeechSynthesisUtterance(humanText);
      utterance.voice = selectedVoice;
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsAIPlaying(true);
        stopMic()
        videoRef.current?.play();
      };

      utterance.onend = () => {
        videoRef.current?.pause();
        if (videoRef.current) videoRef.current.currentTime = 0;
        setIsAIPlaying(false);

        if (isMicOn && shouldStartMic) {
          startMic();
        }
        setTimeout(() => {
          setSubtitle("");
          resolve();
        }, 300);
      };

      setSubtitle(text);
      window.speechSynthesis.speak(utterance);
    });
  };

  useEffect(() => {
    if (!selectedVoice) return;

    const runIntro = async () => {
      if (isIntroPhase) {
        await speakText(
          `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready.`,
          false
        );

        await speakText(
          "I'll ask you a few questions. Just answer naturally, and take your time. Let's begin.",
          false
        );

        setIsIntroPhase(false)
      } else if (currentQuestion) {
        await new Promise(r => setTimeout(r, 800));

        if (currentIndex === questions.length - 1) {
          await speakText("Alright, this one might be a bit more challenging.", false);
        }

        await speakText(currentQuestion.question, true);
      }
    }

    runIntro()
  }, [selectedVoice, isIntroPhase, currentIndex])

  useEffect(() => {
    if (isIntroPhase) return;
    if (!currentQuestion) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0;
        }
        return prev - 1
      })
    }, 1000);

    return () => clearInterval(timer)
  }, [isIntroPhase, currentIndex])

  useEffect(() => {
    if (!isIntroPhase && currentQuestion) {
      setTimeLeft(currentQuestion.timeLimit || 60);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript;
      setAnswer((prev) => prev + " " + transcript);
    };

    recognitionRef.current = recognition;
  }, []);

  const startMic = () => {
    if (recognitionRef.current && !isAIPlaying) {
      try {
        recognitionRef.current.start();
      } catch { }
    }
  };

  const stopMic = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const toggleMic = () => {
    if (isMicOn) {
      stopMic();
    } else {
      startMic();
    }
    setIsMicOn(!isMicOn);
  };

  const submitAnswer = async () => {
    if (isSubmitting) return;
    stopMic()
    setIsSubmitting(true)

    try {
      const result = await axios.post(ServerUrl + "/api/interview/submit-answer", {
        interviewId,
        questionIndex: currentIndex,
        answer,
        timeTaken: currentQuestion.timeLimit - timeLeft,
      } , { withCredentials: true })

      setFeedback(result.data.feedback)
      speakText(result.data.feedback, false)
      setIsSubmitting(false)
    } catch (error) {
      console.log(error)
      setIsSubmitting(false)
    }
  }

  const handleNext = async () => {
    setAnswer("");
    setFeedback("");

    if (currentIndex + 1 >= questions.length) {
      finishInterview();
      return;
    }

    await speakText("Alright, let's move to the next question.", false);
    setCurrentIndex(currentIndex + 1);
  }

  const finishInterview = async () => {
    stopMic()
    setIsMicOn(false)
    try {
      const result = await axios.post(ServerUrl+ "/api/interview/finish" , { interviewId } , { withCredentials: true })
      onFinish(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (isIntroPhase) return;
    if (!currentQuestion) return;

    if (timeLeft === 0 && !isSubmitting && !feedback) {
      submitAnswer()
    }
  }, [timeLeft]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.abort();
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className='min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden'>
      
      {/* Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none z-0 animate-grid-slide" />

      {/* Floating Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06)_0,transparent_60%)] rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.05)_0,transparent_60%)] rounded-full blur-3xl pointer-events-none z-0" />

      <div className='w-full max-w-[1200px] min-h-[80vh] bg-white/90 dark:bg-zinc-900/90 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-200/60 dark:border-zinc-800/80 flex flex-col lg:flex-row overflow-hidden backdrop-blur-xl relative z-10'>

        {/* Left Video Desk Section */}
        <div className='w-full lg:w-[38%] bg-slate-50/50 dark:bg-zinc-900/30 flex flex-col items-center p-8 space-y-6 border-r border-slate-200/60 dark:border-zinc-800/60'>
          
          {/* Avatar Video Frame */}
          <div className="w-full max-w-sm rounded-[24px] overflow-hidden bg-slate-900 dark:bg-zinc-950 p-2 border border-slate-200/80 dark:border-zinc-800/80 shadow-lg relative group">
            
            {/* Status Bezel Tags */}
            <div className="absolute top-4 left-4 z-20 flex gap-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 ${
                isAIPlaying ? "bg-emerald-500/80 border border-emerald-400/30" : "bg-black/50 border border-white/10"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isAIPlaying ? "bg-white animate-ping" : "bg-slate-400"}`}></span>
                AI Speech
              </span>

              {isMicOn && !isAIPlaying && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest text-white bg-red-500/80 border border-red-400/30 backdrop-blur-md animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  Rec Active
                </span>
              )}
            </div>

            <video
              src={videoSource}
              key={videoSource}
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              className="w-full h-auto object-cover rounded-[18px] transition-transform duration-300"
            />
          </div>

          {/* Subtitle Teleprompter */}
          {subtitle && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className='w-full max-w-sm bg-white dark:bg-zinc-950 border border-slate-200/60 dark:border-zinc-800 rounded-2xl p-4 shadow-sm relative overflow-hidden'
            >
              <p className='text-slate-700 dark:text-slate-300 text-sm font-semibold text-center leading-relaxed'>{subtitle}</p>
            </motion.div>
          )}

          {/* Waveform Pulse Visualizer */}
          <div className="w-full max-w-sm h-12 bg-slate-900/5 dark:bg-zinc-950/20 border border-slate-200/50 dark:border-zinc-800/50 rounded-2xl flex items-center justify-center gap-1 px-8">
            {Array.from({ length: 18 }).map((_, i) => {
              let delay = 0.1 * i;
              return (
                <motion.div 
                  key={i}
                  animate={isAIPlaying ? {
                    height: ["8px", "32px", "8px"]
                  } : isMicOn && !isAIPlaying && answer ? {
                    height: ["6px", "20px", "6px"]
                  } : {
                    height: "6px"
                  }}
                  transition={isAIPlaying ? {
                    duration: 0.8,
                    repeat: Infinity,
                    delay: delay,
                    ease: "easeInOut"
                  } : isMicOn && !isAIPlaying && answer ? {
                    duration: 1.2,
                    repeat: Infinity,
                    delay: delay % 0.4,
                    ease: "easeInOut"
                  } : {}}
                  className={`w-1 rounded-full ${
                    isAIPlaying ? "bg-emerald-500" : isMicOn ? "bg-red-400" : "bg-slate-300 dark:bg-zinc-700"
                  }`}
                  style={{ height: "6px" }}
                />
              )
            })}
          </div>

          {/* Timer & Progress Control Desk */}
          <div className='w-full max-w-sm bg-white dark:bg-zinc-950 border border-slate-200/60 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-4'>
            <div className='flex justify-between items-center'>
              <span className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>
                Session Monitor
              </span>
              <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.8 rounded-lg ${
                isAIPlaying ? "bg-emerald-500/10 text-emerald-600" : "bg-slate-100 text-slate-500"
              }`}>
                {isAIPlaying ? "AI Speaking" : "User Input"}
              </span>
            </div>

            <div className="h-px bg-slate-100 dark:bg-zinc-800"></div>

            <div className='flex justify-center py-2'>
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
            </div>

            <div className="h-px bg-slate-100 dark:bg-zinc-800"></div>

            <div className='grid grid-cols-2 gap-4 text-center'>
              <div>
                <span className='text-xl font-bold text-slate-800 dark:text-white block'>{currentIndex + 1}</span>
                <span className='text-[10px] font-semibold text-slate-400 uppercase tracking-wider'>Current</span>
              </div>

              <div>
                <span className='text-xl font-bold text-slate-800 dark:text-white block'>{questions.length}</span>
                <span className='text-[10px] font-semibold text-slate-400 uppercase tracking-wider'>Total Rounds</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Editor/Answering Panel */}
        <div className='flex-1 flex flex-col p-8 sm:p-10 relative bg-white dark:bg-zinc-900 justify-between'>
          <div className="space-y-6 flex-1 flex flex-col">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
              <h2 className='text-2xl font-bold text-slate-800 dark:text-white tracking-tight flex items-center gap-2'>
                Interview Console <span className="text-emerald-500 font-medium text-xs border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase tracking-widest">Active</span>
              </h2>
            </div>

            {/* AI Question Card */}
            {!isIntroPhase && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className='relative bg-slate-50 dark:bg-zinc-950 p-6 rounded-2xl border border-slate-200/50 dark:border-zinc-800 shadow-sm space-y-2'
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                    currentQuestion?.difficulty === "hard" 
                      ? "bg-red-50 text-red-600 border-red-200" 
                      : currentQuestion?.difficulty === "medium"
                        ? "bg-amber-50 text-amber-600 border-amber-200"
                        : "bg-emerald-50 text-emerald-600 border-emerald-200"
                  }`}>
                    {currentQuestion?.difficulty}
                  </span>
                </div>

                <div className='text-base sm:text-lg font-bold text-slate-800 dark:text-white leading-snug'>{currentQuestion?.question}</div>
              </motion.div>
            )}

            {/* Answer Text Area */}
            <textarea
              placeholder="Type or click the microphone icon to transcribe your response..."
              onChange={(e) => setAnswer(e.target.value)}
              value={answer}
              className="flex-1 bg-slate-50 dark:bg-zinc-950 p-6 rounded-2xl resize-none outline-none border border-slate-200/60 dark:border-zinc-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition font-medium text-slate-700 dark:text-slate-200 text-sm leading-relaxed placeholder:text-slate-400" 
            />
          </div>

          {/* Answering Controls Footer */}
          {!feedback ? (
            <div className='flex items-center gap-4 mt-8'>
              <motion.button
                onClick={toggleMic}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 flex items-center justify-center rounded-2xl shadow-lg border transition-all duration-300 cursor-pointer ${
                  isMicOn 
                    ? "bg-red-500 text-white border-red-400 shadow-red-500/10" 
                    : "bg-slate-900 text-white border-slate-800 shadow-slate-900/10"
                }`}
              >
                {isMicOn ? <FaMicrophone size={18} className="animate-pulse" /> : <FaMicrophoneSlash size={18} />}
              </motion.button>

              <motion.button
                onClick={submitAnswer}
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className='flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl shadow-lg shadow-emerald-500/15 transition font-bold disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2'
              >
                {isSubmitting ? "Evaluating response..." : "Submit Answer"}
              </motion.button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className='mt-8 bg-emerald-500/[0.02] border border-emerald-500/20 p-6 rounded-2xl shadow-sm space-y-4'
            >
              <div className="space-y-1.5">
                <span className='text-[10px] text-emerald-600 font-extrabold uppercase tracking-widest'>
                  Immediate AI Feedback
                </span>
                <p className='text-slate-700 dark:text-slate-300 font-semibold text-sm leading-relaxed'>{feedback}</p>
              </div>

              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className='w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl shadow-md transition font-bold cursor-pointer flex items-center justify-center gap-1.5'
              >
                Next Round <BsArrowRight size={16}/>
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step2Interview
