// =====================================================
// DEPLOYMENT CONFIG — update this ONE value when you
// deploy the backend to Vercel/Render/Railway etc.
// =====================================================
const API_BASE = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  ? "http://localhost:3000"
  : "https://ecodisposables-blue.vercel.app";  // <-- Replace with your Vercel backend URL after deploying

window.API_BASE = API_BASE;
