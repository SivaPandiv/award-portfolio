import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ROLES = ['Software Engineer','Java Developer','Frontend Developer','Web Developer'];

function useTypewriter(words) {
  const [display, setDisplay] = useState('');
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[wi % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setDisplay(word.slice(0, ci + 1));
        if (ci + 1 === word.length) setTimeout(() => setDel(true), 1800);
        else setCi(c => c + 1);
      } else {
        setDisplay(word.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setWi(w => w + 1); setCi(0); }
        else setCi(c => c - 1);
      }
    }, del ? 38 : 78);
    return () => clearTimeout(t);
  }, [ci, del, wi, words]);
  return display;
}

function Counter({ end, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        let start = 0;
        const step = end / 40;
        const t = setInterval(() => { start = Math.min(start + step, end); setVal(Math.floor(start)); if (start >= end) clearInterval(t); }, 32);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{val}{suffix}</span>;
}

import { MocapAvatar, useFaceTracker } from './MocapAvatar';

export default function Hero() {
  const role = useTypewriter(ROLES);
  const cardRef = useRef(null);
  const [webcamActive, setWebcamActive] = useState(false);

  // Initialize face tracking logic
  const { videoRef, trackingDataRef, loading, error } = useFaceTracker(webcamActive);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // max 10 deg
      const y = (e.clientY / innerHeight - 0.5) * -20;
      cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    };
    const handleMouseLeave = () => {
      if (!cardRef.current) return;
      cardRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '100px' }}>
      <div className="mesh mesh-1" />
      <div className="mesh mesh-2" />
      <div className="mesh mesh-3" />

      {/* Subtle grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(37, 99, 235,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(37, 99, 235,0.04) 1px,transparent 1px)',
        backgroundSize: '72px 72px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '60px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '64px', alignItems: 'center' }} className="hero-grid-inner">

          {/* LEFT */}
          <div>
            {/* Status badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '7px 18px', marginBottom: '32px',
              background: 'rgba(37, 99, 235,0.08)', border: '1px solid rgba(37, 99, 235,0.22)', borderRadius: '999px',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#2563eb', display: 'block', animation: 'pulse-ring 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#6ee7b7' }}>
                Open to Opportunities
              </span>
            </div>

            {/* Name */}
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.04em', marginBottom: '20px' }}>
              <span style={{ display: 'block', fontSize: 'clamp(3rem,7vw,5.4rem)', color: 'transparent', WebkitTextStroke: '1.5px #2563eb' }}>
                Nanthidha
              </span>
              <span style={{ display: 'block', fontSize: 'clamp(3rem,7vw,5.4rem)', background: 'linear-gradient(135deg, #f8fafc 30%, #2563eb)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}>
                Saravanan
              </span>
            </h1>

            {/* Typewriter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '28px', minHeight: '36px' }}>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: '13px', color: 'rgba(148,163,184,0.5)', letterSpacing: '1px' }}>~/</span>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 'clamp(1rem,2.5vw,1.25rem)', color: '#60a5fa' }}>{role}</span>
              <span style={{ width: '2px', height: '22px', background: '#2563eb', borderRadius: '1px', animation: 'cursor-blink 1.1s step-end infinite' }} />
            </div>

            {/* Bio */}
            <p style={{ fontSize: '15.5px', lineHeight: 1.85, color: '#cbd5e1', maxWidth: '540px', marginBottom: '40px' }}>
              Entry-level Software &amp; Web Developer with a strong foundation in Computer Science.
              Skilled in <strong style={{ color: '#a7f3d0', fontWeight: 600 }}>Java, Python, HTML, CSS &amp; JavaScript</strong> —
              building responsive applications and eager to contribute to dynamic teams.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '56px' }}>
              <a href="#projects" id="hero-work-btn" className="btn btn-primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                View Work
              </a>
              <a href="mailto:nnanthidhasaravanan@gmail.com" id="hero-contact-btn" className="btn btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
                Get In Touch
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
              {[{ end:4,suffix:'+',label:'Internships' },{ end:3,suffix:'+',label:'Projects' },{ end:4,suffix:'+',label:'Certifications' },{ end:2,suffix:'',label:'Awards' }].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'2rem', fontWeight:700, letterSpacing:'-0.04em', background:'linear-gradient(135deg,#2563eb,#0ea5e9)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', lineHeight:1 }}>
                    <Counter end={s.end} suffix={s.suffix} />
                  </div>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', color:'#94a3b8', letterSpacing:'2px', textTransform:'uppercase', marginTop:'4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT – Big Separate 3D Visual */}
          <div className="hero-visual" style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center', height:'550px' }}>
            
            {/* The 3D Canvas (Big and Separate) */}
            <div style={{ width: '100%', height: '420px', position: 'relative', zIndex: 2 }}>
              <Canvas camera={{ position: [0, 0, 4.8], fov: 45 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 5]} intensity={2.5} color="#38bdf8" />
                <directionalLight position={[-10, -5, 5]} intensity={1.5} color="#2563eb" />
                <directionalLight position={[0, -10, -5]} intensity={0.5} color="#090d16" />
                <MocapAvatar trackingDataRef={trackingDataRef} />
              </Canvas>
            </div>

            {/* Interactive Motion Capture Control Panel */}
            <div style={{
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '90%',
              padding: '12px 16px',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(148, 163, 184, 0.12)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
              marginTop: '10px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', fontFamily: "'Space Mono',monospace" }}>
                  {webcamActive ? '🟢 WEBCAM MOCAP MODE' : '🖱️ MOUSE TRACKING MODE'}
                </span>
                
                <button 
                  onClick={() => setWebcamActive(!webcamActive)}
                  style={{
                    cursor: 'pointer',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk',sans-serif",
                    background: webcamActive ? '#ef4444' : '#2563eb',
                    color: '#ffffff',
                    border: 'none',
                    transition: 'all 0.2s ease',
                    boxShadow: webcamActive ? '0 0 10px rgba(239, 68, 68, 0.4)' : '0 4px 12px rgba(37, 99, 237, 0.3)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
                >
                  {webcamActive ? 'Turn Off Webcam' : 'Try Webcam MoCap'}
                </button>
              </div>

              {loading && (
                <div style={{ fontSize: '11px', color: '#38bdf8', marginTop: '8px', width: '100%', textAlign: 'left', fontFamily: "'Space Mono',monospace" }}>
                  ⏳ Initializing Face Landmarker models...
                </div>
              )}
              {error && (
                <div style={{ fontSize: '11px', color: '#f87171', marginTop: '8px', width: '100%', textAlign: 'left', fontFamily: "'Space Mono',monospace" }}>
                  ⚠️ {error}
                </div>
              )}
            </div>

            {/* Webcam Stream Picture-in-Picture PIP */}
            {webcamActive && !loading && !error && (
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                zIndex: 20,
                width: '90px',
                height: '68px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '2px solid #2563eb',
                boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                background: '#000000',
              }}>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scaleX(-1)', // Mirror feed
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: '4px',
                  left: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(0,0,0,0.6)',
                  padding: '2px 4px',
                  borderRadius: '3px',
                }}>
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#ef4444', animation: 'pulse-ring 1s ease-in-out infinite' }} />
                  <span style={{ fontSize: '7px', color: '#ffffff', fontWeight: 700, fontFamily: "'Space Mono',monospace" }}>LIVE</span>
                </div>
              </div>
            )}

            {/* Background glowing aura */}
            <div style={{ position:'absolute', top:'40%', left:'50%', transform:'translate(-50%,-50%)', width:'350px', height:'350px', background:'radial-gradient(circle, rgba(37, 99, 235,0.12), transparent 70%)', filter:'blur(40px)', zIndex: 0, pointerEvents:'none' }} />
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px', marginTop:'60px', opacity:0.4 }}>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#94a3b8' }}>scroll</span>
          <div style={{ width:'1px', height:'48px', background:'linear-gradient(to bottom,#2563eb,transparent)' }} />
        </div>
      </div>
    </section>
  );
}
