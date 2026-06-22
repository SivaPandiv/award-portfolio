import { useEffect, useRef } from 'react';

const JOBS = [
  {
    role:'Software Development Intern', company:'Aveon Infotech', location:'Coimbatore',
    period:'3 Months', color:'#2563eb',
    desc:'Developed, debugged, and tested Java-based applications — improving system performance while gaining deep hands-on experience across the full Software Development Life Cycle.',
    tags:['Java','SDLC','Debugging','Performance'],
  },
  {
    role:'Java Developer Intern', company:'App Innovative Solution', location:'Coimbatore',
    period:'1 Month', color:'#0ea5e9',
    desc:'Built and integrated web applications using Spring Boot, while designing responsive UI components and resolving frontend issues with HTML, CSS, and JavaScript.',
    tags:['Spring Boot','HTML','CSS','JavaScript','UI Design'],
  },
  {
    role:'Web Development Intern', company:'Thirumoolar IT Software', location:'Chennai · Online',
    period:'1 Month', color:'#60a5fa',
    desc:'Assisted in software testing, debugging, and application enhancements — supporting the development team with quality assurance and feature delivery.',
    tags:['Web Dev','Testing','QA','Enhancement'],
  },
  {
    role:'Software Development Intern', company:'Amizlth Techno Solution', location:'Madurai',
    period:'15 Days', color:'#38bdf8',
    desc:'Contributed to software testing and debugging cycles, supporting the development team in delivering reliable application improvements.',
    tags:['Software Testing','Debugging','Support'],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.exp-row').forEach((el, i) => {
            setTimeout(() => { el.style.opacity='1'; el.style.transform='translateY(0)'; }, i * 160);
          });
        }
      });
    }, { threshold: 0.05 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} style={{ padding:'120px 0', position:'relative', zIndex:1 }}>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 80% 60% at 50% 50%,rgba(37, 99, 235,0.04),transparent)', pointerEvents:'none' }} />
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'24px', marginBottom:'72px' }}>
          <div>
            <div className="label"><span className="label-dot" />Career</div>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.2rem,5vw,3.8rem)', fontWeight:700, letterSpacing:'-0.03em', color:'#f8fafc' }}>
              Experience
            </h2>
          </div>
          <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'12px', color:'#94a3b8', letterSpacing:'1px' }}>
            4 Internships · 6+ Months
          </div>
        </div>

        <div style={{ position:'relative' }}>
          {/* Timeline line */}
          <div style={{ position:'absolute', left:'19px', top:'10px', bottom:'10px', width:'1px', background:'linear-gradient(to bottom,#2563eb 0%,#0ea5e9 60%,transparent 100%)' }} />

          <div style={{ display:'flex', flexDirection:'column', gap:'0' }}>
            {JOBS.map((job, i) => (
              <div key={i} className="exp-row" style={{
                display:'flex', gap:'40px', paddingBottom: i < JOBS.length-1 ? '48px' : '0',
                opacity:0, transform:'translateY(20px)',
                transition:'opacity .6s ease, transform .6s ease',
              }}>
                {/* Node */}
                <div style={{ position:'relative', flexShrink:0, paddingTop:'10px' }}>
                  <div style={{
                    width:'39px', height:'39px', borderRadius:'50%',
                    background:`${job.color}18`, border:`1.5px solid ${job.color}50`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    position:'relative', zIndex:1,
                    boxShadow:`0 0 0 4px #020617, 0 0 20px ${job.color}25`,
                  }}>
                    <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:job.color, boxShadow:`0 0 8px ${job.color}` }} />
                  </div>
                </div>

                {/* Card */}
                <div 
                  className="glass-panel"
                  style={{
                    flex:1, padding:'28px 32px', cursor:'default',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=`${job.color}50`; e.currentTarget.style.boxShadow=`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px ${job.color}20`; e.currentTarget.style.transform='translateX(6px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255, 255, 255, 0.06)'; e.currentTarget.style.boxShadow=''; e.currentTarget.style.transform='none'; }}
                >
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'16px', flexWrap:'wrap', marginBottom:'12px' }}>
                    <div>
                      <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'18px', fontWeight:700, color:'#f8fafc', marginBottom:'5px', letterSpacing:'-0.02em' }}>
                        {job.role}
                      </h3>
                      <div style={{ display:'flex', gap:'8px', alignItems:'center', flexWrap:'wrap' }}>
                        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'14px', fontWeight:600, color:job.color }}>{job.company}</span>
                        <span style={{ width:'3px', height:'3px', borderRadius:'50%', background:'#94a3b8', display:'inline-block' }} />
                        <span style={{ fontSize:'13px', color:'#94a3b8' }}>{job.location}</span>
                      </div>
                    </div>
                    <div style={{
                      padding:'4px 14px', background:`${job.color}12`, border:`1px solid ${job.color}25`,
                      borderRadius:'999px', fontFamily:"'Space Mono',monospace",
                      fontSize:'11px', fontWeight:700, color:job.color, whiteSpace:'nowrap',
                    }}>{job.period}</div>
                  </div>
                  <p style={{ fontSize:'14px', lineHeight:1.75, color:'#cbd5e1', marginBottom:'20px' }}>{job.desc}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
                    {job.tags.map(t => (
                      <span key={t} style={{ padding:'4px 12px', borderRadius:'999px', background:`${job.color}0e`, border:`1px solid ${job.color}22`, fontFamily:"'Space Grotesk',sans-serif", fontSize:'12px', fontWeight:500, color:job.color }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
