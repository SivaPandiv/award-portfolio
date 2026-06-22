import { useEffect, useRef } from 'react';

const EDU = [
  { degree:'B.E. Computer Science & Engineering', school:'Nadar Saraswathi College of Engineering & Technology', score:'8.07 CGPA', color:'#38bdf8', icon:'🎓' },
  { degree:'HSC — Higher Secondary', school:'T.M.H.N.U. Matriculation & Higher Secondary School, Muthudevanpatti', color:'#818cf8', icon:'📚' },
  { degree:'SSLC — Secondary', school:'T.M.H.N.U. Matriculation & Higher Secondary School, Muthudevanpatti', color:'#67e8f9', icon:'🏫' },
];
const CERTS = [
  { name:'Python, C & C++ Certifications', org:'Infosys Springboard', color:'#38bdf8', icon:'🐍' },
  { name:'Programming in Java',            org:'NPTEL',              color:'#818cf8', icon:'☕' },
  { name:'Introduction to Computer Networks', org:'Simplilearn',     color:'#67e8f9', icon:'🌐' },
  { name:'Presentation Skills',            org:'TCS iON',            color:'#a5b4fc', icon:'🎯' },
];
const AWARDS = [
  { text:'Dr. Kalam Young Achiever Award', year:'2024', icon:'🌟', color:'#38bdf8' },
  { text:'3rd Place — Naan Mudhalvan Hackathon', year:'2025', icon:'🥉', color:'#cbd5e1' },
  { text:'National Conference Participant', year:'', icon:'🎤', color:'#67e8f9' },
];

export default function Education() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll('.edu-reveal').forEach((el, i) => setTimeout(() => { el.style.opacity='1'; el.style.transform='translateY(0)'; }, i * 100));
      });
    }, { threshold: 0.05 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const card = { opacity:0, transform:'translateY(16px)' };

  return (
    <section id="education" ref={sectionRef} style={{ padding:'120px 0', position:'relative', zIndex:1, background:'rgba(8,12,24,0.4)' }}>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 70% 50% at 30% 50%,rgba(56,189,248,0.06),transparent)', pointerEvents:'none' }} />
      <div className="container">
        <div style={{ marginBottom:'72px' }}>
          <div className="label"><span className="label-dot" />Background</div>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.2rem,5vw,3.8rem)', fontWeight:700, letterSpacing:'-0.03em', color:'#e2e8f0' }}>
            Education &amp; <span style={{ background:'linear-gradient(135deg,#38bdf8,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Credentials</span>
          </h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px' }} className="edu-2col">
          {/* Left */}
          <div>
            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#38bdf8', marginBottom:'20px' }}>Academic</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
              {EDU.map((e, i) => (
                <div key={i} className="edu-reveal glass-panel" style={{ ...card, padding:'22px 24px', display:'flex', gap:'16px', alignItems:'flex-start', cursor: 'default' }}
                  onMouseEnter={el => { el.currentTarget.style.borderColor=`${e.color}50`; el.currentTarget.style.transform='translateY(-4px)'; el.currentTarget.style.boxShadow=`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px ${e.color}20`; }}
                  onMouseLeave={el => { el.currentTarget.style.borderColor='rgba(255, 255, 255, 0.06)'; el.currentTarget.style.transform='translateY(0)'; el.currentTarget.style.boxShadow=''; }}
                >
                  <div style={{ width:'44px', height:'44px', borderRadius:'12px', flexShrink:0, background:`${e.color}15`, border:`1px solid ${e.color}30`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px' }}>{e.icon}</div>
                  <div>
                    <h4 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'14px', fontWeight:700, color:'#e2e8f0', marginBottom:'4px' }}>{e.degree}</h4>
                    <p style={{ fontSize:'12.5px', color:'#64748b', lineHeight:1.5, marginBottom: e.score ? '8px' : 0 }}>{e.school}</p>
                    {e.score && <span style={{ display:'inline-block', padding:'2px 10px', background:`${e.color}12`, border:`1px solid ${e.color}28`, borderRadius:'999px', fontFamily:"'Space Mono',monospace", fontSize:'11px', fontWeight:700, color:e.color }}>★ {e.score}</span>}
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#38bdf8', margin:'36px 0 16px' }}>Achievements</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              {AWARDS.map((a, i) => (
                <div key={i} className="edu-reveal glass-panel" style={{ ...card, padding:'14px 18px', display:'flex', alignItems:'center', gap:'14px' }}>
                  <span style={{ width:'36px', height:'36px', borderRadius:'10px', flexShrink:0, background:`${a.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px' }}>{a.icon}</span>
                  <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'13px', fontWeight:600, color:'#e2e8f0', flex:1 }}>{a.text}</span>
                  {a.year && <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', color:a.color, fontWeight:700 }}>{a.year}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#38bdf8', marginBottom:'20px' }}>Certifications</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
              {CERTS.map((c, i) => (
                <div key={i} className="edu-reveal glass-panel" style={{ ...card, padding:'20px 22px', display:'flex', gap:'16px', alignItems:'center', cursor: 'default' }}
                  onMouseEnter={el => { el.currentTarget.style.borderColor=`${c.color}50`; el.currentTarget.style.transform='translateY(-4px)'; el.currentTarget.style.boxShadow=`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px ${c.color}20`; }}
                  onMouseLeave={el => { el.currentTarget.style.borderColor='rgba(255, 255, 255, 0.06)'; el.currentTarget.style.transform='translateY(0)'; el.currentTarget.style.boxShadow=''; }}
                >
                  <div style={{ width:'44px', height:'44px', borderRadius:'12px', flexShrink:0, background:`${c.color}15`, border:`1px solid ${c.color}28`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px' }}>{c.icon}</div>
                  <div>
                    <h4 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'14px', fontWeight:600, color:'#e2e8f0', marginBottom:'3px' }}>{c.name}</h4>
                    <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', color:c.color, letterSpacing:'0.5px' }}>{c.org}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick facts */}
            <div className="edu-reveal glass-panel" style={{ ...card, marginTop:'24px', padding:'28px', background:'linear-gradient(135deg,rgba(56,189,248,0.07),rgba(129,140,248,0.04))' }}>
              <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#38bdf8', marginBottom:'16px' }}>Quick Facts</p>
              {[['🏛️','B.E. Computer Science'],['📊','8.07 CGPA'],['📜','4 Certifications'],['🏆','2 Major Awards'],['💡','4 Internships']].map(([icon, text]) => (
                <div key={text} style={{ display:'flex', gap:'10px', marginBottom:'10px', fontSize:'13.5px', color:'#cbd5e1' }}>
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.edu-2col{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
