import React, { useState } from "react";
import { register } from "../api/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await register({ username, password, role });
    alert("Registered: " + user.username + ". Login with new credentials");
    setUsername("");
    setPassword("");
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <br />
        <select
          onChange={(e) => {
            e.preventDefault();
            setRole(e.target.value);
          }}
        >
          <option value="USER">User</option>
          <option value="ADMIN" disabled="true">
            Admin
          </option>
        </select>
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
