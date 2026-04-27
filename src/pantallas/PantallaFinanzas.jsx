import { useState } from "react";
import { C } from "../colores";

export default function PantallaFinanzas({ inventario, actualizarInventario, ventas, gastos, agregarGasto }) {

  const totalVentas = ventas.reduce((sum, v) => sum + v.total, 0);
  const totalGastos = gastos.reduce((sum, g) => sum + g.monto, 0);
  const ganancia = totalVentas - totalGastos;

  function actualizarPrecio(id, precio) {
    const nuevo = inventario.map(i =>
      i.id === id ? { ...i, precio: Number(precio) } : i
    );
    actualizarInventario(nuevo);
  }

  function actualizarStock(id, stock) {
    const nuevo = inventario.map(i =>
      i.id === id ? { ...i, stock: Number(stock) } : i
    );
    actualizarInventario(nuevo);
  }

  function exportarDatos() {
    const datos = { inventario, ventas, gastos };
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `negocio-backup-${new Date().toLocaleDateString("es-CO").replace(/\//g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importarDatos(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const datos = JSON.parse(ev.target.result);
        if (datos.inventario) actualizarInventario(datos.inventario);
        if (datos.ventas) localStorage.setItem("ventas", JSON.stringify(datos.ventas));
        if (datos.gastos) localStorage.setItem("gastos", JSON.stringify(datos.gastos));
        alert("✅ Datos restaurados, recarga la app");
      } catch {
        alert("❌ Archivo inválido");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ color: C.amber, fontSize: 24, marginBottom: 4 }}>📊 Finanzas</h1>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 24 }}>Balance general</p>

      {/* Resumen */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        <div style={{ background: C.greenL, borderRadius: 12, padding: 16 }}>
          <div style={{ color: C.green, fontSize: 12 }}>💰 Total Ventas</div>
          <div style={{ color: C.green, fontSize: 20, fontWeight: 700 }}>${totalVentas.toLocaleString("es-CO")}</div>
        </div>
        <div style={{ background: C.redL, borderRadius: 12, padding: 16 }}>
          <div style={{ color: C.red, fontSize: 12 }}>📤 Total Gastos</div>
          <div style={{ color: C.red, fontSize: 20, fontWeight: 700 }}>${totalGastos.toLocaleString("es-CO")}</div>
        </div>
        <div style={{ background: C.goldL, borderRadius: 12, padding: 16, gridColumn: "span 2" }}>
          <div style={{ color: C.gold, fontSize: 12 }}>📈 Ganancia</div>
          <div style={{ color: C.gold, fontSize: 24, fontWeight: 700 }}>${ganancia.toLocaleString("es-CO")}</div>
        </div>
      </div>

      {/* 1. Editar productos */}
      <h2 style={{ color: C.text, fontSize: 16, marginBottom: 12 }}>⚙️ Editar productos</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {inventario.map(item => (
          <div key={item.id} style={{ background: "white", borderRadius: 12,
            padding: 16, border: `1px solid ${C.border}` }}>
            <div style={{ fontWeight: 600, color: C.text, marginBottom: 10 }}>{item.nombre}</div>
            <div style={{ display: "flex", gap: 10 }}>
              <input type="number" placeholder="Precio" value={item.precio || ""}
                onChange={e => actualizarPrecio(item.id, e.target.value)}
                style={{ flex: 1, padding: 10, borderRadius: 8, border: `1px solid ${C.border}`,
                  fontSize: 14, color: C.text, outline: "none" }} />
              <input type="number" placeholder="Stock" value={item.stock || ""}
                onChange={e => actualizarStock(item.id, e.target.value)}
                style={{ flex: 1, padding: 10, borderRadius: 8, border: `1px solid ${C.border}`,
                  fontSize: 14, color: C.text, outline: "none" }} />
            </div>
          </div>
        ))}
      </div>

      {/* 2. Registrar gasto */}
      <h2 style={{ color: C.text, fontSize: 16, marginBottom: 12 }}>📤 Registrar gasto</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        <div style={{ background: "white", borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 600, color: C.text, marginBottom: 10 }}>🥛 Kéfir</div>
          <GastoProducto producto="Kéfir" agregarGasto={agregarGasto} />
        </div>
        <div style={{ background: "white", borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 600, color: C.text, marginBottom: 10 }}>🥚 Huevos</div>
          <GastoProducto producto="Huevos" agregarGasto={agregarGasto} />
        </div>
      </div>

      {/* 3. Historial de gastos */}
      <h2 style={{ color: C.text, fontSize: 16, marginBottom: 12 }}>📋 Historial de gastos</h2>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 600, color: C.amber, marginBottom: 8 }}>🥛 Kéfir</div>
        {gastos.filter(g => g.producto === "Kéfir").length === 0 ? (
          <p style={{ color: C.muted, fontSize: 13 }}>Sin gastos registrados</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {gastos.filter(g => g.producto === "Kéfir").map((g, i) => (
              <div key={i} style={{ background: "white", borderRadius: 10,
                padding: "10px 14px", border: `1px solid ${C.border}`,
                display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: C.text, fontSize: 14 }}>{g.descripcion}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>
                    {new Date(g.fecha).toLocaleDateString("es-CO")}
                  </div>
                </div>
                <div style={{ color: C.red, fontWeight: 700 }}>${g.monto.toLocaleString("es-CO")}</div>
              </div>
            ))}
            <div style={{ textAlign: "right", color: C.red, fontWeight: 700, fontSize: 13 }}>
              Total: ${gastos.filter(g => g.producto === "Kéfir")
                .reduce((sum, g) => sum + g.monto, 0).toLocaleString("es-CO")}
            </div>
          </div>
        )}
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 600, color: C.amber, marginBottom: 8 }}>🥚 Huevos</div>
        {gastos.filter(g => g.producto === "Huevos").length === 0 ? (
          <p style={{ color: C.muted, fontSize: 13 }}>Sin gastos registrados</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {gastos.filter(g => g.producto === "Huevos").map((g, i) => (
              <div key={i} style={{ background: "white", borderRadius: 10,
                padding: "10px 14px", border: `1px solid ${C.border}`,
                display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: C.text, fontSize: 14 }}>{g.descripcion}</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>
                    {new Date(g.fecha).toLocaleDateString("es-CO")}
                  </div>
                </div>
                <div style={{ color: C.red, fontWeight: 700 }}>${g.monto.toLocaleString("es-CO")}</div>
              </div>
            ))}
            <div style={{ textAlign: "right", color: C.red, fontWeight: 700, fontSize: 13 }}>
              Total: ${gastos.filter(g => g.producto === "Huevos")
                .reduce((sum, g) => sum + g.monto, 0).toLocaleString("es-CO")}
            </div>
          </div>
        )}
      </div>

      {/* 4. Copia de seguridad */}
      <h2 style={{ color: C.text, fontSize: 16, marginBottom: 12 }}>🔒 Copia de seguridad</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 20 }}>
        <button onClick={exportarDatos}
          style={{ width: "100%", padding: 14, background: C.green, color: "white",
            border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700 }}>
          📥 Exportar datos
        </button>
        <label style={{ width: "100%", padding: 14, background: C.amberL, color: C.amber,
          borderRadius: 12, fontSize: 15, fontWeight: 700, textAlign: "center", cursor: "pointer" }}>
          📤 Importar datos
          <input type="file" accept=".json" onChange={importarDatos} style={{ display: "none" }} />
        </label>
      </div>

    </div>
  );
}

function GastoProducto({ producto, agregarGasto }) {
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");

  function registrar() {
    if (!monto || isNaN(monto)) return alert("Escribe un monto válido");
    agregarGasto({
      fecha: new Date().toISOString(),
      monto: Number(monto),
      descripcion: descripcion || producto,
      producto,
    });
    setMonto("");
    setDescripcion("");
    alert(`✅ Gasto de ${producto} registrado`);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <input type="number" placeholder="Monto" value={monto}
        onChange={e => setMonto(e.target.value)}
        style={{ width: "100%", padding: 10, borderRadius: 8,
          border: `1px solid ${C.border}`, fontSize: 14, color: C.text, outline: "none" }} />
      <input placeholder="Descripción (opcional)" value={descripcion}
        onChange={e => setDescripcion(e.target.value)}
        style={{ width: "100%", padding: 10, borderRadius: 8,
          border: `1px solid ${C.border}`, fontSize: 14, color: C.text, outline: "none" }} />
      <button onClick={registrar}
        style={{ width: "100%", padding: 10, background: C.amber, color: "white",
          border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700 }}>
        Registrar Gasto
      </button>
    </div>
  );
}