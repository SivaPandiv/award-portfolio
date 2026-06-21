import { useState } from 'react';

const PROJECTS = [
  {
    id:'01', title:'Smart Grievance Redressal System',
    category:'Full-Stack · Java',
    desc:'A full-stack Java Spring Boot & MySQL application with REST APIs for complaint registration and tracking — streamlining issue resolution workflows end-to-end.',
    tech:['Java','Spring Boot','MySQL','REST APIs'],
    accent:'#10b981',
    highlights:['REST API Architecture','Complaint Tracking','Issue Resolution','MySQL Database'],
    featured:true,
  },
  {
    id:'02', title:'Delight Food Website',
    category:'Frontend · Web',
    desc:'A responsive food ordering web app with user-friendly UI and dynamic features — enabling menu browsing, ordering, and seamless mobile experience.',
    tech:['HTML5','CSS3','JavaScript'],
    accent:'#f59e0b',
    highlights:['Responsive Design','Dynamic Menu','Order Flow','Mobile First'],
    featured:false,
  },
  {
    id:'03', title:'Women Safety Empowerment',
    category:'Web App · Social Impact',
    desc:'A safety-focused web application with emergency alert features and an intuitive UI built to empower women with quick access to safety resources.',
    tech:['HTML5','CSS3','JavaScript'],
    accent:'#34d399',
    highlights:['Emergency Alerts','Intuitive UI','Responsive','Safety-Focused'],
    featured:false,
  },
];

function ProjectCard({ project, style: extraStyle }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        position:'relative', overflow:'hidden', borderRadius:'20px',
        background: hovered ? 'rgba(16,185,129,0.045)' : 'rgba(16,185,129,0.025)',
        border:`1px solid ${hovered ? `${project.accent}38` : 'rgba(16,185,129,0.08)'}`,
        padding: project.featured ? '40px' : '32px',
        transition:'all .35s ease',
        boxShadow: hovered ? `0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px ${project.accent}18` : 'none',
        transform: hovered ? 'translateY(-4px)' : 'none',
        cursor:'default', display:'flex', flexDirection:'column',
        ...extraStyle,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top glow on hover */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'1px', background:`linear-gradient(90deg,transparent,${project.accent},transparent)`, opacity: hovered ? 1 : 0, transition:'opacity .35s' }} />

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' }}>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'11px', fontWeight:700, letterSpacing:'3px', color:'#4b6858' }}>/{project.id}</span>
        <span style={{ padding:'4px 12px', borderRadius:'999px', background:`${project.accent}12`, border:`1px solid ${project.accent}25`, fontFamily:"'Space Mono',monospace", fontSize:'10px', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', color:project.accent }}>
          {project.category}
        </span>
      </div>

      <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize: project.featured ? '26px' : '20px', fontWeight:700, letterSpacing:'-0.03em', color:'#ecfdf5', marginBottom:'14px', lineHeight:1.15 }}>
        {project.title}
      </h3>
      <p style={{ fontSize:'14px', lineHeight:1.75, color:'#94a3b8', marginBottom:'24px', flex:1 }}>{project.desc}</p>

      {project.featured && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'24px' }}>
          {project.highlights.map(h => (
            <div key={h} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#94a3b8' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:project.accent, flexShrink:0 }} />
              {h}
            </div>
          ))}
        </div>
      )}

      <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
        {project.tech.map(t => (
          <span key={t} style={{ padding:'5px 12px', borderRadius:'999px', background:`${project.accent}0e`, border:`1px solid ${project.accent}22`, fontFamily:"'Space Grotesk',sans-serif", fontSize:'12px', fontWeight:500, color:project.accent }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding:'120px 0', position:'relative', zIndex:1 }}>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 50% at 50% 60%,rgba(16,185,129,0.05),transparent)', pointerEvents:'none' }} />
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'24px', marginBottom:'72px' }}>
          <div>
            <div className="label"><span className="label-dot" />Portfolio</div>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(2.2rem,5vw,3.8rem)', fontWeight:700, letterSpacing:'-0.03em', color:'#ecfdf5' }}>
              Selected <span style={{ background:'linear-gradient(135deg,#10b981,#f59e0b)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Projects</span>
            </h2>
          </div>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'12px', color:'#4b6858' }}>3 Projects Built</span>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px' }}>
          <ProjectCard project={PROJECTS[0]} style={{ gridColumn:'1 / -1' }} />
          <ProjectCard project={PROJECTS[1]} />
          <ProjectCard project={PROJECTS[2]} />
        </div>
      </div>
      <style>{`@media(max-width:700px){#projects .container>div:last-child{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
