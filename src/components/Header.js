// src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { health } from '../api';

export default function Header() {
  const [healthStatus, setHealthStatus] = useState("checking");

  useEffect(() => {
    let mounted = true;

    async function checkHealth() {
      try {
        const res = await health();
        if (mounted) {
          if (res?.status === "ok") setHealthStatus("ok");
          else setHealthStatus("bad");
        }
      } catch (e) {
        if (mounted) setHealthStatus("bad");
      }
    }

    checkHealth();
    // Optional: auto-recheck every 20s
    const timer = setInterval(checkHealth, 20000);

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  // Determine color class for health button
  const healthClass =
    healthStatus === "ok"
      ? "health-pill green"
      : healthStatus === "bad"
      ? "health-pill red"
      : "health-pill";

  return (
    <header className="site-header">
      <div className="container">
        <div className="brand">
          <NavLink to="/">TinyLink</NavLink>
        </div>

        <nav className="header-nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              "nav-pill" + (isActive ? " active" : "")
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/health"
            className={({ isActive }) =>
              healthClass + (isActive ? " active" : "")
            }
          >
            Health
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
