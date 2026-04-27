export function guardar(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function cargar(key, fallback) {
  const guardado = localStorage.getItem(key);
  return guardado ? JSON.parse(guardado) : fallback;
}