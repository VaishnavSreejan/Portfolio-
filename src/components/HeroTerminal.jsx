import React, { useState, useRef, useEffect } from 'react';
import { CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { certifications } from '../data/certifications';

export const HeroTerminal = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Vaishnav Sreejan Developer Shell v2.5 (x86_64)' },
    { type: 'output', text: 'Type "help" or tap any quick command below.' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isRunningEtl, setIsRunningEtl] = useState(false);
  const logContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTo({
        top: logContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    const newHistory = [...history, { type: 'command', text: cmd }];

    if (cleanCmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cleanCmd === 'help') {
      newHistory.push({
        type: 'output',
        text: 'Available commands:\n  whoami      - Developer profile, internships & credentials\n  skills      - Live technical stack across all 7 domains\n  projects    - Core projects & Data Science ML builds\n  certs       - Latest licenses, awards & certifications\n  run etl     - Simulate SQL Migrator pipeline execution\n  contact     - Direct email & social links\n  clear       - Clear terminal window'
      });
    } else if (cleanCmd === 'whoami') {
      newHistory.push({
        type: 'output',
        text: `Name:        ${personalInfo.name}\nRole:        ${personalInfo.title}\nCollege:     ${personalInfo.education.institution}\nStatus:      ${personalInfo.education.status}\nInternships: ${experiences.length} Completed (${experiences.map((e) => e.organization).join(', ')})\nCredentials: ${certifications.length} Verified (IIT Bombay 2★, NASA Space Apps, YIP 9.0, MS Learn)`
      });
    } else if (cleanCmd === 'skills') {
      const skillsSummary = skillCategories
        .map((cat) => `${cat.title.padEnd(18, ' ')} ${cat.skills.map((s) => s.name).join(', ')}`)
        .join('\n');
      newHistory.push({
        type: 'output',
        text: `${skillsSummary}\nHighlights:        Transact-SQL (T-SQL), Code Auditing, Generative AI`
      });
    } else if (cleanCmd === 'projects') {
      const coreList = projects
        .map((p, idx) => `${idx + 1}. ${p.shortTitle.padEnd(15, ' ')} - ${p.type} (${p.technologies.slice(0, 4).join(', ')})`)
        .join('\n');
      newHistory.push({
        type: 'output',
        text: `${coreList}\n4. CodeAlpha ML    - Sales Prediction, Iris Classification, Unemployment Analysis (Scikit-learn, Streamlit)\n5. Hackathons      - 2026 NASA Space Apps Challenge & YIP 9.0 Innovation`
      });
    } else if (cleanCmd === 'certs' || cleanCmd === 'certifications') {
      const topCerts = certifications
        .slice(0, 6)
        .map((c, idx) => `${idx + 1}. ${c.title}`)
        .join('\n');
      newHistory.push({
        type: 'output',
        text: `Total Verified Credentials: ${certifications.length}\n${topCerts}\n...plus ${certifications.length - 6} more in the Certifications section below.`
      });
    } else if (cleanCmd === 'contact') {
      newHistory.push({
        type: 'output',
        text: `Email:    ${personalInfo.contact.email}\nGitHub:   ${personalInfo.contact.github}\nLinkedIn: ${personalInfo.contact.linkedin}\nLocation: ${personalInfo.contact.location}`
      });
    } else if (cleanCmd === 'run etl') {
      setIsRunningEtl(true);
      newHistory.push({ type: 'output', text: '[INFO] Initializing SQL Migrator ETL pipeline...' });
      setHistory(newHistory);

      setTimeout(() => {
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: '[EXTRACT] Connecting to MySQL source database... OK (Found 12 schemas)' },
          { type: 'output', text: '[TRANSFORM] Normalizing data types & verifying relational constraints...' },
          { type: 'output', text: '[LOAD] Batch inserting records into PostgreSQL with atomic transactions...' },
          { type: 'success', text: '[SUCCESS] 100% Data migration completed. Audit report generated successfully.' }
        ]);
        setIsRunningEtl(false);
      }, 700);
      return;
    } else if (cleanCmd === '') {
      // do nothing
    } else {
      newHistory.push({
        type: 'error',
        text: `Command not found: "${cmd}". Type "help" for a list of available commands.`
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    handleCommand(inputVal);
    setInputVal('');
  };

  return (
    <div className="w-full rounded-2xl bg-[#070A12] border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 text-slate-400 text-[11px] font-sans font-medium">vaishnav@terminal:~</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Interactive</span>
        </div>
      </div>

      {/* Quick Action Command Chips */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 sm:p-2.5 bg-slate-950/70 border-b border-slate-800/80 text-[11px]">
        <span className="text-slate-500 text-[10px] mr-1 hidden sm:inline">Try:</span>
        {['whoami', 'skills', 'projects', 'certs', 'run etl', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleCommand(cmd)}
            disabled={isRunningEtl}
            className="px-2.5 py-1 sm:py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 transition-colors border border-slate-700/60 active:scale-95"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Log Area */}
      <div
        ref={logContainerRef}
        className="p-3 sm:p-4 max-h-48 sm:max-h-56 min-h-[140px] sm:min-h-[160px] overflow-y-auto space-y-2 select-text"
      >
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed">
            {item.type === 'command' && (
              <div className="flex items-center gap-1 text-slate-300">
                <span className="text-emerald-400 font-bold">$</span>
                <span className="text-white font-semibold">{item.text}</span>
              </div>
            )}
            {item.type === 'output' && (
              <pre className="text-slate-300 whitespace-pre-wrap font-mono text-[10px] sm:text-[11px] leading-relaxed">
                {item.text}
              </pre>
            )}
            {item.type === 'success' && (
              <pre className="text-emerald-400 whitespace-pre-wrap font-mono text-[10px] sm:text-[11px] font-semibold">
                {item.text}
              </pre>
            )}
            {item.type === 'error' && (
              <pre className="text-red-400 whitespace-pre-wrap font-mono text-[10px] sm:text-[11px]">
                {item.text}
              </pre>
            )}
          </div>
        ))}
      </div>

      {/* Terminal Input Prompt */}
      <form onSubmit={onSubmit} className="flex items-center px-3 sm:px-4 py-2 bg-slate-950 border-t border-slate-800/80">
        <span className="text-emerald-400 font-bold mr-2 text-xs">$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type command (e.g. projects, skills, certs)..."
          className="flex-1 bg-transparent border-none text-white placeholder-slate-600 focus:outline-none text-base sm:text-xs font-mono"
        />
        <button
          type="submit"
          className="text-slate-500 hover:text-blue-400 p-1.5 transition-colors"
          title="Submit command"
          aria-label="Submit command"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
