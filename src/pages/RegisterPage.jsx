import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';
import { register } from '../utils/network-data';
import Navigation from '../components/Navigation';
import { LocaleContext } from '../contexts/LocaleContext'; 

function RegisterPage() {
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);
  const [loading, setLoading] = useState(false);

  async function onRegisterHandler(user) {
    setLoading(true);
    const { error } = await register(user);
    setLoading(false);

    if (!error) {
      navigate('/login');
    }
  }

  return (
    <>
      <Navigation />
      <section className='register-page'>
        <h2>{locale === 'id' ? 'Registrasi Akun Baru' : 'Create a New Account'}</h2>
        
        {loading && <p style={{ color: 'gray' }}>{locale === 'id' ? 'Memuat...' : 'Loading...'}</p>}

        <RegisterInput register={onRegisterHandler} locale={locale} />
        <p>
          {locale === 'id' ? 'Sudah punya akun?' : 'Already have an account?'}{' '}
          <Link to="/login">{locale === 'id' ? 'Masuk di sini' : 'Login here'}</Link>
        </p>
      </section>
    </>
  )
}

export default RegisterPage;
