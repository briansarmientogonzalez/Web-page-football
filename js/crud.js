const form = document.getElementById('form-player');
const list = document.getElementById('list-players');
const inputId = document.getElementById('player-id');
const inputName = document.getElementById('name');
const inputPosition = document.getElementById('position');
const inputTeam = document.getElementById('team');
const btnSave = document.getElementById('btn-save');

// --- BACKGROUND COLOR CHANGER ---
function listenOnGreenButton() {
  const greenButton = document.getElementById('green-button');
  greenButton.addEventListener('click', changeColorToGreen);
}

function changeColorToGreen() {
  console.log('Green button was clicked');
  const crudSection = document.getElementById('crud');
  crudSection.style.backgroundColor = '#1e5631'; // Football pitch green
}

function listenOnBlueButton() {
  const blueButton = document.getElementById('blue-button');
  blueButton.addEventListener('click', changeColorToBlue);
}

function changeColorToBlue() {
  console.log('Blue button was clicked');
  const crudSection = document.getElementById('crud');
  crudSection.style.backgroundColor = '#1b3b6f'; // Stadium blue
}

function listenOnRedButton() {
  const redButton = document.getElementById('red-button');
  redButton.addEventListener('click', changeColorToRed);
}

function changeColorToRed() {
  console.log('Red button was clicked');
  const crudSection = document.getElementById('crud');
  crudSection.style.backgroundColor = '#781d26'; // Crimson red
}

listenOnGreenButton();
listenOnBlueButton();
listenOnRedButton();

// --- CRUD OPERATIONS ---
// READ: Load players from LocalStorage
let players = JSON.parse(localStorage.getItem('players')) || [];

function saveToStorage() {
  localStorage.setItem('players', JSON.stringify(players));
}

function renderTable() {
  list.innerHTML = '';
  players.forEach((player) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${player.name}</td>
      <td>${player.position}</td>
      <td>${player.team}</td>
      <td>
        <button type="button" onclick="editPlayer(${player.id})">Edit</button>
        <button type="button" onclick="deletePlayer(${player.id})">Delete</button>
      </td>
    `;
    list.appendChild(row);
  });
}

// CREATE & UPDATE: Handle form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = inputId.value;

  const playerData = {
    id: id ? Number(id) : Date.now(),
    name: inputName.value.trim(),
    position: inputPosition.value.trim(),
    team: inputTeam.value.trim()
  };

  if (id) {
    players = players.map(p => p.id === Number(id) ? playerData : p);
  } else {
    players.push(playerData);
  }

  saveToStorage();
  renderTable();
  form.reset();
  inputId.value = '';
  btnSave.textContent = 'Save';
});

// UPDATE: Load player data into the form
window.editPlayer = (id) => {
  const player = players.find(p => p.id === id);
  if (!player) return;

  inputId.value = player.id;
  inputName.value = player.name;
  inputPosition.value = player.position;
  inputTeam.value = player.team;
  btnSave.textContent = 'Update';
};

// DELETE: Remove player from the list
window.deletePlayer = (id) => {
  if (!confirm('Are you sure you want to delete this record?')) return;
  players = players.filter(p => p.id !== id);
  saveToStorage();
  renderTable();
};

// Load data when the page opens
renderTable();
