const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getDriver() {
  const response = await fetch(BASE_URL + "/users/1");
  if (!response.ok) {
    throw new Error("Gagal mengambil data driver");
  }
  const data = await response.json();
  return { name: data.name, phone: data.phone };
}

export async function postBooking(booking) {
  const response = await fetch(BASE_URL + "/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
  if (!response.ok) {
    throw new Error("Gagal mengirim booking");
  }
  return response.json();
}
