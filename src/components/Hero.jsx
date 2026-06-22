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

// True 3D Humanoid Mouse Tracking Avatar (Professional & Big)
function HumanAvatar() {
  const headRef = useRef();
  const bustRef = useRef();
  const [target] = useState(() => new THREE.Vector3(0, 0, 5));

  useFrame(({ mouse, clock }) => {
    // Gentle floating animation for the entire bust
    if (bustRef.current) {
      bustRef.current.position.y = Math.sin(clock.getElapsedTime() * 1.5) * 0.05 - 0.5;
    }

    // Smoothly interpolate the look target towards the mouse coordinates
    target.lerp(new THREE.Vector3(mouse.x * 6, mouse.y * 6, 6), 0.1);
    if (headRef.current) {
      headRef.current.lookAt(target);
    }
  });

  return (
    <group ref={bustRef} scale={1.8}>
      {/* Shoulders / Torso */}
      <mesh position={[0, -1.2, 0]}>
        <capsuleGeometry args={[1.0, 0.8, 4, 32]} />
        <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.9} />
      </mesh>
      
      {/* Neck */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.6, 32]} />
        <meshStandardMaterial color="#2563eb" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Head Group (Tracks Mouse) */}
      <group ref={headRef} position={[0, 0.3, 0]}>
        {/* Head Base */}
        <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
          <capsuleGeometry args={[0.55, 0.4, 8, 64]} />
          <meshStandardMaterial color="#020617" roughness={0.15} metalness={0.85} />
        </mesh>
        
        {/* Sleek Visor */}
        <mesh position={[0, 0.2, 0.5]} rotation={[-0.05, 0, 0]}>
          <boxGeometry args={[0.95, 0.35, 0.4]} />
          <meshStandardMaterial color="#000000" roughness={0.05} metalness={1} />
        </mesh>

        {/* Emerald Eye (Horizontal Slit) */}
        <mesh position={[-0.22, 0.2, 0.71]} rotation={[0, 0, Math.PI/2]}>
          <capsuleGeometry args={[0.03, 0.15, 4, 16]} />
          <meshBasicMaterial color="#2563eb" />
          <pointLight color="#2563eb" intensity={0.6} distance={2} />
        </mesh>

        {/* Gold Eye (Horizontal Slit) */}
        <mesh position={[0.22, 0.2, 0.71]} rotation={[0, 0, Math.PI/2]}>
          <capsuleGeometry args={[0.03, 0.15, 4, 16]} />
          <meshBasicMaterial color="#38bdf8" />
          <pointLight color="#38bdf8" intensity={0.6} distance={2} />
        </mesh>
      </group>
    </group>
  );
}

export default function Hero() {
  const role = useTypewriter(ROLES);
  const cardRef = useRef(null);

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
          <div className="hero-visual" style={{ position:'relative', display:'flex', justifyContent:'center', height:'500px' }}>
            
            {/* The 3D Canvas (Big and Separate) */}
            <div style={{ position: 'absolute', inset: -60, zIndex: 2, cursor: 'pointer' }}>
              <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 10, 5]} intensity={2.5} color="#2563eb" />
                <directionalLight position={[-10, -5, 5]} intensity={1.5} color="#0ea5e9" />
                <directionalLight position={[0, -10, -5]} intensity={1.5} color="#020617" />
                <HumanAvatar />
              </Canvas>
            </div>

            {/* Floating Identity Badge */}
            <div style={{
              position:'absolute', bottom:'10%', left:'-15%', zIndex:3,
              background:'rgba(6,15,10,0.85)', border:'1px solid rgba(37, 99, 235,0.3)',
              borderRadius:'20px', padding:'22px 28px', backdropFilter:'blur(16px)',
              boxShadow:'0 20px 40px rgba(0,0,0,0.5)',
              animation:'float 5s ease-in-out infinite',
            }}>
              <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'20px', color:'#f8fafc', marginBottom:'6px', letterSpacing:'-0.02em' }}>
                Nanthidha Saravanan
              </h3>
              <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#2563eb', boxShadow:'0 0 8px #2563eb' }} />
                <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', color:'#2563eb', letterSpacing:'2px', textTransform:'uppercase' }}>
                  Software Engineer
                </p>
              </div>
            </div>

            {/* Floating Stats Panel */}
            <div style={{
              position:'absolute', top:'15%', right:'-10%', zIndex:1,
              background:'rgba(6,15,10,0.85)', border:'1px solid rgba(14, 165, 233,0.3)',
              borderRadius:'16px', padding:'18px', backdropFilter:'blur(16px)',
              display: 'flex', flexDirection: 'column', gap: '12px',
              animation:'float 6s ease-in-out infinite 1s',
              boxShadow:'0 20px 40px rgba(0,0,0,0.4)',
            }}>
              {[{ icon:'🎓', text:'8.07 CGPA — B.E. CSE' },{ icon:'🏆', text:'Dr. Kalam Award 2024' },{ icon:'⚡', text:'4 Internships' }].map(item => (
                <div key={item.text} style={{ fontSize:'13px', color:'#64748b', display:'flex', alignItems:'center', gap:'10px', fontWeight:500 }}>
                  <span style={{fontSize:'16px', filter:'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'}}>{item.icon}</span> {item.text}
                </div>
              ))}
            </div>

            {/* Background glowing aura */}
            <div style={{ position:'absolute', top:'45%', left:'50%', transform:'translate(-50%,-50%)', width:'350px', height:'350px', background:'radial-gradient(circle, rgba(37, 99, 235,0.15), transparent 70%)', filter:'blur(40px)', zIndex: 0, pointerEvents:'none' }} />
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px', marginTop:'80px', opacity:0.4 }}>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'3px', textTransform:'uppercase', color:'#94a3b8' }}>scroll</span>
          <div style={{ width:'1px', height:'48px', background:'linear-gradient(to bottom,#2563eb,transparent)' }} />
        </div>
      </div>
    </section>
  );
}
