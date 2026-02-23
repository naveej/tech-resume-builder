import React, { useRef, useState } from "react";
import { useResume } from "./hooks/useResume";
import {
  Plus, Github, Mail, Briefcase, Code, User, 
  Palette, CheckCircle2, AlertCircle, ShieldCheck, Printer, ExternalLink
} from "lucide-react";

function App() {
  const { data, updatePersonal, addExperience, addProject, setData, validateAndSanitize } = useResume();
  const [accentColor, setAccentColor] = useState("text-blue-600");
  const [bgColor, setBgColor] = useState("bg-blue-600");
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const resumeRef = useRef();

  const colors = [
    { name: "Blue", text: "text-blue-600", bg: "bg-blue-600" },
    { name: "Emerald", text: "text-emerald-600", bg: "bg-emerald-600" },
    { name: "Rose", text: "text-rose-600", bg: "bg-rose-600" },
    { name: "Slate", text: "text-slate-800", bg: "bg-slate-800" },
  ];

  const showToast = (msg, type = "warning") => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleEmailChange = (val) => {
    updatePersonal("email", val);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val.length > 5 && !emailRegex.test(val)) {
      showToast("Invalid email format", "warning");
    }
  };

  const updateList = (section, index, field, value) => {
    const safeValue = validateAndSanitize(field, value);
    const newList = [...data[section]];
    newList[index][field] = safeValue;
    setData({ ...data, [section]: newList });
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 font-sans overflow-hidden relative">
      
      {/* TOAST SYSTEM */}
      {toast.show && (
        <div className={`fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-2xl shadow-2xl border animate-bounce ${
          toast.type === "success" ? "bg-emerald-500 border-emerald-400" : "bg-rose-500 border-rose-400"
        }`}>
          {toast.type === "success" ? <CheckCircle2 size={20}/> : <AlertCircle size={20}/>}
          <span className="font-bold text-sm tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* EDITOR */}
      <div className="w-[45%] h-full p-8 overflow-y-auto bg-slate-800 border-r border-slate-700 custom-scrollbar z-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ShieldCheck className="text-emerald-400" /> STRICT_BUILDER <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">STRICT MODE ON</span>
          </h1>
          <div className="flex gap-2">
            {colors.map((c) => (
              <button key={c.name} onClick={() => { setAccentColor(c.text); setBgColor(c.bg); }} className={`w-4 h-4 rounded-full ${c.bg} border border-white/20`} />
            ))}
          </div>
        </div>

        <div className="space-y-6 pb-20">
          <section className="bg-slate-700/30 p-5 rounded-xl border border-slate-600">
            <h2 className="text-sm uppercase font-bold text-slate-400 mb-4 flex items-center gap-2"><User size={14} /> Identity (Alpha-Only)</h2>
            <div className="grid grid-cols-2 gap-3">
              <input className="editor-input" placeholder="Name (Letters only)" value={data.personal.name} onChange={(e) => updatePersonal("name", e.target.value)} />
              <input className="editor-input" placeholder="Role (Letters only)" value={data.personal.role} onChange={(e) => updatePersonal("role", e.target.value)} />
              <input className="editor-input" placeholder="Email" value={data.personal.email} onChange={(e) => handleEmailChange(e.target.value)} />
              <input className="editor-input" placeholder="GitHub" value={data.personal.github} onChange={(e) => updatePersonal("github", e.target.value)} />
            </div>
            <textarea className="editor-input w-full mt-3 h-20" placeholder="Summary..." value={data.personal.summary} onChange={(e) => updatePersonal("summary", e.target.value)} />
          </section>

          <section className="bg-slate-700/30 p-5 rounded-xl border border-slate-600">
            <h2 className="text-sm uppercase font-bold text-slate-400 mb-4 flex items-center gap-2"><Palette size={14} /> Expertise</h2>
            {['languages', 'frameworks', 'tools'].map(cat => (
              <div key={cat} className="mb-2">
                <label className="text-[10px] text-slate-500 uppercase font-bold ml-1">{cat}</label>
                <input className="editor-input w-full mt-1" value={data.skills[cat]} onChange={(e) => setData({...data, skills: {...data.skills, [cat]: validateAndSanitize(cat, e.target.value)}})} />
              </div>
            ))}
          </section>

          <section className="bg-slate-700/30 p-5 rounded-xl border border-slate-600">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm uppercase font-bold text-slate-400">Experience</h2>
              <button onClick={() => {addExperience(); showToast("Field Added", "success")}} className="p-1 hover:bg-blue-500 rounded text-blue-400"><Plus size={18} /></button>
            </div>
            {data.experience.map((exp, i) => (
              <div key={exp.id} className="mb-6 space-y-2 border-l-2 border-slate-600 pl-3">
                <input className="editor-input w-full font-bold" placeholder="Company" value={exp.company} onChange={(e) => updateList("experience", i, "company", e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                   <input className="editor-input text-xs" placeholder="Start Date" value={exp.startDate} onChange={(e) => updateList("experience", i, "startDate", e.target.value)} />
                   <input className="editor-input text-xs" placeholder="End Date" value={exp.endDate} onChange={(e) => updateList("experience", i, "endDate", e.target.value)} />
                </div>
                <textarea className="editor-input w-full text-xs" placeholder="Achievements..." rows="3" value={exp.desc} onChange={(e) => updateList("experience", i, "desc", e.target.value)} />
              </div>
            ))}
          </section>

          <button onClick={() => window.print()} className={`w-full py-4 ${bgColor} rounded-xl font-black text-white uppercase tracking-widest flex justify-center items-center gap-2 shadow-lg active:scale-95 transition-all`}>
            <Printer size={20} /> Open Print Dialog
          </button>
        </div>
      </div>

      {/* PREVIEW */}
      <div className="flex-1 bg-slate-900 p-8 overflow-y-auto flex justify-center items-start bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
        <div ref={resumeRef} className="resume-paper bg-white text-slate-900 shadow-2xl w-[210mm] min-h-[297mm] flex flex-row transform origin-top scale-[0.7] xl:scale-[0.85] 2xl:scale-100">
          <div className="w-[32%] bg-slate-50 border-r border-slate-200 p-8 text-left">
            <div className={`w-16 h-1.5 ${bgColor} mb-8 rounded-full`}></div>
            <section className="mb-10">
              <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${accentColor} mb-6`}>Connect</h3>
              <div className="space-y-4 text-[11px] font-medium text-slate-600">
                <p className="flex items-center gap-3 text-xs text-black"><Mail size={12} className={accentColor}/> {data.personal.email || "dev@mail.com"}</p>
                <p className="flex items-center gap-3 text-xs text-black"><Github size={12} className={accentColor}/> {data.personal.github || "github.com/user"}</p>
              </div>
            </section>
            <section>
              <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${accentColor} mb-6`}>Expertise</h3>
              {Object.entries(data.skills).map(([key, val]) => (
                <div key={key} className="mb-6">
                  <h4 className="text-[9px] uppercase font-black text-slate-400 mb-2">{key}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {val && val.split(",").map((s) => (
                      <span key={s} className="bg-white border border-slate-200 px-2 py-1 rounded text-[9px] font-bold text-slate-700 uppercase">{s.trim()}</span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>
          <div className="flex-1 p-12 text-left">
            <header className="mb-12">
              <h1 className="text-5xl font-black text-slate-900 leading-[0.85] tracking-tighter uppercase mb-4 text-black">{data.personal.name || "FIRST LAST"}</h1>
              <p className={`text-xl font-black ${accentColor} tracking-widest uppercase`}>{data.personal.role || "ENGINEER"}</p>
              <div className="h-px bg-slate-100 w-full my-6"></div>
              <p className="text-[12px] text-slate-500 leading-relaxed font-medium text-black">{data.personal.summary || "Summary..."}</p>
            </header>
            <section className="mb-10">
              <h3 className="flex items-center gap-3 text-xs font-black text-slate-900 mb-6 uppercase tracking-[0.3em]"><Briefcase size={16} className={accentColor} /> Experience</h3>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-8 pl-4 border-l border-slate-100">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[14px] font-black text-slate-800 uppercase text-black">{exp.company || "Company"}</span>
                    <span className="text-slate-400 font-bold text-[10px] uppercase">{exp.startDate} — {exp.endDate}</span>
                  </div>
                  <ul className="list-disc ml-4 text-[11px] text-slate-600 space-y-1.5">
                    {exp.desc && exp.desc.split("\n").map((l, i) => <li key={i}>{l}</li>)}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;