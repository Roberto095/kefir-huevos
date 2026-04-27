import { useState } from "react";
import { C } from "../colores";

export default function PantallaClientes({ clientes, actualizarClientes }) {
  const [nombre, setNombre] = useState("");
  const [pedido, setPedido] = useState("");
  const [abierto, setAbierto] = useState(false);

  function agregarCliente() {
    if (!nombre.trim()) return alert("Escribe el nombre del cliente");
    const nuevo = {
      id: Date.now(),
      nombre,
      pedido,
    };
    actualizarClientes([...clientes, nuevo]);
    setNombre("");
    setPedido("");
    setAbierto(false);
  }

  function eliminarCliente(id) {
    actualizarClientes(clientes.filter(c => c.id !== id));
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ color: C.amber, fontSize: 24, marginBottom: 4 }}>👥 Clientes</h1>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 24 }}>
        Compradores frecuentes
      </p>

      {/* Botón agregar */}
      <button onClick={() => setAbierto(!abierto)}
        style={{ width: "100%", padding: 14, background: C.amber, color: "white",
          border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
        {abierto ? "✕ Cancelar" : "+ Agregar Cliente"}
      </button>

      {/* Formulario */}
      {abierto && (
        <div style={{ background: "white", borderRadius: 12, padding: 16,
          border: `1px solid ${C.border}`, marginBottom: 16 }}>
          <input placeholder="Nombre del cliente"
            value={nombre} onChange={e => setNombre(e.target.value)}
            style={{ width: "100%", padding: 12, borderRadius: 8,
              border: `1px solid ${C.border}`, marginBottom: 10,
              fontSize: 15, color: C.text, outline: "none" }} />
          <input placeholder="Pedido habitual (ej: 2 kéfir)"
            value={pedido} onChange={e => setPedido(e.target.value)}
            style={{ width: "100%", padding: 12, borderRadius: 8,
              border: `1px solid ${C.border}`, marginBottom: 10,
              fontSize: 15, color: C.text, outline: "none" }} />
          <button onClick={agregarCliente}
            style={{ width: "100%", padding: 12, background: C.green,
              color: "white", border: "none", borderRadius: 8,
              fontSize: 15, fontWeight: 700 }}>
            Guardar
          </button>
        </div>
      )}

      {/* Lista de clientes */}
      {clientes.length === 0 ? (
        <p style={{ color: C.muted, textAlign: "center", marginTop: 40 }}>
          Aún no hay clientes guardados
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {clientes.map(c => (
            <div key={c.id} style={{ background: "white", borderRadius: 12,
              padding: "14px 16px", border: `1px solid ${C.border}`,
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, color: C.text }}>{c.nombre}</div>
                {c.pedido && (
                  <div style={{ color: C.muted, fontSize: 13 }}>📦 {c.pedido}</div>
                )}
              </div>
              <button onClick={() => eliminarCliente(c.id)}
                style={{ background: C.redL, color: C.red, border: "none",
                  borderRadius: 8, padding: "6px 12px", fontSize: 13, fontWeight: 600 }}>
                Borrar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}