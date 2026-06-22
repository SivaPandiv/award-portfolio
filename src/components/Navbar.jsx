import { useState, useEffect } from 'react';

const NAV = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = NAV.map(n => n.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top < 160) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'center',
        padding: scrolled ? '12px 24px' : '20px 24px',
        transition: 'padding .4s ease',
      }}>
        <div className={scrolled ? "glass-nav" : ""} style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '6px 6px 6px 22px',
          background: scrolled ? 'rgba(2, 6, 23, 0.85)' : 'rgba(2, 6, 23, 0.4)',
          border: `1px solid ${scrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.04)'}`,
          borderRadius: '999px',
          backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)',
          boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)' : 'none',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          {/* Logo */}
          <a href="#hero" style={{ textDecoration: 'none', marginRight: '8px' }}>
            <span style={{
              fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '17px', letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg,#2563eb,#0ea5e9)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>NS</span>
          </a>

          <nav style={{ display: 'flex', gap: '2px' }} className="desk-nav">
            {NAV.map(n => {
              const isActive = active === n.href.slice(1);
              return (
                <a key={n.label} href={n.href} style={{
                  fontFamily: "'Space Grotesk',sans-serif", fontSize: '13.5px', fontWeight: 500,
                  color: isActive ? '#f8fafc' : 'rgba(148,163,184,0.9)',
                  textDecoration: 'none', padding: '6px 14px', borderRadius: '999px',
                  background: isActive ? 'rgba(37, 99, 235,0.18)' : 'transparent',
                  transition: 'all .2s',
                }}
                  onMouseEnter={e => !isActive && (e.target.style.color = '#f8fafc')}
                  onMouseLeave={e => !isActive && (e.target.style.color = 'rgba(148,163,184,0.9)')}
                >{n.label}</a>
              );
            })}
          </nav>

          <a href="mailto:nnanthidhasaravanan@gmail.com" id="nav-hire-btn" style={{
            fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: '13px',
            padding: '8px 18px', background: '#2563eb', color: '#fff',
            borderRadius: '999px', textDecoration: 'none', marginLeft: '4px',
            transition: 'all .2s',
          }}
            onMouseEnter={e => { e.target.style.background = '#1d4ed8'; e.target.style.boxShadow = '0 0 20px rgba(37, 99, 235,0.4)'; }}
            onMouseLeave={e => { e.target.style.background = '#2563eb'; e.target.style.boxShadow = 'none'; }}
          >Hire Me</a>

          <button onClick={() => setOpen(o => !o)} className="ham-btn"
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', marginLeft: '4px' }}
            aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {open
                ? <><line x1="4" y1="4" x2="16" y2="16" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round"/>
                    <line x1="16" y1="4" x2="4" y2="16" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round"/></>
                : <><line x1="3" y1="6" x2="17" y2="6" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round"/>
                    <line x1="3" y1="10" x2="17" y2="10" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round"/>
                    <line x1="3" y1="14" x2="17" y2="14" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round"/></>}
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(2, 6, 23, 0.95)', backdropFilter: 'blur(24px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px',
        }}>
          {NAV.map(n => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: '28px', fontWeight: 700,
              color: '#f8fafc', textDecoration: 'none', padding: '12px 32px', opacity: 0.85, transition: 'opacity .2s',
            }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.85}
            >{n.label}</a>
          ))}
          <a href="mailto:nnanthidhasaravanan@gmail.com" style={{
            marginTop: '16px', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: '15px',
            padding: '13px 36px', background: '#2563eb', color: '#fff', borderRadius: '999px', textDecoration: 'none',
          }}>Hire Me</a>
        </div>
      )}

      <style>{`
        @media (max-width:768px) { .desk-nav{display:none!important;} .ham-btn{display:block!important;} }
      `}</style>
    </>
  );
}
