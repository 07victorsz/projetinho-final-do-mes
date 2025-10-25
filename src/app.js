let logs = JSON.parse(localStorage.getItem("logs")) || [];
const logsContainer = document.getElementById("logs-container");
const statsLogs = document.getElementById("stats-logs");
const statsBugs = document.getElementById("stats-bugs");
const statsHours = document.getElementById("stats-hours");
const activityList = document.getElementById("activity");
const filtersCheckboxes = document.querySelectorAll(".filter");
const newLogBtn = document.getElementById("new-log-btn");

// Perfil
const profileModal = document.getElementById("profile-modal");
const editName = document.getElementById("edit-name");
const editRole = document.getElementById("edit-role");
const editAvatar = document.getElementById("edit-avatar");
const saveProfile = document.getElementById("save-profile");
const closeModal = document.getElementById("close-modal");
const profileAvatar = document.getElementById("profile-avatar");
const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");
const userAvatarBtn = document.getElementById("userAvatarBtn");

let profile = JSON.parse(localStorage.getItem("profile")) || {
  name: "João Silva",
  role: "Game Developer",
  avatar: "https://i.pravatar.cc/80?img=3"
};

// Filtros
let selectedFilters = new Set(["Programação", "Arte 3D", "Sound Design"]);

// === Atualiza estatísticas ===
function updateStats() {
  statsLogs.textContent = logs.length;
  const bugsCount = logs.reduce((acc, l) => acc + l.bugs, 0);
  statsBugs.textContent = bugsCount;
  statsHours.textContent = logs.reduce((acc, l) => acc + l.horas, 0) + "h";
}

// === Renderiza logs ===
function renderLogs() {
  logsContainer.innerHTML = "";
  const filtered = logs.filter(l => selectedFilters.has(l.categoria));
  if (filtered.length === 0) {
    logsContainer.innerHTML = "<p>Nenhum log encontrado.</p>";
    return;
  }

  filtered.forEach(log => {
    const el = document.createElement("div");
    el.className = "log";
    el.innerHTML = `
      <div class="log-header">
        <div class="log-info">
          <img src="${log.avatar}" alt="avatar">
          <div><b>${log.nome}</b><br><small>${log.data}</small></div>
        </div>
        <div class="category">${log.categoria}</div>
      </div>
      <h3>${log.titulo}</h3>
      <p>${log.descricao}</p>
      <p>⏱️ ${log.horas}h • 💻 ${log.linhas} linhas • 🐞 ${log.bugs} bugs corrigidos</p>
      <div class="log-footer">
        <button class="btn like-btn" data-id="${log.id}">👍 ${log.likes}</button>
        <button class="btn comment-toggle" data-id="${log.id}">💬 ${log.comentarios.length}</button>
      </div>
      <div class="comments-section" id="comments-${log.id}" style="display:none;">
        <div class="comments-list">
          ${log.comentarios.map(c=>`<p class="comment">💬 ${c}</p>`).join("")}
        </div>
        <div class="comment-box">
          <input type="text" placeholder="Escreva um comentário..." id="input-${log.id}">
          <button class="btn send-comment" data-id="${log.id}">Enviar</button>
        </div>
      </div>
    `;
    logsContainer.appendChild(el);
  });

  addListeners();
}

// === Adiciona eventos nos logs ===
function addListeners() {
  document.querySelectorAll(".like-btn").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      const log = logs.find(l => l.id == id);
      log.likes++;
      saveLogs();
      renderLogs();
      addActivity(`Curtiu o log "${log.titulo}"`);
    };
  });

  document.querySelectorAll(".comment-toggle").forEach(btn => {
    btn.onclick = () => {
      const section = document.getElementById(`comments-${btn.dataset.id}`);
      section.style.display = section.style.display === "none" ? "block" : "none";
    };
  });

  document.querySelectorAll(".send-comment").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      const input = document.getElementById(`input-${id}`);
      const text = input.value.trim();
      if (!text) return;
      const log = logs.find(l => l.id == id);
      log.comentarios.push(text);
      saveLogs();
      renderLogs();
      addActivity(`Comentou no log "${log.titulo}"`);
    };
  });
}

// === Criação de novo log ===
newLogBtn.onclick = () => {
  const categoria = prompt("Categoria (Programação, Arte 3D, Sound Design):");
  if (!["Programação", "Arte 3D", "Sound Design"].includes(categoria)) return alert("Categoria inválida!");
  const titulo = prompt("Título do log:");
  const descricao = prompt("Descrição:");
  const horas = parseInt(prompt("Horas trabalhadas:")) || 0;
  const linhas = parseInt(prompt("Linhas de código:")) || 0;
  const bugs = parseInt(prompt("Bugs corrigidos:")) || 0;

  const log = {
    id: Date.now(),
    nome: profile.name,
    avatar: profile.avatar,
    categoria,
    titulo,
    descricao,
    horas,
    linhas,
    bugs,
    likes: 0,
    comentarios: [],
    data: new Date().toLocaleString()
  };
  logs.unshift(log);
  saveLogs();
  renderLogs();
  updateStats();
  addActivity(`Criou um novo log: "${titulo}"`);
};

// === Atividade recente ===
function addActivity(text) {
  const li = document.createElement("li");
  li.textContent = `${new Date().toLocaleTimeString()} - ${text}`;
  activityList.prepend(li);
}

// === Salvar no localStorage ===
function saveLogs() {
  localStorage.setItem("logs", JSON.stringify(logs));
}
function saveProfile() {
  localStorage.setItem("profile", JSON.stringify(profile));
}

// === Filtros ===
filtersCheckboxes.forEach(cb => {
  cb.onchange = () => {
    selectedFilters = new Set(Array.from(filtersCheckboxes).filter(c => c.checked).map(c => c.value));
    renderLogs();
  };
});

// === Perfil ===
function loadProfile() {
  profileName.textContent = profile.name;
  profileRole.textContent = profile.role;
  profileAvatar.src = profile.avatar;
  userAvatarBtn.src = profile.avatar;
}
loadProfile();

// Abrir modal
profileAvatar.onclick = () => openProfileModal();
userAvatarBtn.onclick = () => openProfileModal();

function openProfileModal() {
  profileModal.classList.remove("hidden");
  editName.value = profile.name;
  editRole.value = profile.role;
  editAvatar.value = profile.avatar;
}

// Salvar perfil
saveProfile.onclick = () => {
  profile.name = editName.value.trim() || profile.name;
  profile.role = editRole.value.trim() || profile.role;
  profile.avatar = editAvatar.value.trim() || profile.avatar;
  saveProfile();
  loadProfile();
  profileModal.classList.add("hidden");
};

// Fechar modal
closeModal.onclick = () => profileModal.classList.add("hidden");

// === Navegação SPA ===
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    sections.forEach(sec => sec.classList.add("hidden"));
    document.getElementById(link.dataset.section).classList.remove("hidden");
  };
});

// === Inicialização ===
renderLogs();
updateStats();
