import React, { useState } from "react";
import { login } from "../api/api";

export default function Login({ setLoggedInUser, setRole, setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = await login({ username, password });

    if (msg.includes("login successful")) {
        setLoggedInUser(username);
        if (msg.startsWith("ADMIN"))
            setRole("ADMIN");
        else 
            setRole("USER");
    } 
    setPage("submit");
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required /><br/><br/>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
