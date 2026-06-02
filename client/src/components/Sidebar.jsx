const links = ["Home", "Shorts", "Subscriptions", "Library", "History", "Your videos"];

export default function Sidebar({ open }) {
  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      {links.map((link) => (
        <button key={link}>{link}</button>
      ))}
    </aside>
  );
}
