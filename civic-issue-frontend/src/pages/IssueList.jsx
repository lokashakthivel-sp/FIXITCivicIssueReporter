import React, { useEffect, useState } from "react";
import { getAllIssues, getUserIssues, updateStatus } from "../api/api";

export default function IssueList({ role }) {
  const [issues, setIssues] = useState([]);

  const fetchAll = async () => {
    let data;
    if (role === "USER") data = await getUserIssues();
    else if (role === "ADMIN") data = await getAllIssues();
    setIssues(data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div>
      {role === "ADMIN" ? <h2>All Issues</h2> : <h2>My Issues</h2>}

      <table border="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Location</th>
            <th>Status</th>
            <th>User</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue.id}>
              <td>{issue.id}</td>
              <td>{issue.title}</td>
              <td>{issue.description}</td>
              <td>{issue.location}</td>
              <td>{issue.status}</td>
              <td>{issue.user?.username}</td>
              <td>
                {role === "ADMIN" ? (
                  <select
                    value={issue.status}
                    onChange={(e) =>
                      updateStatus(issue.id, e.target.value)
                        .then(fetchAll)
                        .then(alert("Updated successfully"))
                    }
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                  </select>
                ) : (
                  issue.status
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
