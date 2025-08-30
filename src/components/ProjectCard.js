export default function ProjectCard({title, desc, link}){
  return (
    <a className="card" href={link} target="_blank" rel="noreferrer">
      <h3 style={{marginBottom:6}}>{title}</h3>
      <p>{desc}</p>
    </a>
  );
}
