import React, { useState } from 'react';
import useInput from '../hooks/useInput';
import PropTypes from 'prop-types';

function RegisterInput({ register, locale }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmitHandler = (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage(locale === 'id' ? 'Konfirmasi password tidak cocok.' : 'Passwords do not match.');
      return;
    }

    register({ name, email, password });
  };

  return (
    <form onSubmit={onSubmitHandler} className='register-input'>
      <input
        type="text"
        placeholder={locale === 'id' ? 'Nama' : 'Name'}
        value={name}
        onChange={onNameChange}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={onEmailChange}
      />
      <input
        type="password"
        placeholder={locale === 'id' ? 'Password' : 'Password'}
        autoComplete="new-password"
        value={password}
        onChange={onPasswordChange}
      />
      <input
        type="password"
        placeholder={locale === 'id' ? 'Konfirmasi Password' : 'Confirm Password'}
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(e) => {
          onConfirmPasswordChange(e);
          setErrorMessage('');
        }}
      />
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <button>{locale === 'id' ? 'Daftar' : 'Register'}</button>
    </form>
  );
}

RegisterInput.propTypes = {
  register: PropTypes.func.isRequired,
  locale: PropTypes.string.isRequired,
};

export default RegisterInput;
