import { useEffect, useRef } from 'react';

const TECHS = ['Java','Python','C++','JavaScript','HTML5','CSS3','Spring Boot','REST APIs','MySQL','Git','GitHub','VS Code','Eclipse','Linux','Windows'];

const CATS = [
  { label:'Languages',    color:'#2563eb', items:[{name:'Java',pct:85},{name:'Python',pct:78},{name:'C++',pct:70},{name:'C',pct:65}] },
  { label:'Web Tech',     color:'#0ea5e9', items:[{name:'HTML5',pct:90},{name:'CSS3',pct:87},{name:'JavaScript',pct:80},{name:'Spring Boot',pct:72}] },
  { label:'Database',     color:'#60a5fa', items:[{name:'MySQL',pct:80}] },
  { label:'Version Ctrl', color:'#38bdf8', items:[{name:'Git',pct:78},{name:'GitHub',pct:78}] },
  { label:'IDE & Tools',  color:'#6ee7b7', items:[{name:'VS Code',pct:92},{name:'Eclipse',pct:75},{name:'NetBeans',pct:68}] },
  { label:'OS',           color:'#a7f3d0', items:[{name:'Windows',pct:90},{name:'Linux',pct:72}] },
];

function SkillBar({ name, pct, color, delay }) {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const bar = ref.current?.querySelector('.bar-fill');
        if (bar) setTimeout(() => bar.style.transform = `scaleX(${pct / 100})`, delay);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct, delay]);

  return (
    <div ref={ref} style={{ marginBottom: '14px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'13px', fontWeight:500, color:'#f8fafc' }}>{name}</span>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', color:'#94a3b8' }}>{pct}%</span>
      </div>
      <div style={{ height:'3px', background:'rgba(37, 99, 235,0.1)', borderRadius:'2px', overflow:'hidden' }}>
        <div className="bar-fill" style={{
          height:'100%', borderRadius:'2px',
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          transform:'scaleX(0)', transformOrigin:'left',
          transition:'transform 1.1s cubic-bezier(0.16,1,0.3,1)',
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const marqueeItems = [...TECHS, ...TECHS];
  return (
    <section id="skills" style={{ padding:'120px 0', position:'relative', zIndex:1 }}>
      <div className="container">
        <div style={{ marginBottom:'72px' }}>
          <div className="label"><span className="label-dot" />Technical Skills</div>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.2rem,5vw,3.8rem)', fontWeight:700, letterSpacing:'-0.03em', color:'#f8fafc' }}>
            Skills &amp; <span style={{ background:'linear-gradient(135deg,#2563eb,#0ea5e9)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Expertise</span>
          </h2>
        </div>

        {/* Marquee */}
        <div style={{ marginBottom:'80px', overflow:'hidden', maskImage:'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)', WebkitMaskImage:'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)' }}>
          <div style={{ display:'flex', animation:'marquee 26s linear infinite', width:'max-content' }}>
            {marqueeItems.map((t, i) => (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap:'8px',
                padding:'8px 20px', margin:'0 6px',
                background:'rgba(37, 99, 235,0.04)', border:'1px solid rgba(37, 99, 235,0.1)',
                borderRadius:'999px', whiteSpace:'nowrap',
                fontFamily:"'Space Grotesk',sans-serif", fontSize:'13px', fontWeight:500, color:'#cbd5e1',
              }}>
                <span style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#2563eb', display:'block', flexShrink:0 }} />
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Skill grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'24px' }}>
          {CATS.map(cat => (
            <div key={cat.label} 
              className="glass-panel"
              style={{
                padding:'28px 30px', cursor: 'default'
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=`${cat.color}50`; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow=`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px ${cat.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255, 255, 255, 0.06)'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=''; }}
            >
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'24px' }}>
                <div style={{ width:'3px', height:'20px', borderRadius:'2px', background:cat.color, flexShrink:0 }} />
                <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:cat.color }}>
                  {cat.label}
                </span>
              </div>
              {cat.items.map((item, i) => (
                <SkillBar key={item.name} name={item.name} pct={item.pct} color={cat.color} delay={i * 120} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
