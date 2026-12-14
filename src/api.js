
const API_URL = import.meta.env.VITE_API_URL;

export async function getTestRecords() {
  const response = await fetch(`${API_URL}/api/test`);

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return await response.json();
}

export async function saveTestRecord(name, message) {
  const response = await fetch(`${API_URL}/api/test`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, message })
  });

  if (!response.ok) {
    throw new Error("Failed to save data");
  }

  return await response.json();
}
