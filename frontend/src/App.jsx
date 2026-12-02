import { useEffect, useState } from "react";

export default function App() {
  const [health, setHealth] = useState("Checking API...");
  const [tenant, setTenant] = useState("tenant_a");
  const [tenantMessage, setTenantMessage] = useState("");

  useEffect(() => {
    fetch("/api/health/")
      .then((r) => r.json())
      .then((data) => setHealth(`${data.status} — ${data.service}`))
      .catch(() => setHealth("API unavailable"));
  }, []);

  async function checkTenant() {
    setTenantMessage("Loading...");
    try {
      const response = await fetch("/api/tenant/", {
        headers: { "X-Tenant-ID": tenant }
      });
      const data = await response.json();
      setTenantMessage(data.error || `${data.message} (${data.tenant_id})`);
    } catch {
      setTenantMessage("Could not connect to API.");
    }
  }

  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">DEVOPS LEARNING PROJECT</p>
        <h1>Multi-Tenant Healthcare</h1>
        <p className="subtitle">React frontend · Django REST API · AWS deployment POC</p>
      </section>
      <section className="panel">
        <h2>Backend health</h2>
        <p className="status">{health}</p>
      </section>
      <section className="panel">
        <h2>Demo tenant selector</h2>
        <p>This demonstrates a tenant header only. It is not a security boundary.</p>
        <div className="controls">
          <select value={tenant} onChange={(e) => setTenant(e.target.value)}>
            <option value="tenant_a">Tenant A</option>
            <option value="tenant_b">Tenant B</option>
            <option value="default">Default</option>
          </select>
          <button onClick={checkTenant}>Call API</button>
        </div>
        <p className="result">{tenantMessage}</p>
      </section>
      <footer>Learning POC — do not use real patient information.</footer>
    </main>
  );
}
