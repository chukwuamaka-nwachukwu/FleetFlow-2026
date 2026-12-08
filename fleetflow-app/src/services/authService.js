
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/+$/, "");

export async function loginUser(identifier, password, role) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      identifier,
      password,
      role,
    }),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(
      response.ok
        ? "The server returned an invalid response."
        : `Login failed with server status ${response.status}.`
    );
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
      data?.error ||
      (response.status === 401
        ? "Incorrect login details or role."
        : response.status === 403
          ? "You are not authorised to access this workspace."
          : `Login failed. Server status: ${response.status}.`)
    );
  }

  return data;
}
