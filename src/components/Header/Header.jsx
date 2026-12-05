import React, { useState } from 'react';

const links = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['aboutme', 'About'],
  ['contact', 'Contact'],
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-content">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          muydinkhon<span>.dev</span>
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
