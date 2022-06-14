import React from 'react';
import FeatherIcon from 'feather-icons-react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/icon-button/icon-button';
import { useEvents } from 'hooks/useEvents';
import { useMainNavigation } from 'hooks/useMainNavigation';
import { Link } from 'react-router-dom';
import { subtractWeeks } from 'utils/date';

export function Header() {
  const minusWeeks = subtractWeeks(2);
  const { events } = useEvents('filters[start][$gte]=' + minusWeeks.toISOString());
  const { navigation } = useMainNavigation();
  return (
    <header className="header wrapper">
      <nav className="nav">
        <Link className="logo" to="/">
          <img src={mainLogo} style={{ width: '122px', height: '28px' }} alt="Butterlan Logo" />
        </Link>
        {events.map(({ id, attributes }) => {
          return (
            <IconButton key={id} icon="chevrons-right">
              <span>{attributes.title}</span>
            </IconButton>
          );
        })}
        <div className="links shift-right">
        {navigation.map(({ id, title, path }) => {
          return (
            <Link to={`/c/${path}`} key={id}>{title}</Link>
          );
        })}
        </div>
        <div className="vertical-line" />
        <div className="links default-margin-left">
          <Link to="/">Login</Link>
        </div>
        <div className="vertical-line" />
        <div className="links default-margin-left">
          <FeatherIcon icon="bell" size={12} />
        </div>
      </nav>
    </header>
  );
}

Header.displayName = 'Header';
