const BASE_URL = "http://localhost:8080"; // Spring Boot backend

export async function register(user) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.json();
}

export async function login(user) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.text();
}

export async function logout() {
  await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
  });
}

export async function submitIssue(issue) {
  const res = await fetch(`${BASE_URL}/issues`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(issue),
  });
  return res.json();
}

export async function getAllIssues() {
  const res = await fetch(`${BASE_URL}/issues`);
  return res.json();
}

export async function getUserIssues() {
  const res = await fetch(`${BASE_URL}/issues/user`);
  return res.json();
}

export async function updateStatus(id, status) {
  const res = await fetch(`${BASE_URL}/issues/${id}/status?status=${status}`, {
    method: "POST",
  });
  return res.json();
}
