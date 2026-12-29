import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../../style/Organizer.css';

function SignInPage() {

  const navigate = useNavigate();
  const [IsSignUp, setIsSignUp] = useState(false);
  const [Ferror, setFerror] = useState('');  //Ferror->means Form error
  const handleSubmit = async (e) => {

    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const password = form.get('password');

    if (IsSignUp) {

      const name = form.get('name');
      const res = await fetch(`http://localhost:4000/api/organizer/`, {
        method: 'POST', headers: { 'Content-Type': `application/json` }, body: JSON.stringify({ name, email, password })
      })
      const data = await res.json();
      if (res.ok) {
        sessionStorage.setItem('orgID', data._id);
        sessionStorage.setItem('orgName', data.name);
        navigate('/organizer/events');
        return;
      }
      else{
        setFerror(data.err);
      }
      return;
    }
    const res = await fetch('http://localhost:4000/api/organizer/login',
      {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password })
      });
    const data = await res.json();
    console.log(res.status, data);
    if (res.ok) {
      sessionStorage.setItem('orgID', data._id);
      sessionStorage.setItem('orgName', data.name);
      navigate('/organizer/events');
    }
    else {
      setFerror(data.err);
    }
  }
  const toggleMode = () => {
    setIsSignUp((prev) => (!prev));
  }

  return (
    <div className='OrgPage'>
      <div className="OrgSignIn">
        <p className='TopLine'> ORGANIZER ACCOUNT </p>
        <h1>{IsSignUp ? 'Create account' : 'Welcome back.'}</h1>
        <p className='GreyText'>{IsSignUp ? 'Start an event in minutes. Guests never need an account.' : 'Sign in to manage your events and share albums with guests.'}</p>

        <form action="" className='forms' onSubmit={handleSubmit}>
          {IsSignUp && (
            <>
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" type="text" placeholder='Enter your name' autoComplete="name" required />
            </>
          )}

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder='Enter email' required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder='Enter password' required />
          {Ferror && <p className='OrgError'>{Ferror}</p>}
          <button>{IsSignUp ? 'Create account' : 'Sign in'}</button>

        </form>
        <p className='GreyText'> {IsSignUp ? 'Already have an account?' : 'New to GrabPic?'}
          <span>
            <button type="button" className='CreateOneHaveOne' onClick={toggleMode}>
              {IsSignUp ? 'Sign in' : 'Create an account'}
            </button>
          </span></p>

      </div>
    </div>
  )
}

export default SignInPage
