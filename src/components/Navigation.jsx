import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiPlusCircle, FiHome, FiArchive, FiLogOut } from 'react-icons/fi';
import { FaGlobe } from 'react-icons/fa';
import ToggleTheme from './ToggleTheme';
import { LocaleContext } from '../contexts/LocaleContext';

function Navigation({ logout, name }) {
  const { locale, toggleLocale } = useContext(LocaleContext);

  return (
    <nav className="navigation" aria-label="Main navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <Link to="/" title="Beranda" aria-label="Beranda">
            <FiHome />
          </Link>
        </li>
        
        {logout && name && (
          <>
            <li className="navigation__item">
              <Link to="/notes/new" title="Tambah Catatan" aria-label="Tambah">
                <FiPlusCircle />
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/archives" title="Arsip" aria-label="Arsip">
                <FiArchive />
              </Link>
            </li>
          </>
        )}

        <li className="navigation__item">
          <ToggleTheme />
        </li>

        <li className="navigation__item">
          <button
            onClick={toggleLocale}
            aria-label="Ubah Bahasa"
            className="language-toggle"
            title="Ubah Bahasa"
          >
            <FaGlobe />
            <span className="logout-name">{locale === 'id' ? 'EN' : 'ID'}</span>
          </button>
        </li>

        {logout && name && (
          <li className="navigation__item">
            <button
              onClick={logout}
              className="logout-icon"
              title="Keluar"
              aria-label={`Keluar sebagai ${name}`}
            >
              <FiLogOut />
              <span className="logout-name">{name}</span>
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

Navigation.propTypes = {
  logout: PropTypes.func,
  name: PropTypes.string,
};

Navigation.defaultProps = {
  logout: null,
  name: '',
};

export default Navigation;
