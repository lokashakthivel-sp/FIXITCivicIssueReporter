import React, { useState } from "react";
import { submitIssue } from "../api/api";

export default function SubmitIssue({ loggedInUser }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!loggedInUser) {
      alert("Login first!");
      return;
    }

    const issue = {
      title,
      description,
      location,
      user: { username: loggedInUser },
    };
    await submitIssue(issue);
    alert("Issue submitted!");
    setTitle("");
    setDescription("");
    setLocation("");
  };

  return (
    <div>
      <h2>Submit Issue</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <br />
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
