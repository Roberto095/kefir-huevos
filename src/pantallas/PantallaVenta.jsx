import { useState } from "react";
import { C } from "../colores";

export default function PantallaVenta({ inventario, actualizarInventario, agregarVenta }) {
  const [cantidades, setCantidades] = useState({});

  function cambiarCantidad(id, valor) {
    setCantidades(prev => ({ ...prev, [id]: Number(valor) }));
  }

  const total = inventario.reduce((sum, item) => {
    return sum + (cantidades[item.id] || 0) * item.precio;
  }, 0);

  function confirmarVenta() {
    const items = inventario.filter(i => cantidades[i.id] > 0);
    if (items.length === 0) return alert("Selecciona al menos un producto");

    // Descontar del inventario
    const nuevoInventario = inventario.map(item => ({
      ...item,
      stock: item.stock - (cantidades[item.id] || 0),
    }));
    actualizarInventario(nuevoInventario);

    // Guardar la venta
    agregarVenta({
      fecha: new Date().toISOString(),
      items: items.map(i => ({ nombre: i.nombre, cantidad: cantidades[i.id], precio: i.precio })),
      total,
    });

    setCantidades({});
    alert("✅ Venta registrada");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ color: C.amber, fontSize: 24, marginBottom: 4 }}>💰 Nueva Venta</h1>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 24 }}>Selecciona los productos</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {inventario.map(item => (
          <div key={item.id} style={{ background: "white", borderRadius: 12,
            padding: "16px", border: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontWeight: 600, color: C.text }}>{item.nombre}</span>
              <span style={{ color: C.muted, fontSize: 13 }}>Stock: {item.stock}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => cambiarCantidad(item.id, Math.max(0, (cantidades[item.id] || 0) - 1))}
                style={{ width: 36, height: 36, borderRadius: "50%", border: "none",
                  background: C.amberL, color: C.amber, fontSize: 20, fontWeight: 700 }}>−</button>
              <span style={{ fontSize: 20, fontWeight: 700, color: C.text, minWidth: 24, textAlign: "center" }}>
                {cantidades[item.id] || 0}
              </span>
              <button onClick={() => cambiarCantidad(item.id, Math.min(item.stock, (cantidades[item.id] || 0) + 1))}
                style={{ width: 36, height: 36, borderRadius: "50%", border: "none",
                  background: C.amberL, color: C.amber, fontSize: 20, fontWeight: 700 }}>+</button>
              <span style={{ marginLeft: "auto", color: C.green, fontWeight: 700 }}>
                ${((cantidades[item.id] || 0) * item.precio).toLocaleString("es-CO")}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Total y botón */}
      <div style={{ background: C.greenL, borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: C.green, fontWeight: 600 }}>Total</span>
          <span style={{ color: C.green, fontSize: 24, fontWeight: 700 }}>${total.toLocaleString("es-CO")}</span>
        </div>
      </div>

      <button onClick={confirmarVenta}
        style={{ width: "100%", padding: 16, background: C.green, color: "white",
          border: "none", borderRadius: 12, fontSize: 16, fontWeight: 700 }}>
        ✅ Confirmar Venta
      </button>
    </div>
  );
}