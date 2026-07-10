import { useState } from 'react';
import Login from './components/Login.jsx';
import ItemList from './components/ItemList.jsx';
import ContactForm from './components/ContactForm.jsx';
import Dashboard from './components/Dashboard.jsx';

const VIEWS = {
  login: 'login',
  dashboard: 'dashboard',
  items: 'items',
  form: 'form',
};

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState(VIEWS.login);
  const [items, setItems] = useState([]);

  function handleLogin(username) {
    setUser(username);
    setView(VIEWS.dashboard);
  }

  function handleLogout() {
    setUser(null);
    setItems([]);
    setView(VIEWS.login);
  }

  function addItem(name) {
    setItems((prev) => [...prev, { id: Date.now(), name }]);
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const isLoggedIn = Boolean(user);

  return (
    <div className="app" data-testid="app-root">
      <h1 className="brand" data-testid="app-title">
        Savyre Shop
      </h1>
      <p className="tagline">QA Selenium assessment demo</p>

      {isLoggedIn && (
        <div className="user-bar" data-testid="user-bar">
          <span data-testid="welcome-message">Welcome, {user}!</span>
          <button
            type="button"
            className="btn-secondary"
            data-testid="logout-button"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      )}

      <nav className="nav" data-testid="main-nav">
        {!isLoggedIn && (
          <button
            type="button"
            className={`nav-btn ${view === VIEWS.login ? 'active' : ''}`}
            data-testid="nav-login"
            onClick={() => setView(VIEWS.login)}
          >
            Login
          </button>
        )}
        <button
          type="button"
          className={`nav-btn ${view === VIEWS.dashboard ? 'active' : ''}`}
          data-testid="nav-dashboard"
          disabled={!isLoggedIn}
          onClick={() => setView(VIEWS.dashboard)}
        >
          Dashboard
        </button>
        <button
          type="button"
          className={`nav-btn ${view === VIEWS.items ? 'active' : ''}`}
          data-testid="nav-items"
          disabled={!isLoggedIn}
          onClick={() => setView(VIEWS.items)}
        >
          Items
        </button>
        <button
          type="button"
          className={`nav-btn ${view === VIEWS.form ? 'active' : ''}`}
          data-testid="nav-form"
          disabled={!isLoggedIn}
          onClick={() => setView(VIEWS.form)}
        >
          Contact
        </button>
      </nav>

      {view === VIEWS.login && <Login onLogin={handleLogin} />}
      {view === VIEWS.dashboard && isLoggedIn && (
        <Dashboard username={user} itemCount={items.length} />
      )}
      {view === VIEWS.items && isLoggedIn && (
        <ItemList items={items} onAdd={addItem} onRemove={removeItem} />
      )}
      {view === VIEWS.form && isLoggedIn && <ContactForm />}
    </div>
  );
}
