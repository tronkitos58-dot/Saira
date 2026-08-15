// Variables que guardan el estado actual de la calculadora
let pantallaActual = '0';        // Lo que se está escribiendo ahora
let operacionAnterior = '';      // La operación completa que se está armando
let operadorSeleccionado = null; // El operador elegido (+, -, *, /, %)
let reiniciarPantalla = false;   // Bandera para saber si hay que limpiar la pantalla al escribir el próximo número

// Referencias a los elementos del HTML
const pantallaActualEl = document.getElementById('pantalla-actual');
const operacionAnteriorEl = document.getElementById('operacion-anterior');

// Actualiza lo que se ve en pantalla
function actualizarPantalla() {
  pantallaActualEl.textContent = pantallaActual;
  operacionAnteriorEl.textContent = operacionAnterior;
}

// Se ejecuta cuando el usuario presiona un número o el punto decimal
function agregarNumero(numero) {
  // Evita agregar más de un punto decimal
  if (numero === '.' && pantallaActual.includes('.')) return;

  // Si se acaba de calcular un resultado, empieza un número nuevo
  if (reiniciarPantalla) {
    pantallaActual = '';
    reiniciarPantalla = false;
  }

  // Si la pantalla muestra "0", lo reemplaza en vez de concatenar
  if (pantallaActual === '0' && numero !== '.') {
    pantallaActual = numero;
  } else {
    pantallaActual += numero;
  }

  actualizarPantalla();
}

// Se ejecuta cuando el usuario presiona un operador (+, -, ×, ÷, %)
function agregarOperador(operador) {
  // Si ya había una operación pendiente, la calcula primero (permite encadenar operaciones)
  if (operadorSeleccionado !== null) {
    calcularResultado();
  }

  operadorSeleccionado = operador;
  operacionAnterior = `${pantallaActual} ${simboloVisual(operador)}`;
  reiniciarPantalla = true;
  actualizarPantalla();
}

// Convierte el operador interno a un símbolo más bonito para mostrar
function simboloVisual(operador) {
  const simbolos = { '+': '+', '-': '−', '*': '×', '/': '÷', '%': '%' };
  return simbolos[operador] || operador;
}

// Realiza el cálculo final cuando se presiona "="
function calcularResultado() {
  if (operadorSeleccionado === null) return;

  const numeroAnterior = parseFloat(operacionAnterior);
  const numeroActual = parseFloat(pantallaActual);
  let resultado;

  switch (operadorSeleccionado) {
    case '+':
      resultado = numeroAnterior + numeroActual;
      break;
    case '-':
      resultado = numeroAnterior - numeroActual;
      break;
    case '*':
      resultado = numeroAnterior * numeroActual;
      break;
    case '/':
      resultado = numeroActual === 0 ? 'Error' : numeroAnterior / numeroActual;
      break;
    case '%':
      resultado = numeroAnterior % numeroActual;
      break;
    default:
      return;
  }

  // Redondea a 8 decimales para evitar errores de coma flotante (ej: 0.1 + 0.2)
  if (typeof resultado === 'number') {
    resultado = Math.round(resultado * 100000000) / 100000000;
  }

  operacionAnterior = '';
  pantallaActual = resultado.toString();
  operadorSeleccionado = null;
  reiniciarPantalla = true;

  actualizarPantalla();
}

// Borra todo y regresa la calculadora a su estado inicial
function limpiarTodo() {
  pantallaActual = '0';
  operacionAnterior = '';
  operadorSeleccionado = null;
  reiniciarPantalla = false;
  actualizarPantalla();
}

// Borra el último caracter ingresado
function borrarUltimo() {
  if (pantallaActual.length === 1) {
    pantallaActual = '0';
  } else {
    pantallaActual = pantallaActual.slice(0, -1);
  }
  actualizarPantalla();
}

// Permite usar el teclado físico además de los botones en pantalla
document.addEventListener('keydown', (evento) => {
  if (evento.key >= '0' && evento.key <= '9') agregarNumero(evento.key);
  if (evento.key === '.') agregarNumero('.');
  if (evento.key === '+') agregarOperador('+');
  if (evento.key === '-') agregarOperador('-');
  if (evento.key === '*') agregarOperador('*');
  if (evento.key === '/') agregarOperador('/');
  if (evento.key === 'Enter' || evento.key === '=') calcularResultado();
  if (evento.key === 'Backspace') borrarUltimo();
  if (evento.key === 'Escape') limpiarTodo();
});
