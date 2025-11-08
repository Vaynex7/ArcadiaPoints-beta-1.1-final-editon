import React from "react";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#7e22ce',
      color: 'white',
      padding: '1rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <img
          src={logo}
          alt="Arcadia Points Logo"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            objectFit: 'cover'
          }}
        />
        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>
          Arcadia Points — Beta 1.1
        </h1>
      </div>

      <nav style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem' }}>
        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
          الرئيسية
        </a>
        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
          المهام
        </a>
        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>
          المتجر
        </a>
      </nav>
    </header>
  );
}