import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/bugs', label: 'Bugs', end: true },
  { to: '/bugs/new', label: 'Report bug' },
  { to: '/board', label: 'Sprint board' },
];

export default function Layout() {
  return (
    <>
      <header className="topbar">
        <strong>Bug Tracker</strong>
        <nav aria-label="Main">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
