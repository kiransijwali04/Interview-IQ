import React from 'react'
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from "motion/react"
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

function Step3Report({ report }) {
  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950">
        <p className="text-slate-500 dark:text-slate-400 text-lg font-semibold animate-pulse">Loading Report...</p>
      </div>
    );
  }
  const navigate = useNavigate()
  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  const questionScoreData = questionWiseScore.map((score, index) => ({
    name: `Q${index + 1}`,
    score: score.score || 0
  }))

  const skills = [
    { label: "Confidence", value: confidence },
    { label: "Communication", value: communication },
    { label: "Correctness", value: correctness },
  ];

  let performanceText = "";
  let shortTagline = "";

  if (finalScore >= 8) {
    performanceText = "Ready for job opportunities.";
    shortTagline = "Excellent clarity and structured responses.";
  } else if (finalScore >= 5) {
    performanceText = "Needs minor improvement before interviews.";
    shortTagline = "Good foundation, refine articulation.";
  } else {
    performanceText = "Significant improvement required.";
    shortTagline = "Work on clarity and confidence.";
  }

  const score = finalScore;
  const percentage = (score / 10) * 100;

  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let currentY = 25;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(34, 197, 94);
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, { align: "center" });

    currentY += 5;
    doc.setDrawColor(34, 197, 94);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

    currentY += 15;
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Final Score: ${finalScore}/10`, pageWidth / 2, currentY + 12, { align: "center" });

    currentY += 30;
    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

    doc.setFontSize(12);
    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

    currentY += 45;
    let advice = "";
    if (finalScore >= 8) {
      advice = "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
    } else if (finalScore >= 5) {
      advice = "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
    } else {
      advice = "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(220);
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

    doc.setFont("helvetica", "bold");
    doc.text("Professional Advice", margin + 10, currentY + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    doc.text(splitAdvice, margin + 10, currentY + 20);

    currentY += 50;
    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, i) => [
        `${i + 1}`,
        q.question,
        `${q.score}/10`,
        q.feedback,
      ]),
      styles: {
        fontSize: 9,
        cellPadding: 5,
        valign: "top",
      },
      headStyles: {
        fillColor: [34, 197, 94],
        textColor: 255,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" },
        1: { cellWidth: 55 },
        2: { cellWidth: 20, halign: "center" },
        3: { cellWidth: "auto" },
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251],
      },
    });

    doc.save("AI_Interview_Report.pdf");
  };

  return (
    <div className='min-h-screen bg-slate-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-10 py-8 relative overflow-hidden'>
      {/* Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none z-0 animate-grid-slide" />

      {/* Header Panel */}
      <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 relative z-10 border-b border-slate-200/50 dark:border-zinc-800/50 pb-6'>
        <div className='flex items-center gap-4 flex-wrap'>
          <button
            onClick={() => navigate("/history")}
            className='p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer'
          >
            <FaArrowLeft className='text-slate-600 dark:text-slate-300' />
          </button>

          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 uppercase tracking-widest mb-1.5">
              Performance Insights
            </span>
            <h1 className='text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-none'>
              Interview Analytics
            </h1>
          </div>
        </div>

        <button 
          onClick={downloadPDF} 
          className='bg-slate-900 dark:bg-emerald-600 hover:opacity-90 text-white px-6 py-3.5 rounded-2xl shadow-lg shadow-slate-900/10 dark:shadow-emerald-500/10 transition-all duration-300 font-bold text-sm text-nowrap cursor-pointer'
        >
          Download PDF Report
        </button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10'>

        {/* Left Stats Deck */}
        <div className='space-y-6'>
          {/* Score card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-zinc-900 rounded-[28px] border border-slate-200/60 dark:border-zinc-800/80 p-8 text-center shadow-[0_10px_35px_rgba(0,0,0,0.01)]"
          >
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-6">
              Overall Performance Rating
            </h3>
            
            <div className='relative w-28 h-28 mx-auto'>
              <CircularProgressbar
                value={percentage}
                text={`${score}/10`}
                styles={buildStyles({
                  textSize: "20px",
                  pathColor: "#10b981",
                  textColor: "#0f172a",
                  trailColor: "#f1f5f9",
                })}
              />
            </div>

            <p className="text-slate-400 mt-4 text-xs font-semibold tracking-wider uppercase">
              Score Metric
            </p>

            <div className="mt-5 border-t border-slate-100 dark:border-zinc-800/85 pt-5 space-y-1">
              <p className="font-bold text-slate-800 dark:text-white text-base leading-tight">
                {performanceText}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                {shortTagline}
              </p>
            </div>
          </motion.div>

          {/* Skill card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='bg-white dark:bg-zinc-900 rounded-[28px] border border-slate-200/60 dark:border-zinc-800/80 p-8 shadow-[0_10px_35px_rgba(0,0,0,0.01)]'
          >
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-6">
              Competence Breakdown
            </h3>

            <div className='space-y-6'>
              {
                skills.map((s, i) => (
                  <div key={i} className="space-y-2">
                    <div className='flex justify-between items-center text-xs sm:text-sm'>
                      <span className="font-bold text-slate-600 dark:text-slate-300">{s.label}</span>
                      <span className='font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded text-xs'>{s.value}/10</span>
                    </div>

                    <div className='bg-slate-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden'>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${s.value * 10}%` }}
                        transition={{ duration: 1, ease: "easeOut", delay: i * 0.15 }}
                        className='bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full'
                      />
                    </div>
                  </div>
                ))
              }
            </div>
          </motion.div>
        </div>

        {/* Right Details Deck */}
        <div className='lg:col-span-2 space-y-6'>

          {/* Recharts Area Chart Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className='bg-white dark:bg-zinc-900 rounded-[28px] border border-slate-200/60 dark:border-zinc-800/80 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.01)]'
          >
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-6">
              Round Performance Progression
            </h3>

            <div className='h-64 sm:h-72 w-full'>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={questionScoreData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderRadius: '12px', 
                      border: 'none', 
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: '600'
                    }} 
                  />
                  <Area 
                    type="monotone"
                    dataKey="score"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#scoreGlow)"
                    strokeWidth={3} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Question breakdown cards list */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='bg-white dark:bg-zinc-900 rounded-[28px] border border-slate-200/60 dark:border-zinc-800/80 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.01)]'
          >
            <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-6">
              Rounds Breakdown & Evaluation
            </h3>
            
            <div className='space-y-6'>
              {questionWiseScore.map((q, i) => (
                <div key={i} className='bg-slate-50 dark:bg-zinc-950 p-6 rounded-2xl border border-slate-200/60 dark:border-zinc-800/80 space-y-4'>

                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4'>
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                        Round {i + 1}
                      </span>
                      <p className="font-bold text-slate-800 dark:text-white text-sm sm:text-base leading-snug">
                        {q.question || "Question not available"}
                      </p>
                    </div>

                    <span className='bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-bold text-xs sm:text-sm w-fit self-start sm:self-auto text-nowrap'>
                      Score: {q.score ?? 0}/10
                    </span>
                  </div>

                  <div className='bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/50 p-4 rounded-xl shadow-sm'>
                    <p className='text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-widest mb-1'>
                      AI Feedback Analysis
                    </p>
                    <p className='text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed'>
                      {q.feedback && q.feedback.trim() !== ""
                        ? q.feedback
                        : "No feedback evaluation generated for this response."}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Step3Report
