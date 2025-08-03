import React, { useContext, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import LoginInput from '../components/LoginInput';
import { login } from '../utils/network-data';
import Navigation from '../components/Navigation';
import { LocaleContext } from '../contexts/LocaleContext';

function LoginPage({ loginSuccess }) {
  const { locale } = useContext(LocaleContext);
  const [loading, setLoading] = useState(false);

  async function onLogin({ email, password }) {
    setLoading(true);

    setTimeout(async () => {
      const { error, data } = await login({ email, password });
      setLoading(false);

      if (!error) {
        loginSuccess(data);
      }
    }, 1000);
  }

  return (
    <>
      <Navigation />
      <section className='login-page'>
        <h2>{locale === 'id' ? 'Masuk ke Akun Anda' : 'Sign In to Your Account'}</h2>
        {loading && <p>{locale === 'id' ? 'Memuat...' : 'Loading...'}</p>}
        <LoginInput login={onLogin} locale={locale} />
        <p>
          {locale === 'id' ? 'Belum punya akun?' : "Don't have an account?"}{' '}
          <Link to="/register">{locale === 'id' ? 'Daftar di sini.' : 'Register here.'}</Link>
        </p>
      </section>
    </>
  );
}

LoginPage.propTypes = {
  loginSuccess: PropTypes.func.isRequired,
}

export default LoginPage;
