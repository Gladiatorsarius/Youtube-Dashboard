import React from 'react'

export default function AccountManager(){
  const signIn = () => {
    // open backend OAuth endpoint
    window.location.href = 'http://localhost:4000/auth/google'
  }

  return (
    <section>
      <h2>Accounts</h2>
      <p>Link unlimited YouTube accounts using Google OAuth.</p>
      <button onClick={signIn}>Link Google Account</button>
    </section>
  )
}
