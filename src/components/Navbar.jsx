import { NavLink, useLocation } from 'react-router-dom';
import '../App.css';
import { API_BASE } from '../config';

function Navbar() {
  const location = useLocation();

  // hide the menu on the login and register screens
  if (location.pathname === '/' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="navbar">
      <span className="nav-brand">Habit Builder</span>
      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/expenses">Expenses</NavLink>
        <NavLink to="/habits">Habits</NavLink>
        <NavLink to="/goals">Goals</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/">Log out</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;