const form = document.getElementById('form-player');
const lista = document.getElementById('list-players');
const inputId = document.getElementById('player-id');
const inputNombre = document.getElementById('name');
const inputPosicion = document.getElementById('position');
const inputEquipo = document.getElementById('team');

// READ:
let jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];

function guardarEnStorage() {
  localStorage.setItem('jugadores', JSON.stringify(jugadores));
}

function renderizarTabla() {
  lista.innerHTML = '';
  jugadores.forEach((jugador) => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${jugador.nombre}</td>
      <td>${jugador.posicion}</td>
      <td>${jugador.equipo}</td>
      <td>
        <button onclick="editarJugador(${player.id})">Editar</button>
        <button onclick="eliminarJugador(${player.id})">Eliminar</button>
      </td>
    `;
    lista.appendChild(fila);
  });
}

// CREATE & UPDATE:
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = inputId.value;

  const datosJugador = {
    id: id ? Number(id) : Date.now(),
    nombre: inputNombre.value.trim(),
    posicion: inputPosicion.value.trim(),
    equipo: inputEquipo.value.trim()
  };

  if (id) {
    // Actualizar
    jugadores = jugadores.map(j => j.id === Number(id) ? datosJugador : j);
  } else {
    // Crear
    jugadores.push(datosJugador);
  }

  guardarEnStorage();
  renderizarTabla();
  form.reset();
  inputId.value = '';
});

// UPDATE
window.editarJugador = (id) => {
  const jugador = jugadores.find(j => j.id === id);
  if (!jugador) return;

  inputId.value = jugador.id;
  inputNombre.value = jugador.nombre;
  inputPosicion.value = jugador.posicion;
  inputEquipo.value = jugador.equipo;
};

// DELETE:
window.eliminarJugador = (id) => {
  if (!confirm('¿Seguro que quieres eliminar este registro?')) return;
  jugadores = jugadores.filter(j => j.id !== id);
  guardarEnStorage();
  renderizarTabla();
};

// Cargar datos al abrir la página
renderizarTabla();

