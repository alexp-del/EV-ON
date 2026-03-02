
import React from 'react';
import { Navigation } from './components/Navigation';
import { Section } from './components/Section';
import { Heading, SubHeading, Paragraph, Card, StatCard, Badge, GlowCard } from './components/UI';
import { motion } from 'framer-motion';
import { 
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  AlertCircle, 
  Sun, 
  Battery, 
  Zap,
  CheckCircle2,
  Phone,
  ArrowUpRight,
  Handshake,
  Users,
  Award,
  Sparkles,
  MapPin,
  TrendingUp,
  Briefcase,
  Layout,
  Navigation as NavIcon,
  Calculator
} from 'lucide-react';

const renewableMarketData = [
  { name: 'Commercial EV London', value: 8500, color: '#06b6d4' },
  { name: 'Workplace Charging', value: 6200, color: '#0891b2' },
  { name: 'Fleet Electrification', value: 5400, color: '#3b82f6' },
  { name: 'EV Installers Kent', value: 4800, color: '#67e8f9' },
  { name: 'Rapid DC Charging', value: 4100, color: '#06b6d4' },
];

const AuditIssue: React.FC<{ url: string; issue: string; severity: 'critical' | 'warning' }> = ({ url, issue, severity }) => (
  <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800 mb-3 group hover:border-brand/40 transition-colors">
    <div className="flex items-center gap-4">
      <div className={`p-2 rounded-lg ${severity === 'critical' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'}`}>
        <AlertCircle size={18} />
      </div>
      <div>
        <div className="text-xs font-mono text-slate-500">{url}</div>
        <div className="text-sm font-bold text-white">{issue}</div>
      </div>
    </div>
    <div className={`text-[10px] font-black uppercase px-2 py-1 rounded border ${severity === 'critical' ? 'border-red-500/30 text-red-500' : 'border-amber-500/30 text-amber-500'}`}>
      {severity}
    </div>
  </div>
);

