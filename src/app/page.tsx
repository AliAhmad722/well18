"use client"

export default function Page() {
  const year = new Date().getFullYear()

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#2563eb" }}>🌍 Travel Explorer</h1>

      <img
        src="https://via.placeholder.com/600x250?text=Beautiful+Destination"
        alt="Travel Banner"
        style={{ margin: "20px auto", borderRadius: "8px", width: "100%", maxWidth: "600px" }}
      />

      <p style={{ fontSize: "16px", color: "#374151" }}>
        Welcome to <strong>Travel Explorer</strong>!  
        Discover amazing places around the world and plan your dream vacations.
      </p>

      <h2 style={{ marginTop: "20px", color: "#16a34a" }}>✈ Popular Destinations</h2>
      <ul style={{ listStyle: "none", padding: 0, fontSize: "16px" }}>
        <li>🏖 Maldives – Beaches & Resorts</li>
        <li>🗼 Paris – Eiffel Tower</li>
        <li>🏔 Switzerland – Alps</li>
        <li>⛩ Japan – Tokyo & Kyoto</li>
        <li>🌆 Dubai – Skyscrapers & Shopping</li>
      </ul>

      <h2 style={{ marginTop: "20px", color: "#dc2626" }}>🔥 Special Offers</h2>
      <p style={{ color: "#374151" }}>
        Get up to <strong>50% OFF</strong> on your first booking!
      </p>

      <footer style={{ marginTop: "30px", fontSize: "14px", color: "#6b7280" }}>
        © {year} Travel Explorer. All rights reserved.
      </footer>
    </main>
  )
}
