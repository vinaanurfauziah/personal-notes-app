import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import ActiveNotesPage from './pages/ActiveNotesPage';
import ArchivedNotesPage from './pages/ArchivedNotesPage';
import AddPage from './pages/AddPage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { putAccessToken, getUserLogged } from './utils/network-data';
import { useContext } from 'react';
import { LocaleContext } from './contexts/LocaleContext';

function App() {
  const { locale } = useContext(LocaleContext);

  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      const { data } = await getUserLogged();
      setAuthedUser(data);
      setInitializing(false);
    }
    fetchUser();
  }, []);

  function onLoginSuccess({ accessToken }) {
    putAccessToken(accessToken);
    getUserLogged().then(({ data }) => {
      setAuthedUser(data);
      navigate('/');
    });
  }

  function onLogout() {
    setAuthedUser(null);
    putAccessToken('');
    navigate('/login');
  }

  if (initializing) {
    return null;
  }

  if (!authedUser) {
    return (
      <main>
        <Routes>
          <Route path="/login" element={<LoginPage loginSuccess={onLoginSuccess} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<LoginPage loginSuccess={onLoginSuccess} />} />
        </Routes>
      </main>
    );
  }

  return (
    <div className="note-app">
      <header className="note-app__header">
        <h1>{locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}</h1>
        <Navigation logout={onLogout} name={authedUser.name} />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ActiveNotesPage />} />
          <Route path="/notes/new" element={<AddPage />} />
          <Route path="/archives" element={<ArchivedNotesPage />} />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
