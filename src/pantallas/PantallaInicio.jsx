import { C } from "../colores";

export default function PantallaInicio({ inventario, ventas, gastos }) {

  const ahora = new Date();
  const mesActual = ahora.getMonth();
  const añoActual = ahora.getFullYear();

  const ventasMes = ventas.filter(v => {
    const f = new Date(v.fecha);
    return f.getMonth() === mesActual && f.getFullYear() === añoActual;
  });

  const gastosMes = gastos.filter(g => {
    const f = new Date(g.fecha);
    return f.getMonth() === mesActual && f.getFullYear() === añoActual;
  });

  const totalVentas = ventasMes.reduce((sum, v) => sum + v.total, 0);
  const totalGastos = gastosMes.reduce((sum, g) => sum + g.monto, 0);
  const ganancia = totalVentas - totalGastos;

  return (
    <div style={{ padding: 20 }}>

      {/* Encabezado */}
      <h1 style={{ color: C.amber, fontSize: 24, marginBottom: 4 }}>
        🥛🥚 Kéfir y Huevos
      </h1>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 24 }}>
        Resumen del mes
      </p>

      {/* Tarjetas de resumen */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        <Tarjeta titulo="💰 Ventas"    valor={totalVentas}       color={C.greenL} texto={C.green} />
        <Tarjeta titulo="📤 Gastos"    valor={totalGastos}       color={C.redL}   texto={C.red}   />
        <Tarjeta titulo="📈 Ganancia"  valor={ganancia}          color={C.goldL}  texto={C.gold}  />
        <Tarjeta titulo="🛒 Ventas mes" valor={ventasMes.length} color={C.amberL} texto={C.amber} sinDolar />
      </div>

      {/* Inventario */}
      <h2 style={{ color: C.text, fontSize: 16, marginBottom: 12 }}>
        📦 Inventario actual
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {inventario.map(item => (
          <div key={item.id} style={{ background: "white", borderRadius: 12,
            padding: "14px 16px", border: `1px solid ${C.border}`,
            display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: C.text, fontWeight: 600 }}>{item.nombre}</span>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: C.amber, fontWeight: 700 }}>{item.stock} uds</div>
              <div style={{ color: C.muted, fontSize: 12 }}>${item.precio.toLocaleString("es-CO")} c/u</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

function Tarjeta({ titulo, valor, color, texto, sinDolar }) {
  return (
    <div style={{ background: color, borderRadius: 12, padding: "14px 16px" }}>
      <div style={{ color: texto, fontSize: 12, marginBottom: 4 }}>{titulo}</div>
      <div style={{ color: texto, fontSize: 22, fontWeight: 700 }}>
        {sinDolar ? valor : `$${valor.toLocaleString("es-CO")}`}
      </div>
    </div>
  );
}