function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-brand selection:text-slate-900 md:pl-20 lg:pl-64 overflow-x-hidden">
      <Navigation />
      
      {/* HERO SECTION */}
      <section id="hero" className="min-h-screen w-full flex flex-col justify-center px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/20 blur-[120px] rounded-full"></div>
           <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 blur-[100px] rounded-full"></div>
           <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="text-slate-900">
              <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
           </svg>
        </div>
        
        <div className="max-w-5xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-brand font-bold text-xs tracking-[0.3em] uppercase border border-brand/20 px-4 py-2 rounded-full bg-brand/5 backdrop-blur-sm">
                London & South East Commercial EV Specialists
              </span>
              <div className="h-px w-20 bg-gradient-to-r from-brand/50 to-transparent"></div>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-10 tracking-tight">
              POWERING THE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-accent to-blue-200 animate-gradient-x uppercase">COMMERCIAL GRID</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mb-12 leading-relaxed border-l-2 border-brand/50 pl-6">
              EV ON is the silent leader in commercial charging. We are here to make you the <span className="text-white font-bold">loudest voice in London</span>. 
              Capturing high-intent fleet and workplace leads through a dominant SEO engine.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 px-6 py-4 rounded-2xl backdrop-blur-md">
                <Zap className="text-brand" size={24} />
                <div>
                  <div className="text-white font-bold leading-none">Workplace Charging</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">£15k AOV Focus</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 px-6 py-4 rounded-2xl backdrop-blur-md">
                <Battery className="text-brand" size={24} />
                <div>
                  <div className="text-white font-bold leading-none">Fleet Electrification</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">High-Margin Lead Pillar</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-[10px] uppercase tracking-[0.5em]">Scroll to Strategy</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand to-transparent"></div>
        </motion.div>
      </section>

      {/* MARKET AUDIT */}
      <Section id="summary">
        <Badge>Digital Visibility Audit</Badge>
        <Heading>The Commercial Visibility Gap</Heading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <GlowCard className="h-full border-red-500/20">
             <div className="absolute top-0 right-0 p-8 opacity-20">
               <AlertCircle size={120} className="text-red-500" />
             </div>
             <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-3 relative z-10 uppercase tracking-tighter">
               <span className="p-2 bg-red-500/10 rounded-lg"><AlertCircle size={24} /></span> 
               Lost Revenue
             </h3>
             <div className="space-y-4 relative z-10">
                <AuditIssue url="/commercial-ev-london/" issue="Ranking Page 3 (Invisible)" severity="critical" />
                <AuditIssue url="/workplace-charging-kent/" issue="Zero Local Signal Strength" severity="critical" />
                <AuditIssue url="/fleet-charging-solutions/" issue="No High-Intent Landing Page" severity="critical" />
                <AuditIssue url="/ev-grants-commercial/" issue="Missing Content on WCS Savings" severity="warning" />
             </div>
          </GlowCard>

          <GlowCard className="h-full">
             <div className="absolute top-0 right-0 p-8 opacity-20">
               <Zap size={120} className="text-brand" />
             </div>
             <h3 className="text-2xl font-bold text-brand mb-6 flex items-center gap-3 relative z-10 uppercase tracking-tighter">
               <span className="p-2 bg-brand/10 rounded-lg"><Zap size={24} /></span>
               The EV ON Edge
             </h3>
             <p className="text-slate-300 text-lg leading-relaxed relative z-10">
               Commercial search volume for <strong>"Workplace EV Charging London"</strong> has surged by 68% YoY. 
               <br/><br/>
               By building a hyper-targeted SEO engine focused on B2B decision makers in London, Surrey, and Kent, we capture the £15k+ AOV projects that drive your 30% gross margin.
             </p>
             <div className="mt-6 flex gap-2">
                <span className="px-3 py-1 bg-slate-800 rounded text-[10px] font-bold text-slate-400">LONDON B2B</span>
                <span className="px-3 py-1 bg-slate-800 rounded text-[10px] font-bold text-slate-400">FLEET POWER</span>
                <span className="px-3 py-1 bg-slate-800 rounded text-[10px] font-bold text-slate-400">EV ON DOMINANCE</span>
             </div>
          </GlowCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard label="Avg Project Value" value="£15k" subtext="Bread & Butter Target" />
          <StatCard label="Gross Margin" value="30%" subtext="High-Efficiency Projects" delay={0.2} />
          <StatCard label="Lead Potential" value="45+" subtext="Monthly Commercial Leads" delay={0.4} />
        </div>
      </Section>

      {/* MARKET ANALYSIS */}
      <Section id="analysis">
        <Badge>Market Intelligence</Badge>
        <Heading>London Commercial Volume</Heading>
        <Paragraph>
          The B2B EV charging market in the South East is maturing rapidly. We aren't just looking for clicks; we are looking for decision makers at SMEs and large enterprises.
        </Paragraph>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <Card title="Central London Hub" icon={<Zap className="text-brand"/>}>
            Targeting "Workplace Charging London" and "Office EV Installers". High density of commercial property managers.
          </Card>
          <Card title="Surrey & Kent Fleets" icon={<Briefcase className="text-brand"/>}>
            Focusing on logistics hubs and industrial estates. Capturing large-scale fleet electrification projects.
          </Card>
          <Card title="M25 Corridor" icon={<NavIcon className="text-brand"/>}>
            Strategic targeting of businesses along the M25. High-intent search volume for regional specialists.
          </Card>
        </div>

        <div className="mt-20 h-[400px] w-full bg-slate-900/40 p-8 rounded-3xl border border-slate-800">
          <SubHeading>Monthly Commercial Search Intent (London Focus)</SubHeading>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={renewableMarketData} layout="vertical" margin={{ left: 40, right: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={11} width={150} />
              <Tooltip 
                cursor={{fill: 'rgba(6, 182, 212, 0.1)'}}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-950 border border-slate-700 p-3 rounded-xl shadow-xl">
                        <p className="text-xs text-brand font-bold uppercase">{payload[0].payload.name}</p>
                        <p className="text-xl font-black text-white">{payload[0].value.toLocaleString()} <span className="text-xs text-slate-500 font-normal">Searches/mo</span></p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {renewableMarketData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Section>

      {/* STRATEGY ROADMAP */}
      <Section id="strategy">
        <Badge>The Growth Engine</Badge>
        <Heading>The 90-Day Dominance Plan</Heading>
        
        <div className="space-y-6 max-w-4xl">
          {[
            { step: "01", title: "Technical Foundation", desc: "Complete site architecture overhaul to support commercial silos (Workplace, Fleet, Rapid DC)." },
            { step: "02", title: "Commercial Content Silos", desc: "Building high-authority guides for B2B decision makers, focusing on ROI, grants, and tax benefits." },
            { step: "03", title: "London Geo-Dominance", desc: "Deploying 15+ hyper-local landing pages for key commercial zones across London and the South East." },
            { step: "04", title: "Backlink Authority", desc: "Securing placements in industry publications and regional business journals to build domain power." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-6 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 hover:border-brand/30 transition-colors group"
            >
              <div className="text-3xl font-black text-brand/20 group-hover:text-brand/40 transition-colors">{item.step}</div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* SOLAR UPSELL */}
      <Section id="solar">
        <Badge>Strategic Upsell</Badge>
        <Heading>Commercial Solar Synergy</Heading>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Paragraph>
              Every commercial EV installation is an open door to a <span className="text-white font-bold">Solar PV discussion</span>. 
              Businesses installing 10+ chargers are prime candidates for 30kW+ solar arrays to offset their new energy demand.
            </Paragraph>
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-4 p-4 bg-brand/5 border border-brand/20 rounded-xl">
                <div className="p-2 bg-brand/20 rounded-lg text-brand"><Sun size={20} /></div>
                <div>
                  <div className="text-white font-bold">30kW+ Commercial Arrays</div>
                  <div className="text-xs text-slate-400">Targeting SME rooftops alongside EV installs</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-brand/5 border border-brand/20 rounded-xl">
                <div className="p-2 bg-brand/20 rounded-lg text-brand"><TrendingUp size={20} /></div>
                <div>
                  <div className="text-white font-bold">Energy Independence Narrative</div>
                  <div className="text-xs text-slate-400">Bundling EV + Solar for maximum client ROI</div>
                </div>
              </div>
            </div>
          </div>
          <GlowCard className="border-brand/30">
            <div className="text-center py-8">
              <div className="text-sm uppercase tracking-widest text-slate-500 mb-2">Solar Upsell Potential</div>
              <div className="text-6xl font-black text-white mb-4">£45k+</div>
              <div className="text-brand font-bold text-lg mb-6">Average Solar Add-on Value</div>
              <div className="h-px w-full bg-slate-800 mb-6"></div>
              <p className="text-slate-400 text-sm italic">
                "By integrating Solar PV into the EV charging proposal, we increase the total contract value by 300% while solving the client's energy cost problem."
              </p>
            </div>
          </GlowCard>
        </div>
      </Section>

      {/* BONUS SECTION */}
      <Section id="bonus">
        <Badge>Exclusive Bonus</Badge>
        <Heading>The Digital Face of EV ON</Heading>
        <div className="relative rounded-3xl overflow-hidden border border-brand/30 bg-slate-900/40 p-12">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Layout size={240} className="text-brand" />
          </div>
          <div className="max-w-2xl relative z-10">
            <h3 className="text-4xl font-black text-white mb-6">FREE Website Rebuild</h3>
            <Paragraph>
              Your current site is a brochure. We will build you a <span className="text-brand font-bold">Lead Generation Machine</span>. 
              Optimized for conversion, mobile-first, and designed to close £15k+ commercial contracts.
            </Paragraph>
            <ul className="space-y-3 mb-10">
              {[
                "Conversion-Optimized Landing Pages",
                "Fleet ROI Calculators",
                "B2B Lead Capture Systems",
                "Lightning Fast Performance (Core Web Vitals)"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="inline-block px-6 py-3 bg-brand text-slate-950 font-black rounded-xl uppercase tracking-widest">
              Included in Strategy
            </div>
          </div>
        </div>
      </Section>

      {/* VALUE LOGIC */}
      <Section id="value">
        <Badge>Value Logic</Badge>
        <Heading>The ROI of Dominance</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="AOV" value="£15k" subtext="Commercial Baseline" />
          <StatCard label="Margin" value="30%" subtext="Gross Profitability" delay={0.1} />
          <StatCard label="Target Leads" value="10" subtext="Monthly B2B Leads" delay={0.2} />
          <StatCard label="Est. Revenue" value="£150k" subtext="Monthly Potential" delay={0.3} />
        </div>
        <div className="mt-12 p-8 rounded-2xl bg-slate-900/40 border border-slate-800">
          <Paragraph className="mb-0">
            With a £15k AOV and 30% margin, each closed lead generates <span className="text-white font-bold">£4.5k in gross profit</span>. 
            Closing just <span className="text-brand font-bold">one project per month</span> covers the entire marketing investment and leaves a surplus. 
            Our target is 10+ leads per month.
          </Paragraph>
        </div>
      </Section>

      {/* INVESTMENT */}
      <Section id="investment">
        <Badge>Investment</Badge>
        <Heading>Strategic Partnership</Heading>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="p-10 rounded-3xl bg-slate-900 border-2 border-brand relative flex flex-col shadow-[0_0_60px_-15px_rgba(6,182,212,0.3)]">
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-slate-950 text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl">The Commercial Strategy</div>
               <div className="text-center mb-10">
                 <div className="text-brand font-bold text-xs mb-2 uppercase tracking-widest">EV ON Growth Engine</div>
                 <div className="text-6xl font-black text-white">£3,000<span className="text-lg font-normal text-slate-500">/mo</span></div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                 <ul className="space-y-4 text-sm text-slate-300">
                   <li className="flex gap-2 items-start font-bold"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> London Commercial Dominance</li>
                   <li className="flex gap-2 items-start font-bold"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Workplace Charging Funnels</li>
                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Fleet Electrification SEO</li>
                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Rapid DC Local Optimization</li>
                 </ul>
                 <ul className="space-y-4 text-sm text-slate-300">
                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Technical SEO Maintenance</li>
                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> B2B Authority Backlinks</li>
                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Monthly Performance Strategy Call</li>
                   <li className="flex gap-2 items-start font-bold text-brand"><CheckCircle2 size={16} className="text-brand mt-1 shrink-0"/> Free Website Rebuild Included</li>
                 </ul>
               </div>

               <div className="p-6 rounded-2xl bg-brand/5 border border-brand/20 text-center">
                 <p className="text-brand text-xs font-black uppercase tracking-widest">Market Domination Goal</p>
                 <p className="text-slate-400 text-[10px] mt-1 uppercase">Top 3 Rankings for all London Commercial EV Terms within 6-12 months</p>
               </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <Card title="The Commitment" icon={<Handshake className="text-brand"/>}>
              We work on a rolling monthly basis. No long-term lock-ins. We earn our place every month.
            </Card>
            <Card title="Exclusivity" icon={<Award className="text-brand"/>}>
              We only work with one commercial EV specialist in the London region to ensure zero conflict of interest.
            </Card>
          </div>
        </div>
      </Section>

      {/* NEXT STEPS */}
      <Section id="next-steps" className="bg-brand/5 border-t border-brand/20">
        <div className="text-center max-w-3xl mx-auto">
          <Badge>Get Started</Badge>
          <Heading>Ready to Get Started?</Heading>
          <Paragraph>
            The commercial EV market is moving fast. Every day of invisibility is a £15k project lost to a competitor. Let's secure your dominance.
          </Paragraph>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">
            <button className="px-10 py-5 bg-brand text-slate-950 font-black rounded-2xl uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-3">
              <Phone size={20} />
              Book Strategy Call
            </button>
            <button className="px-10 py-5 bg-slate-900 text-white font-black rounded-2xl uppercase tracking-widest border border-slate-800 hover:bg-slate-800 transition-colors flex items-center justify-center gap-3">
              <ArrowUpRight size={20} />
              Download Proposal
            </button>
          </div>
          
          <div className="mt-16 flex items-center justify-center gap-8 opacity-50 grayscale">
             <div className="text-xl font-black text-white">EV ON</div>
             <div className="h-4 w-px bg-slate-700"></div>
             <div className="text-sm font-bold tracking-widest uppercase">Commercial Specialists</div>
          </div>
        </div>
      </Section>

      <footer className="py-10 text-center text-slate-600 text-xs uppercase tracking-[0.5em] border-t border-slate-900">
        &copy; {new Date().getFullYear()} EV ON Growth Strategy &bull; Confidential
      </footer>
    </div>
  );
}

export default App;
