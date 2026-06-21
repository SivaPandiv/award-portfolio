import { useEffect, useRef, useState } from 'react';
import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import Skills     from './components/Skills';
import Experience from './components/Experience';
import Projects   from './components/Projects';
import Education  from './components/Education';
import Contact    from './components/Contact';
import Footer     from './components/Footer';

/* ── Custom Cursor ── */
function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  const pos  = useRef({ x: 0, y: 0 });
  const ring_pos = useRef({ x: 0, y: 0 });
  const raf  = useRef(null);

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', move);

    const animate = () => {
      if (dot.current) { dot.current.style.left = pos.current.x + 'px'; dot.current.style.top = pos.current.y + 'px'; }
      ring_pos.current.x += (pos.current.x - ring_pos.current.x) * 0.12;
      ring_pos.current.y += (pos.current.y - ring_pos.current.y) * 0.12;
      if (ring.current) { ring.current.style.left = ring_pos.current.x + 'px'; ring.current.style.top = ring_pos.current.y + 'px'; }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    const grow  = () => { if(dot.current){dot.current.style.width='14px';dot.current.style.height='14px';dot.current.style.background='#f59e0b';} if(ring.current){ring.current.style.width='50px';ring.current.style.height='50px';ring.current.style.borderColor='rgba(245,158,11,0.3)';} };
    const shrink = () => { if(dot.current){dot.current.style.width='8px';dot.current.style.height='8px';dot.current.style.background='#10b981';} if(ring.current){ring.current.style.width='36px';ring.current.style.height='36px';ring.current.style.borderColor='rgba(16,185,129,0.5)';} };
    document.querySelectorAll('a,button,[role=button]').forEach(el => { el.addEventListener('mouseenter', grow); el.addEventListener('mouseleave', shrink); });

    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf.current); };
  }, []);

  return (
    <>
      <div ref={dot} style={{ position:'fixed', width:'8px', height:'8px', background:'#10b981', borderRadius:'50%', pointerEvents:'none', zIndex:9999, transform:'translate(-50%,-50%)', transition:'width .2s,height .2s,background .2s' }} />
      <div ref={ring} style={{ position:'fixed', width:'36px', height:'36px', border:'1.5px solid rgba(16,185,129,0.5)', borderRadius:'50%', pointerEvents:'none', zIndex:9998, transform:'translate(-50%,-50%)', transition:'width .3s,height .3s,border-color .2s' }} />
    </>
  );
}

/* ── About Section ── */
function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.about-reveal').forEach((el, i) => {
            setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 120);
          });
        }
      });
    }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const TRAITS = [
    { icon: '⚡', title: 'Fast Learner', desc: 'Rapidly adapts to new languages, frameworks, and tools.', color: '#10b981' },
    { icon: '🔍', title: 'Problem Solver', desc: 'Breaks down complex challenges into elegant solutions.', color: '#f59e0b' },
    { icon: '🤝', title: 'Collaborative', desc: 'Thrives in team environments with clear communication.', color: '#34d399' },
    { icon: '✦', title: 'Detail-Oriented', desc: 'Writes clean, maintainable code with precision.', color: '#fcd34d' },
  ];

  const revealBase = { opacity: 0, transform: 'translateY(16px)', transition: 'opacity .6s ease, transform .6s ease' };

  return (
    <section id="about" ref={sectionRef} style={{ padding: '120px 0', position: 'relative', zIndex: 1 }}>
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse 60% 50% at 70% 50%,rgba(16,185,129,0.05),transparent)',pointerEvents:'none' }} />
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center' }} className="about-2col">

          {/* Left */}
          <div>
            <div className="about-reveal label" style={revealBase}><span className="label-dot" />About Me</div>
            <h2 className="about-reveal" style={{ ...revealBase, fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.2rem,5vw,3.6rem)', fontWeight:700, letterSpacing:'-0.03em', color:'#ecfdf5', marginBottom:'24px', lineHeight:1.05 }}>
              Building things<br/>
              <span style={{ background:'linear-gradient(135deg,#10b981,#f59e0b)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>that matter.</span>
            </h2>
            <p className="about-reveal" style={{ ...revealBase, fontSize:'15.5px', lineHeight:1.85, color:'#94a3b8', marginBottom:'20px' }}>
              Entry-level Software and Web Developer with a strong foundation in Computer Science and hands-on internship experience.
              Skilled in <strong style={{ color:'#a7f3d0', fontWeight:600 }}>Java, Python, HTML, CSS & JavaScript</strong> — building responsive applications with a keen eye for quality.
            </p>
            <p className="about-reveal" style={{ ...revealBase, fontSize:'15.5px', lineHeight:1.85, color:'#94a3b8', marginBottom:'40px' }}>
              Quick learner who thrives in dynamic environments and is eager to contribute to innovative, real-world projects that create impact.
            </p>
            <a href="#contact" id="about-cta" className="about-reveal btn btn-primary" style={{ ...revealBase }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
              Let's Work Together
            </a>
          </div>

          {/* Right — trait grid */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
            {TRAITS.map((t, i) => (
              <div key={t.title} className="about-reveal" style={{
                ...revealBase,
                padding:'24px 22px',
                background:'rgba(255,255,255,0.025)',
                border:'1px solid rgba(255,255,255,0.07)',
                borderRadius:'18px', transition:'all .3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=`${t.color}35`; e.currentTarget.style.background=`${t.color}06`; e.currentTarget.style.transform='scale(1.02)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.background='rgba(255,255,255,0.025)'; e.currentTarget.style.transform='scale(1)'; }}
              >
                <div style={{ fontSize:'28px', marginBottom:'14px' }}>{t.icon}</div>
                <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'14px', fontWeight:700, color:'#e2e8f0', marginBottom:'6px' }}>{t.title}</h3>
                <p style={{ fontSize:'12.5px', color:'#4a5568', lineHeight:1.6 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-2col{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}

/* ── Section Divider ── */
function Divider() {
  return (
    <div className="container">
      <div style={{ height:'1px', background:'rgba(255,255,255,0.05)' }} />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ minHeight:'100vh', background:'#060f0a' }}>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <Education />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}