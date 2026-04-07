// Yeh logic automatically check karega ki hum localhost pe hain ya live
const isLocalhost = 
  window.location.hostname === "localhost" || 
  window.location.hostname === "127.0.0.1";

// Agar Localhost hai toh port 5000, warna aapki Live Backend URL
export const API_URL = isLocalhost 
  ? "http://localhost:5000/api" 
  : "https://your-backend-url.onrender.com/api"; 
  // 👆 Is wale link ko deployment ke baad ek baar bas replace karna hoga