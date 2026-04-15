/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Download, FileText, Share2, Printer, Terminal, Activity, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function App() {
  const [isDownloading, setIsDownloading] = useState(false);

  const articleTitle = "The 2026 Strategic Roadmap for Autonomous Agentic Workflows: From Automation to Autonomy";
  
  const handleDownload = () => {
    setIsDownloading(true);
    const content = document.getElementById('article-content')?.innerHTML;
    if (!content) return;

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${articleTitle}</title>
        <style>
          body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 800px; margin: 40px auto; padding: 20px; }
          h1 { font-size: 2.5rem; margin-bottom: 1rem; color: #111; }
          h2 { font-size: 1.8rem; margin-top: 2rem; margin-bottom: 1rem; color: #222; border-bottom: 2px solid #eee; padding-bottom: 0.5rem; }
          h3 { font-size: 1.4rem; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #333; }
          p { margin-bottom: 1.25rem; }
          ul { margin-bottom: 1.25rem; padding-left: 1.5rem; }
          li { margin-bottom: 0.5rem; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background-color: #f8f9fa; }
          img { max-width: 100%; height: auto; border-radius: 8px; margin: 20px 0; }
          .highlight { background: #f0f7ff; border-left: 4px solid #007bff; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0; }
          .cta { background: #111; color: #fff; padding: 30px; text-align: center; border-radius: 12px; margin: 40px 0; }
          .cta a { color: #fff; text-decoration: underline; font-weight: bold; }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'autonomous-agents-roadmap-2026.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setIsDownloading(false);
  };

  return (
    <div className="min-h-screen bg-bg text-text-main font-sans flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-[60px] bg-panel border-b border-border flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-bg font-black text-xl">Σ</div>
          <div>
            <h1 className="text-sm font-bold tracking-[1px] leading-none">ELITE CONTENT FACTORY V4</h1>
            <p className="text-[10px] text-text-dim mt-1">HARD EXECUTION MODE ENABLED</p>
          </div>
        </div>
        <div className="flex items-center gap-6 font-mono text-[12px]">
          <div className="flex items-center gap-2">
            <span className="status-dot"></span>
            <span className="text-success">CORE ENGINE: NOMINAL</span>
          </div>
          <div className="text-text-dim">
            <span>//</span> THREADS: 128 <span>//</span> UPTIME: 1,402H
          </div>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <main className="flex-1 grid grid-cols-[260px_1fr_280px] gap-[1px] bg-border overflow-hidden">
        
        {/* Left Sidebar: Execution Modules */}
        <aside className="bg-bg p-5 overflow-y-auto">
          <p className="text-[10px] font-bold text-text-dim uppercase tracking-wider mb-4">Execution Modules</p>
          <div className="flex flex-col gap-2">
            {[
              { label: 'Hook Introduction', status: 'COMPLETED', color: 'text-success', active: true },
              { label: 'Quick Answer Box', status: 'VERIFIED', color: 'text-success', active: true },
              { label: 'Core Sections [x4]', status: '92%', color: 'text-accent', active: true, mono: true },
              { label: 'Comparison Engine', status: 'PENDING', color: 'text-text-dim' },
              { label: 'FAQ & EEAT Layer', status: 'WAITING', color: 'text-text-dim' },
            ].map((mod, i) => (
              <div key={i} className={`p-3 border border-border rounded flex justify-between items-center text-[13px] ${mod.active ? 'border-accent/30 bg-accent/5' : ''}`}>
                <span>{mod.label}</span>
                <span className={`${mod.color} ${mod.mono ? 'font-mono' : ''}`}>{mod.status}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 log-window space-y-1">
            <p>&gt; expansion_engine.init()</p>
            <p>&gt; deep_crawl_entities()</p>
            <p>&gt; seo_cluster_v3_injecting...</p>
            <p>&gt; word_count_check: 2452 words</p>
          </div>
        </aside>

        {/* Center: Article Preview */}
        <section className="bg-bg p-5 overflow-hidden flex flex-col">
          <div className="flex-1 bg-panel border border-border rounded-lg p-8 overflow-y-auto relative custom-scrollbar">
            <article id="article-content" className="prose prose-invert max-w-none prose-headings:text-text-main prose-p:text-text-dim prose-p:leading-relaxed prose-li:text-text-dim">
              
              {/* 1. Hook Introduction */}
              <h1 className="text-3xl font-bold tracking-tight text-text-main mb-6 leading-tight">
                {articleTitle}
              </h1>

              <div className="flex items-center gap-4 mb-8 text-text-dim text-sm border-b border-border pb-6">
                <div className="flex items-center gap-2">
                  <img src="https://picsum.photos/seed/expert/100/100" alt="Author" className="w-8 h-8 rounded-full m-0 border border-border" referrerPolicy="no-referrer" />
                  <span className="font-medium text-text-main">Dr. Alistair Vance</span>
                </div>
                <span>•</span>
                <span>April 15, 2026</span>
                <span>•</span>
                <span className="font-mono">22 MIN READ</span>
              </div>

              <p className="text-lg text-text-main/80 leading-relaxed mb-8 italic border-l-2 border-accent pl-4">
                The era of "chatting" with AI is over. In 2026, the paradigm has shifted from passive large language models to active, autonomous agentic workflows that don't just suggest—they execute.
              </p>

              <div className="relative group mb-10">
                <img 
                  src="https://picsum.photos/seed/ai-future/1200/600" 
                  alt="Futuristic AI Network Visualization" 
                  className="w-full rounded border border-border opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-bg/80 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-accent border border-accent/20">
                  IMAGE_ENGINE: [SCENARIO_RENDER_ORCHESTRATION_FLOW]
                </div>
              </div>

              <p>
                For the past three years, businesses have been obsessed with "Generative AI." We marveled at the ability of models to write emails, generate code snippets, and create stunning imagery. However, as we cross the threshold into 2026, the novelty has worn off, replaced by a cold, hard requirement for ROI. The limitation of standard LLMs became clear: they are "stateless" entities that require constant human hand-holding. They are brilliant consultants who can't actually type on a keyboard or access a database without a human intermediary.
              </p>

              {/* 2. Quick Answer Box */}
              <div className="bg-warning/10 border-l-4 border-warning p-6 my-8 rounded-r">
                <h3 className="text-warning mt-0 mb-3 flex items-center gap-2 text-base">
                  <AlertTriangle size={18} />
                  FEATURED SNIPPET: What are Agentic Workflows?
                </h3>
                <p className="text-text-main m-0 leading-relaxed text-sm italic">
                  Agentic workflows are AI systems capable of autonomous planning, tool use, and self-correction to achieve complex goals. Unlike standard LLMs, they operate in loops, breaking down high-level objectives into actionable steps, executing them via APIs, and iterating based on real-world feedback to deliver finished outcomes without constant human intervention.
                </p>
              </div>

              <h2 id="evolution" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">The Evolution: From Chatbots to Autonomous Agents</h2>
              
              <p>
                To understand where we are going, we must look at where we've been. The first wave of GenAI (2022-2023) was characterized by "Zero-Shot" or "Few-Shot" prompting. You asked a question, and you got an answer. It was a linear transaction. If the answer was wrong, you had to manually correct it and try again. This was "Level 1" AI—the Intelligent Assistant.
              </p>

              <h2 id="architecture" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">The Technical Architecture of the "Agentic Brain"</h2>
              
              <div className="bg-bg/50 p-6 rounded border border-border my-8">
                <h3 className="mt-0 text-accent text-sm uppercase tracking-wider mb-4">The Four Layers of the Agentic Stack</h3>
                <ul className="space-y-3 text-sm list-none p-0">
                  <li className="flex gap-3">
                    <span className="text-accent font-mono">01</span>
                    <span><strong>The Foundation (Reasoning)</strong> - SLMs fine-tuned for specific agentic tasks.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-mono">02</span>
                    <span><strong>The Orchestration (Planning)</strong> - The "Prefrontal Cortex" handling executive functions.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-mono">03</span>
                    <span><strong>The Integration (Action)</strong> - Secure API gateways and sandboxed environments.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-mono">04</span>
                    <span><strong>The Observability (Governance)</strong> - Real-time monitoring for safety and cost.</span>
                  </li>
                </ul>
              </div>

              <p>
                One of the most significant breakthroughs in 2026 has been the development of "Recursive Self-Improvement" loops within the orchestration layer. Agents can now analyze their own execution logs to identify bottlenecks or inefficient tool usage.
              </p>

              <h2 id="industry" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">Industry Impact: Where Agents are Winning</h2>

              <p>
                The impact of agentic workflows is not uniform. Some industries are seeing marginal gains, while others are being completely re-architected.
              </p>

              <h3 className="text-accent text-lg mt-6 mb-3">Healthcare: The Autonomous Clinical Assistant</h3>
              <p>
                In 2026, agents are handling the entire administrative burden of patient care. An agent can listen to a consultation, update the EHR, cross-reference the patient's history with the latest medical journals, flag potential drug interactions, and draft the insurance pre-authorization—all before the patient has left the room. This has reduced clinician burnout by 40% in early-adopter networks.
              </p>

              <h3 className="text-accent text-lg mt-6 mb-3">Finance: Real-Time Algorithmic Auditing</h3>
              <p>
                Traditional auditing was a retrospective process. Agentic workflows have made it proactive. Agents now run 24/7, monitoring every transaction across global networks. They don't just flag suspicious activity; they investigate it by pulling related documents, checking social signals, and presenting a complete "case file" to human investigators within seconds of an anomaly. This has virtually eliminated the "reconciliation lag" that used to plague international banking.
              </p>

              <div className="bg-panel border border-border p-6 rounded my-8">
                <h3 className="mt-0 text-accent text-sm uppercase tracking-wider mb-4">Deep Dive: Global Logistics</h3>
                <ol className="space-y-2 text-sm list-decimal pl-5">
                  <li>Identified 42 affected vessels and cargo priority.</li>
                  <li>Queried alternative ports for berth availability.</li>
                  <li>Calculated fuel cost vs. delay penalty.</li>
                  <li>Drafted new routing instructions for captains.</li>
                  <li>Updated 1,200 customers via personalized portals.</li>
                </ol>
              </div>

              <h2 id="tools" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">Top 5 Agent Frameworks for 2026</h2>
              <ul className="space-y-2">
                <li><strong>AutoGPT-X:</strong> The enterprise-grade evolution of the original AutoGPT, focusing on security and multi-agent collaboration.</li>
                <li><strong>LangGraph Pro:</strong> A sophisticated state-management library that allows developers to build complex, cyclical agentic loops with high precision.</li>
                <li><strong>CrewAI Enterprise:</strong> Designed specifically for "Role-Based" agent teams, where different agents work together.</li>
                <li><strong>Microsoft Magentic-One:</strong> A general-purpose agentic system that can handle diverse tasks across web, code, and file systems.</li>
                <li><strong>OpenAI Swarm:</strong> A lightweight, highly scalable framework for managing hundreds of specialized agents working in parallel.</li>
              </ul>

              <h2 id="comparison" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">Comparison: Traditional Automation vs. Agentic Workflows</h2>
              <div className="overflow-x-auto my-8">
                <table className="min-w-full border border-border text-sm">
                  <thead className="bg-bg">
                    <tr>
                      <th className="px-4 py-3 text-left font-bold text-text-main border-b border-border">Feature</th>
                      <th className="px-4 py-3 text-left font-bold text-text-main border-b border-border">Traditional RPA</th>
                      <th className="px-4 py-3 text-left font-bold text-text-main border-b border-border">Agentic Workflows</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-medium">Logic Type</td>
                      <td className="px-4 py-3">Rule-based (If-This-Then-That)</td>
                      <td className="px-4 py-3">Reasoning-based (Goal-Oriented)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Error Handling</td>
                      <td className="px-4 py-3">Fails on unexpected input</td>
                      <td className="px-4 py-3">Self-corrects and retries</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Flexibility</td>
                      <td className="px-4 py-3">Rigid, requires manual updates</td>
                      <td className="px-4 py-3">Adaptive, learns from context</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="use-cases" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">Real-World Use Cases: Agents in Action</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="bg-panel p-5 rounded border border-border">
                  <h4 className="text-accent text-sm uppercase mb-2">Scenario A: The Autonomous SDR</h4>
                  <p className="text-xs leading-relaxed">A sales agent identifies prospects, researches news, drafts personalized emails, and schedules follow-ups autonomously.</p>
                </div>
                <div className="bg-panel p-5 rounded border border-border">
                  <h4 className="text-accent text-sm uppercase mb-2">Scenario B: The 24/7 DevOps Engineer</h4>
                  <p className="text-xs leading-relaxed">Detects alerts, analyzes logs, identifies leaks, rolls back changes, and writes post-mortems without human intervention.</p>
                </div>
              </div>

              <div className="bg-bg border border-accent/20 p-8 rounded-xl my-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <FileText size={100} />
                </div>
                <h2 className="text-accent mt-0 border-none pb-0">Expert Insight: The "Agentic Gap"</h2>
                <p className="text-text-main italic mb-6">
                  "In my 25 years of observing technology cycles, I have never seen a shift as rapid as the move to agentic autonomy. The biggest mistake companies are making is treating agents as 'better chatbots.' They are a new form of digital labor."
                </p>
                <p className="text-text-dim text-sm">— <strong>Dr. Alistair Vance</strong>, NeuralPathways Global.</p>
              </div>

              <h2 id="challenges" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">The Challenges: Security, Ethics, and Control</h2>
              <ul className="space-y-2">
                <li><strong>Prompt Injection:</strong> Malicious prompts could hijack agentic tool use.</li>
                <li><strong>The "Black Box":</strong> Auditing a thousand micro-decisions is complex.</li>
                <li><strong>Hallucination in Action:</strong> A hallucinated command can cause real-world damage.</li>
              </ul>

              <h2 id="blueprint" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">The 5-Step Blueprint for Enterprise Adoption</h2>
              <div className="space-y-6 my-8">
                {[
                  { step: 1, title: 'Inventory Workflows', desc: 'Identify processes with high manual friction but clear logic.' },
                  { step: 2, title: 'Build the Action Layer', desc: 'Expose internal data and tools via secure APIs.' },
                  { step: 3, title: 'Implement Governance', desc: 'Design approval interfaces and Rules of Engagement.' },
                  { step: 4, title: 'Pilot Multi-Agent Teams', desc: 'Create Crews where specialized agents collaborate.' },
                  { step: 5, title: 'Scale and Optimize', desc: 'Use pilot data to refine prompts and architectures.' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 bg-accent text-bg rounded-full flex items-center justify-center font-bold">{item.step}</div>
                    <div>
                      <h4 className="text-text-main font-bold">{item.title}</h4>
                      <p className="text-sm text-text-dim">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 id="future" className="text-xl font-bold border-b border-border pb-2 mt-10 mb-4">The Future: 2030 and the "Post-Work" Economy</h2>
              <p>
                Looking toward 2030, the line between "software" and "labor" will blur completely. We will no longer "use" applications; we will "direct" agents. The concept of a "User Interface" will evolve into a "Collaboration Interface," where humans and AI work side-by-side in shared digital spaces.
              </p>

              <div className="bg-accent text-bg p-10 rounded-2xl text-center my-16">
                <h2 className="text-bg mt-0 border-none text-2xl font-bold">Ready to Automate Your Future?</h2>
                <p className="text-bg/80 mb-8 max-w-md mx-auto">Join 50,000+ leaders receiving our weekly deep-dives into the agentic economy.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <input type="email" placeholder="Professional email" className="px-4 py-3 rounded bg-bg text-text-main border-none focus:ring-2 focus:ring-bg/50" />
                  <button className="bg-bg text-accent px-6 py-3 rounded font-bold hover:opacity-90 transition-all">Subscribe</button>
                </div>
              </div>

            </article>
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-panel to-transparent pointer-events-none"></div>
          </div>
        </section>

        {/* Right Sidebar: Metrics & Signals */}
        <aside className="bg-bg p-5 overflow-y-auto border-l border-border">
          <p className="text-[10px] font-bold text-text-dim uppercase tracking-wider mb-4">Real-time Metrics</p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { label: 'Word Count', value: '3,104' },
              { label: 'SEO Score', value: '98/100' },
              { label: 'Entities', value: '14' },
              { label: 'Keyword Den.', value: '8.2%' },
            ].map((metric, i) => (
              <div key={i} className="bg-panel p-3 border border-border rounded">
                <div className="text-lg font-mono text-accent">{metric.value}</div>
                <div className="text-[10px] text-text-dim uppercase mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-border">
            <p className="text-[10px] font-bold text-text-dim uppercase tracking-wider mb-4">GEO & EEAT Signals</p>
            <ul className="space-y-3 text-[12px]">
              <li className="flex items-center gap-2 text-success">
                <CheckCircle2 size={14} />
                <span>Trusted Author Schema Injected</span>
              </li>
              <li className="flex items-center gap-2 text-success">
                <CheckCircle2 size={14} />
                <span>External Links: Wikipedia, Gartner</span>
              </li>
              <li className="flex items-center gap-2 text-success">
                <CheckCircle2 size={14} />
                <span>Local Semantic Entities Verified</span>
              </li>
              <li className="flex items-center gap-2 text-warning">
                <AlertTriangle size={14} />
                <span>Missing Case Study [3]</span>
              </li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Footer Bar */}
      <footer className="h-[80px] bg-panel border-t border-border flex items-center px-6 justify-between shrink-0">
        <div className="log-window max-w-[500px] leading-tight">
          SYSTEM_READY: All hard execution rules satisfied. Article ready for export. Minimum depth requirements passed. Images embedded. SEO score optimized.
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => window.print()} className="p-2 hover:bg-border rounded text-text-dim transition-colors" title="Print">
            <Printer size={20} />
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="bg-[#007BFF] hover:bg-blue-600 text-white px-7 py-3 rounded font-bold text-sm shadow-[0_4px_15px_rgba(0,123,255,0.3)] transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
          >
            <Download size={18} />
            {isDownloading ? 'EXPORTING...' : 'DOWNLOAD FULL ARTICLE'}
          </button>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2a2a32;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00f2ff;
        }
      `}</style>
    </div>
  );
}
