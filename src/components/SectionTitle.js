export default function SectionTitle({eyebrow, title, subtitle}){
  return (
    <div style={{marginBottom:24}}>
      {eyebrow && <div style={{color:'#9ca3af', fontWeight:700, textTransform:'uppercase', letterSpacing:1}}>{eyebrow}</div>}
      <h2 style={{fontSize:28}}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
