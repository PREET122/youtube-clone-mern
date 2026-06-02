import { Link } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Your channel", to: "/channel" },
  { label: "Subscriptions", to: "/" },
  { label: "Library", to: "/" },
  { label: "History", to: "/" },
  { label: "Upload video", to: "/channel" }
];

export default function Sidebar({ open }) {
  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      {links.map((link) => (
        <Link key={link.label} to={link.to}>
          {link.label}
        </Link>
      ))}
    </aside>
  );
}
