import { useState } from 'react';

const CONTACTS = [
  {
    id:'email', label:'Email', value:'nnanthidhasaravanan@gmail.com',
    href:'mailto:nnanthidhasaravanan@gmail.com', color:'#10b981', copyable:true,
    icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>,
  },
  {
    id:'phone', label:'Phone', value:'+91 8015869545',
    href:'tel:+918015869545', color:'#f59e0b', copyable:true,
    icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  },
  {
    id:'linkedin', label:'LinkedIn', value:'Connect on LinkedIn',
    href:'https://linkedin.com', color:'#34d399', copyable:false,
    icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState('');
  const copy = (val, id) => { navigator.clipboard.writeText(val); setCopied(id); setTimeout(() => setCopied(''), 2000); };

  return (
    <section id="contact" style={{ padding:'120px 0 80px', position:'relative', zIndex:1 }}>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 80% 60% at 50% 50%,rgba(16,185,129,0.06),transparent)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'rgba(16,185,129,0.1)' }} />

      <div className="container">
        <div style={{ textAlign:'center', marginBottom:'80px' }}>
          <div className="label" style={{ justifyContent:'center', display:'flex' }}><span className="label-dot" />Contact</div>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.4rem,6vw,4.4rem)', fontWeight:700, letterSpacing:'-0.04em', color:'#ecfdf5', marginBottom:'16px' }}>
            Let's <span style={{ background:'linear-gradient(135deg,#10b981,#f59e0b)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Build Together</span>
          </h2>
          <p style={{ fontSize:'16px', color:'#94a3b8', maxWidth:'460px', margin:'0 auto', lineHeight:1.7 }}>
            I'm currently open to full-time roles and internships. Let's talk about how I can contribute to your team.
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'32px', alignItems:'start', maxWidth:'900px', margin:'0 auto' }} className="contact-2col">
          {/* Left */}
          <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
            {CONTACTS.map(c => (
              <div key={c.id}
                style={{ display:'flex', gap:'16px', alignItems:'center', padding:'18px 22px', background:'rgba(16,185,129,0.025)', border:'1px solid rgba(16,185,129,0.08)', borderRadius:'16px', cursor:c.copyable ? 'pointer' : 'default', transition:'all .25s' }}
                onClick={() => c.copyable && copy(c.value, c.id)}
                onMouseEnter={e => { e.currentTarget.style.borderColor=`${c.color}35`; e.currentTarget.style.background=`${c.color}06`; e.currentTarget.style.transform='translateX(4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(16,185,129,0.08)'; e.currentTarget.style.background='rgba(16,185,129,0.025)'; e.currentTarget.style.transform='none'; }}
              >
                <div style={{ width:'44px', height:'44px', borderRadius:'12px', flexShrink:0, background:`${c.color}14`, border:`1px solid ${c.color}28`, display:'flex', alignItems:'center', justifyContent:'center', color:c.color }}>{c.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', letterSpacing:'2px', textTransform:'uppercase', color:'#4b6858', marginBottom:'3px' }}>{c.label}</p>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'13.5px', fontWeight:500, color: copied===c.id ? '#10b981' : '#ecfdf5', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', transition:'color .2s' }}>
                    {copied===c.id ? '✓ Copied to clipboard' : c.value}
                  </p>
                </div>
                {c.copyable && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4b6858" strokeWidth="2" style={{ flexShrink:0 }}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>}
              </div>
            ))}
          </div>

          {/* Right CTA card */}
          <div style={{ padding:'36px', textAlign:'center', background:'linear-gradient(160deg,rgba(16,185,129,0.1) 0%,rgba(245,158,11,0.04) 100%)', border:'1px solid rgba(16,185,129,0.22)', borderRadius:'24px', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,rgba(16,185,129,0.7),rgba(245,158,11,0.5),transparent)' }} />

            {/* Avatar */}
            <img src="/avatar.png" alt="Nanthidha" style={{ width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto 20px', objectFit:'cover', display:'block', boxShadow:'0 0 0 4px rgba(16,185,129,0.15), 0 0 40px rgba(16,185,129,0.25)' }} />

            <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'18px', fontWeight:700, color:'#ecfdf5', letterSpacing:'-0.02em', marginBottom:'6px' }}>Nanthidha Saravanan</h3>
            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', color:'#10b981', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'24px' }}>Software Engineer</p>

            {/* Open to work badge */}
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'7px 18px', marginBottom:'28px', background:'rgba(16,185,129,0.08)', border:'1px solid rgba(16,185,129,0.22)', borderRadius:'999px' }}>
              <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#10b981', display:'block', boxShadow:'0 0 8px #10b981' }} />
              <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:'#6ee7b7' }}>Open to Work</span>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              <a href="mailto:nnanthidhasaravanan@gmail.com" id="contact-email-btn" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'13px', borderRadius:'12px', background:'#10b981', color:'#fff', fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'14px', textDecoration:'none', transition:'all .25s' }}
                onMouseEnter={e => { e.currentTarget.style.background='#059669'; e.currentTarget.style.boxShadow='0 8px 24px rgba(16,185,129,0.35)'; e.currentTarget.style.transform='translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='#10b981'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='none'; }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
                Send Email
              </a>
              <a href="tel:+918015869545" id="contact-phone-btn" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'12px', borderRadius:'12px', background:'rgba(16,185,129,0.06)', color:'#94a3b8', border:'1px solid rgba(16,185,129,0.15)', fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'14px', textDecoration:'none', transition:'all .25s' }}
                onMouseEnter={e => { e.currentTarget.style.background='rgba(16,185,129,0.12)'; e.currentTarget.style.color='#ecfdf5'; e.currentTarget.style.borderColor='rgba(16,185,129,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(16,185,129,0.06)'; e.currentTarget.style.color='#94a3b8'; e.currentTarget.style.borderColor='rgba(16,185,129,0.15)'; }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                Call Me
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-2col{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
