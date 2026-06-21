export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ padding:'40px 0', borderTop:'1px solid rgba(16,185,129,0.1)', position:'relative', zIndex:1 }}>
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'16px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'18px', letterSpacing:'-0.03em', background:'linear-gradient(135deg,#10b981,#f59e0b)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>NS</span>
            <span style={{ width:'1px', height:'16px', background:'rgba(16,185,129,0.15)' }} />
            <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', color:'#4b6858', letterSpacing:'1px' }}>Software Engineer</span>
          </div>

          <nav style={{ display:'flex', gap:'24px' }}>
            {['#about','#skills','#experience','#projects','#education','#contact'].map(href => (
              <a key={href} href={href} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'13px', fontWeight:500, color:'#4b6858', textDecoration:'none', textTransform:'capitalize', transition:'color .2s' }}
                onMouseEnter={e => e.target.style.color = '#34d399'}
                onMouseLeave={e => e.target.style.color = '#4b6858'}
              >{href.slice(1)}</a>
            ))}
          </nav>

          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'10px', color:'#4b6858', letterSpacing:'0.5px' }}>© {year} Nanthidha Saravanan</span>
        </div>
      </div>
    </footer>
  );
}
