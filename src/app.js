const logs = [
  {
    nome: "Maria Santos",
    avatar: "https://i.pravatar.cc/60?img=8",
    categoria: "Programação",
    tempo: "2 horas atrás",
    titulo: "Sistema de Inventário Implementado",
    descricao:
      "Finalizei a implementação do sistema de inventário do jogo. Agora os jogadores podem coletar, organizar e usar itens de forma intuitiva.",
    horas: 8,
    linhas: 245,
    bugs: 12,
    curtidas: 24,
    comentarios: 8,
  },
  {
    nome: "Carlos Lima",
    avatar: "https://i.pravatar.cc/60?img=10",
    categoria: "Arte 3D",
    tempo: "5 horas atrás",
    titulo: "Modelagem de Personagens Concluída",
    descricao:
      "Terminei a modelagem dos personagens principais. Agora partindo para as animações e rigging.",
    horas: 12,
    linhas: 0,
    bugs: 3,
    curtidas: 19,
    comentarios: 5,
  },
];

window.onload = () => {
  const container = document.getElementById("logs-container");
  const activity = document.getElementById("activity");

  logs.forEach((log) => {
    const div = document.createElement("div");
    div.className = "log";
    div.innerHTML = `
      <div class="log-header">
        <div class="log-info">
          <img src="${log.avatar}" alt="avatar">
          <div class="meta">
            <b>${log.nome}</b><br>
            <small>${log.tempo}</small>
          </div>
        </div>
        <span class="category">${log.categoria}</span>
      </div>

      <h3>${log.titulo}</h3>
      <p>${log.descricao}</p>
      <p>⏱️ ${log.horas}h • 💻 ${log.linhas} linhas • 🐞 ${log.bugs} bugs corrigidos</p>

      <div class="log-footer">
        <div>
          <button class="btn like-btn">👍 ${log.curtidas}</button>
          <button class="btn comment-btn">💬 ${log.comentarios}</button>
        </div>
      </div>

      <div class="comment-box">
        <input type="text" placeholder="Escreva um comentário...">
        <button class="btn">Enviar</button>
      </div>
    `;

    container.appendChild(div);

    const likeBtn = div.querySelector(".like-btn");
    const commentBtn = div.querySelector(".comment-btn");
    const commentBox = div.querySelector(".comment-box");

    likeBtn.addEventListener("click", () => {
      log.curtidas++;
      likeBtn.innerHTML = `👍 ${log.curtidas}`;
    });

    commentBtn.addEventListener("click", () => {
      commentBox.style.display =
        commentBox.style.display === "none" ? "flex" : "none";
    });

    const li = document.createElement("li");
    li.innerHTML = `<img src="${log.avatar}" width="30"> ${log.nome} criou um novo log`;
    activity.appendChild(li);
  });
};
