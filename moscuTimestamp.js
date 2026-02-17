const timestamp = 1000;
const fecha = new Date(timestamp);

const opciones = {
    timeZone: 'Europe/Moscow',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
};

const fechaMoscu = fecha.toLocaleString('es-ES', opciones);

console.log('Timestamp:', timestamp);
console.log('Fecha y hora en Moscú:', fechaMoscu);
