import React from 'react'

function login() {
  return (
  <article className="ticks"></article>
  <article className="ticks"></article>
  <article className="ticks"></article>
  <form>
    <label htmlFor="username">Username</label>
    <input type="text" id="username" name="username" />
    <label htmlFor="password">Password</label>
    <input type="password" id="password" name="password" />
    <button type="submit">Login</button>
  </form>
  )
}

export default login