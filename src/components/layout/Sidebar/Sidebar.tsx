import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpenCheck, ClipboardCheck, GraduationCap, Map as MapIcon, Presentation, Server, X } from 'lucide-react';
import { courseInfo } from '../../../data/curso.data';
import { guias, nuestraExposicionLinks } from '../../guia/GuiaParts';
import type { SidebarProps } from './Sidebar.d';
import './Sidebar.styles.css';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `sidebar-link ${isActive ? 'is-active' : ''}`;

export const Sidebar: React.FC<SidebarProps> = ({ id, isOpen, onClose }) => {
  return (
    <aside id={id} className={`sidebar-root ${isOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
      <div className="sidebar-brand-row">
        <Link to="/" className="sidebar-brand">
          <span className="sidebar-brand-icon">
            <Server size={14} />
          </span>
          <span className="sidebar-brand-text">
            <strong>{courseInfo.name}</strong>
            <span>{courseInfo.code} · UTP</span>
          </span>
        </Link>
        <button type="button" className="sidebar-close" onClick={onClose} aria-label="Cerrar menú">
          <X size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-group">
          <NavLink to="/clases" className={navClass}>
            <GraduationCap size={15} />
            <span>Clases</span>
          </NavLink>
        </div>

        <div className="sidebar-group">
          <NavLink to="/exposiciones" className={navClass}>
            <Presentation size={15} />
            <span>Exposiciones</span>
          </NavLink>
        </div>

        <div className="sidebar-group">
          <NavLink to="/talleres" className={navClass}>
            <ClipboardCheck size={15} />
            <span>Talleres</span>
          </NavLink>
        </div>

        <div className="sidebar-group">
          <NavLink to="/parcial3" className={navClass}>
            <BookOpenCheck size={15} />
            <span>Parcial 3</span>
          </NavLink>
        </div>

        <div className="sidebar-group">
          <h2 className="sidebar-group-title">Guías de estudio</h2>
          {guias.map((g) => (
            <NavLink key={g.to} to={g.to} className={navClass}>
              <MapIcon size={15} />
              <span className="sidebar-taller-text">
                <span className="sidebar-taller-title">{g.label}</span>
                <span className="sidebar-taller-meta">{g.meta}</span>
              </span>
            </NavLink>
          ))}
        </div>

        <div className="sidebar-group">
          <h2 className="sidebar-group-title">Nuestra exposición</h2>
          {nuestraExposicionLinks.map((g) => (
            <NavLink key={g.to} to={g.to} className={navClass}>
              <Presentation size={15} />
              <span className="sidebar-taller-text">
                <span className="sidebar-taller-title">{g.label}</span>
                <span className="sidebar-taller-meta">{g.meta}</span>
              </span>
            </NavLink>
          ))}
        </div>

      </nav>
    </aside>
  );
};
