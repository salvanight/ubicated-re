import WaffleNav from "@/components/WaffleNav";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ borderBottom: "1px solid #23232a", background: "#0d0d11", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#f59e0b" }} />
          <strong style={{ fontSize: 15, letterSpacing: "0.02em" }}>Ubicated™ RE</strong>
          <span style={{ fontSize: 11, color: "#a1a1aa" }}>· Bienes Raíces & Geo-Logística</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <WaffleNav current="ubicated-re" />
          <a href="https://ubicated.com/tools/real-estate" style={{ padding: "8px 16px", borderRadius: 10, background: "#f59e0b", color: "#09090b", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
            Abrir Workspace
          </a>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 1020, width: "100%", margin: "0 auto", padding: "64px 24px" }}>
        <span style={{ display: "inline-block", padding: "5px 14px", borderRadius: 999, border: "1px solid #f59e0b66", background: "#f59e0b18", color: "#f59e0b", fontSize: 12, fontWeight: 700 }}>
          App Independiente · Ecosistema Ubicated™ · Consumo: 2 cr
        </span>
        <h1 style={{ fontSize: 44, margin: "18px 0 14px", lineHeight: 1.12 }}>Ubicated™ RE</h1>
        <p style={{ fontSize: 17, color: "#a1a1aa", maxWidth: 720, lineHeight: 1.65 }}>Variante inmobiliaria de logística aplicada a propiedades, ubicación georreferenciada, inventario para corredores e inmobiliarias y cierres auditables.</p>

        <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="https://ubicated.com/tools/real-estate" style={{ padding: "13px 24px", borderRadius: 12, background: "#f59e0b", color: "#09090b", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Entrar con SSO Ubicated™ →
          </a>
          <a href="https://ubicated.com/tools/billing" style={{ padding: "13px 24px", borderRadius: 12, border: "1px solid #303038", background: "#141418", color: "#fff", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            Gestionar Créditos Unificados
          </a>
        </div>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Capacidades principales</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Fichas georreferenciadas de propiedades residenciales, comerciales e industriales</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Control de captación, visitas, negociación y cierre por corredor</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Integración directa con SafeInver™ para KYC/AML de compradores</div>
          </div>
        </section>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Tools recomendadas para potenciar Ubicated™ RE</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <a href="https://safeinver.vercel.app/vault" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f59e0b" }}>SafeInver™ Vault</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>3 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>KYC/KYB y cumplimiento anti-lavado obligatorio para compradores inmobiliarios.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b" }}>Abrir herramienta →</span>
            </a>
            <a href="https://ubicated-crm.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f59e0b" }}>Ubicated™ CRM</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>1 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Seguimiento comercial de interesados, visitas y propuestas.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b" }}>Abrir herramienta →</span>
            </a>
            <a href="https://wrapspv-builder.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f59e0b" }}>WrapSPV™ SPV Builder</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>5 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Vehículos SPV en Perú, México y USA para co-inversión inmobiliaria.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b" }}>Abrir herramienta →</span>
            </a>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #23232a", padding: "24px", textAlign: "center", fontSize: 12, color: "#71717a" }}>
        Ubicated™ RE — Parte del ecosistema interoperable Ubicated™ · SSO + Créditos Unificados + Dropbox BYO Storage
      </footer>
    </div>
  );
}
