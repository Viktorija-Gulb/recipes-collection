import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { LoginForm } from '../Auth/LoginForm';
import './Header.css';
import { Brand } from '../../common/Brand/Brand';

interface HeaderProps {
  openAddForm: () => void;
  onReset: () => void;
  onSelectFavorites: (favoritesOnly: boolean) => void;
  favoritesOnly: boolean;
  authLoading: boolean;
  isAdmin: boolean;
  onLogout: () => Promise<void>;
}

export const Header = ({
  openAddForm,
  onReset,
  onSelectFavorites,
  favoritesOnly,
  authLoading,
  isAdmin,
  onLogout,
}: HeaderProps) => {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <Brand reset={onReset} />
        {!authLoading && isAdmin && <span className="admin-status">Administratorius</span>}

        <nav className="header-nav" aria-label="Pagrindinė navigacija">
          {!authLoading && isAdmin && (
            <>
              <button
                className={!favoritesOnly ? 'nav-link active' : 'nav-link'}
                type="button"
                aria-pressed={!favoritesOnly}
                onClick={() => onSelectFavorites(false)}
              >
                Mano kolekcija
              </button>
              <button
                className={favoritesOnly ? 'nav-link active' : 'nav-link'}
                type="button"
                aria-pressed={favoritesOnly}
                onClick={() => onSelectFavorites(true)}
              >
                <Heart size={15} /> Mėgstamiausi
              </button>
            </>
          )}
        </nav>
        <div className="header-actions">
          {!authLoading &&
            (isAdmin ? (
              <>
                <button
                  className="button button-primary header-add"
                  type="button"
                  onClick={openAddForm}
                >
                  <Plus size={17} /> <span>Pridėti receptą</span>
                </button>
                <div className="admin-controls">
                  <button
                    className="button button-quiet header-auth"
                    type="button"
                    onClick={onLogout}
                  >
                    Atsijungti
                  </button>
                </div>
              </>
            ) : (
              <button
                className="button button-quiet header-auth"
                type="button"
                onClick={() => setLoginOpen(true)}
              >
                Admin prisijungimas
              </button>
            ))}
        </div>
      </header>
      {loginOpen && <LoginForm onClose={() => setLoginOpen(false)} />}
    </>
  );
};
