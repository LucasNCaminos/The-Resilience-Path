// Se ejecuta antes de pintar la página para que no parpadee al cambiar de modo.
try { if (localStorage.getItem('tema') === 'claro') document.documentElement.dataset.tema = 'claro'; } catch { /* sin almacenamiento queda el modo oscuro */ }
