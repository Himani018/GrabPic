import React from 'react'
import '../../style/Organizer.css';
function SignInPage() {
  return (
  <div className='OrgPage'>
    <div className="OrgSignIn">
      <p className='TopLine'> ORGANIZER ACCOUNT </p>
      <h1>Welcome back. </h1>
      <p className='GreyText'>Sign in to manage your events and share albums with guests.</p>
     
        <form action="" className='forms'>
          <label htmlFor="email">Email</label>
          <input type="email" placeholder='Enter email'/>
          <label htmlFor="pass">Password</label>
          <input type="password" placeholder='Enter password' />
          <button>Sign in</button>
        </form>
    
    </div>
  </div>
  )
}

export default SignInPage
