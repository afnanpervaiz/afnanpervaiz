export default function Footer(){
  const year = new Date().getFullYear();
  return <div className="footer">© {year} Afnan Pervaiz — All rights reserved.</div>;
}
