function mostrarMensaje() {
alert("Tu PWA está funcionando offline también 🚀");
}
if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('/sw.js').then(reg => {
reg.addEventListener('updatefound', () => {
const newWorker = reg.installing;
newWorker.addEventListener('statechange', () => {
if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
// Aquí es donde lanzas un aviso al usuario
if (confirm("Nueva versión disponible. ¿Deseas actualizar?")) {
window.location.reload();
}
}
});
});
});
}