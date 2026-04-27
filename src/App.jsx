import { useState } from "react";
import { C } from "./colores";
import { cargar, guardar } from "./storage";

// Pantallas (las crearemos después)
import PantallaInicio from "./pantallas/PantallaInicio";
import PantallaVenta from "./pantallas/PantallaVenta";
import PantallaClientes from "./pantallas/PantallaClientes";
import PantallaFinanzas from "./pantallas/PantallaFinanzas";

const PANTALLAS = ["inicio", "venta", "clientes", "finanzas"];

const ICONOS = {
  inicio:    "🏠",
  venta:     "💰",
  clientes:  "👥",
  finanzas:  "📊",
};

export default function App() {
  const [pantalla, setPantalla] = useState("inicio");

  const [inventario, setInventario] = useState(() =>
    cargar("inventario", [
  { id: 1, nombre: "Kéfir Litro",       precio: 0, stock: 0 },
  { id: 2, nombre: "Kéfir Medio Litro", precio: 0, stock: 0 },
  { id: 3, nombre: "Huevos",            precio: 0, stock: 0 },
  
    ])
  );

  const [ventas, setVentas] = useState(() => cargar("ventas", []));
  const [gastos, setGastos] = useState(() => cargar("gastos", []));
  const [clientes, setClientes] = useState(() => cargar("clientes", []));

  function actualizarInventario(nuevo) {
    setInventario(nuevo);
    guardar("inventario", nuevo);
  }

  function agregarVenta(venta) {
    const nuevas = [...ventas, venta];
    setVentas(nuevas);
    guardar("ventas", nuevas);
  }

  function agregarGasto(gasto) {
    const nuevos = [...gastos, gasto];
    setGastos(nuevos);
    guardar("gastos", nuevos);
  }

  function actualizarClientes(nuevo) {
    setClientes(nuevo);
    guardar("clientes", nuevo);
  }

  const props = {
    inventario, actualizarInventario,
    ventas, agregarVenta,
    gastos, agregarGasto,
    clientes, actualizarClientes,
  };

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", minHeight: "100vh",
      background: C.bg, display: "flex", flexDirection: "column" }}>

      {/* Contenido */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 200 }}>
        {pantalla === "inicio"    && <PantallaInicio    {...props} />}
        {pantalla === "venta"     && <PantallaVenta     {...props} />}
        {pantalla === "clientes"  && <PantallaClientes  {...props} />}
        {pantalla === "finanzas"  && <PantallaFinanzas  {...props} />}
      </div>

      {/* Barra de navegación */}
      <nav style={{ position: "fixed", bottom: 0, left: "50%",
        transform: "translateX(-50%)", width: "100%", maxWidth: 420,
        background: "white", borderTop: `1px solid ${C.border}`,
        display: "flex" }}>
        {PANTALLAS.map(p => (
          <button key={p} onClick={() => setPantalla(p)}
            style={{ flex: 1, padding: "10px 0", border: "none",
              background: pantalla === p ? C.amberL : "white",
              color: pantalla === p ? C.amber : C.muted,
              fontSize: 22, display: "flex", flexDirection: "column",
              alignItems: "center", gap: 2 }}>
            {ICONOS[p]}
            <span style={{ fontSize: 10, textTransform: "capitalize" }}>{p}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}