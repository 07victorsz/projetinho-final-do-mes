const logs = [
  {
    nome: "victor lindo",
    avatar: "../img/image.png",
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
    nome: "victor lindo",
    avatar: "../img/image.png",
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

const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

const dbConfig = {
  host: 'localhost',
  user: 'seu_usuario',
  password: 'sua_senha',
  database: 'senai',
};

app.delete('/curtir/:userId/:logId', async (req, res) => {
  const { userId, logId } = req.params;

  let connection;

  try {
    connection = await mysql.createConnection(dbConfig);

    // Deleta a curtida com base no user_id e log_id
    const [result] = await connection.execute(
      'DELETE FROM `like` WHERE user_id = ? AND log_id = ?',
      [userId, logId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Curtir não encontrada para este usuário e log.' });
    }

    res.status(200).json({ message: 'Curtir deletada com sucesso!' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar a curtida.', error: error.message });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});
  
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
logs.forEach((log, index) => {
  const div = document.createElement("div");
  div.className = "log";
  div.innerHTML = `
    <div class="log-header">
      <div class="log-info">
        <img src="../img/image.png=${log.usuario}" alt="avatar" style="border-radius:50%; width:45px; height:45px; margin-right:10px;">
        <div>
          <strong>${log.usuario}</strong><br>
          <small>${log.data}</small>
        </div>
      </div>
      <span class="category">${log.categoria}</span>
    </div>
    <h3>${log.titulo}</h3>
    <p>${log.descricao}</p>

    <!-- Área de comentários -->
    <div class="comentarios-container" id="comentarios-${index}" style="margin-top:15px; border-top:1px solid #ddd; padding-top:10px;">
      <form class="comentario-form" data-index="${index}" style="display:flex; gap:8px; margin-bottom:10px;">
        <input type="text" placeholder="Escreva um comentário..." required style="flex:1; padding:6px 10px; border-radius:6px; border:1px solid #ccc;">
        <button type="submit" style="background:#28a745; color:white; border:none; padding:6px 12px; border-radius:6px; cursor:pointer;">Enviar</button>
      </form>
      <div class="comentarios-lista" id="comentarios-lista-${index}"></div>
    </div>
  `;
  logsContainer.appendChild(div);

  // Carregar comentários deste log
  const comentarios = JSON.parse(localStorage.getItem("comentarios") || "[]");
  const comentariosDoLog = comentarios.filter(c => c.logIndex === index);
  const comentariosLista = div.querySelector(`#comentarios-lista-${index}`);
  comentariosDoLog.forEach(c => {
    

    // Botão excluir comentário
    cDiv.querySelector(".excluir-comentario").onclick = () => {
      const indexComentario = comentarios.findIndex(item => item.id === c.id);
      comentarios.splice(indexComentario, 1);
      localStorage.setItem("comentarios", JSON.stringify(comentarios));
      carregarLogs(); // recarrega tudo
      
    };
  });

  // Evento de envio de comentário
  const formComentario = div.querySelector(".comentario-form");
  formComentario.addEventListener("submit", e => {
    e.preventDefault();
    const input = formComentario.querySelector("input");
    const texto = input.value.trim();
    if (!texto) return;

    const usuarioLogado = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    const novoComentario = {
      id: Date.now(), // ID único
      logIndex: index,
      usuario: usuarioLogado.usuario || "Anônimo",
      texto
    };

    const todosComentarios = JSON.parse(localStorage.getItem("comentarios") || "[]");
    todosComentarios.push(novoComentario);
    localStorage.setItem("comentarios", JSON.stringify(todosComentarios));
    input.value = "";
    carregarLogs(); // recarrega tudo
  });
});
// Seleciona os links da navbar e a área principal
const navLinks1= document.querySelectorAll("header nav a");
const feed2 = document.querySelector(".feed");

// Função para mudar o conteúdo da feed
function mudarFeed(secao) {
  feed.innerHTML = ""; // limpa o conteúdo atual

  switch (secao) {
    case "Dashboard":
      feed.innerHTML = "<h2>Bem-vindo ao Dashboard!</h2><p>Veja seus logs recentes abaixo.</p>";
      renderLogs(); // renderiza os logs novamente
      break;
    case "Projetos":
      feed.innerHTML = "<h2>Projetos</h2><p>Aqui você pode ver todos os seus projetos em andamento.</p>";
      break;
    case "Comunidade":
      feed.innerHTML = "<h2>Comunidade</h2><p>Veja posts e interaja com outros desenvolvedores.</p>";
      break;
    case "Recursos":
      feed.innerHTML = "<h2>Recursos</h2><p>Acesse tutoriais, ferramentas e materiais úteis.</p>";
      break;
    default:
      feed.innerHTML = "<h2>Seção não encontrada</h2>";
  }
}

// Adiciona evento de clique a cada link
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault(); // previne o comportamento padrão do <a>
    mudarFeed(link.textContent); // muda o feed de acordo com o texto do link
  });
});

// Inicializa com Dashboard
window.onload = () => {
  mudarFeed("Dashboard");
};
// Seleciona os links da navbar e o feed
const navLinks = document.querySelectorAll("header nav a");
const feed = document.querySelector(".feed");

// Cria a mini barra (modal lateral)
const miniBar = document.createElement("div");
miniBar.className = "mini-bar";
miniBar.style.cssText = `
  position: absolute;
  right: 20px;
  top: 60px;
  width: 300px;
  background: #fff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  display: none;
  z-index: 100;
`;
document.body.appendChild(miniBar);

// Função para abrir a mini barra
function abrirMiniBar(secao) {
  let conteudo = "";
  switch (secao) {
    case "Projetos":
      conteudo = `
        <h3>Meus Projetos</h3>
        <ul>
          <li>Jogo Plataforma 2D</li>
          <li>App DevHub</li>
          <li>Portfolio Online</li>
        </ul>`;
      break;
    case "Comunidade":
      conteudo = `
        <h3>Posts da Comunidade</h3>
        <ul>
          <li>Maria: Como resolver bug no Unity?</li>
          <li>Carlos: Novos assets gratuitos!</li>
        </ul>`;
      break;
    case "Recursos":
      conteudo = `
        <h3>Recursos</h3>
        <ul>
          <li>Tutoriais de Game Dev</li>
          <li>Plugins Úteis</li>
          <li>Ferramentas Grátis</li>
        </ul>`;
      break;
    default:
      conteudo = "<p>Seção não encontrada</p>";
  }

  miniBar.innerHTML = `
    <button id="fecharMiniBar" style="float:right; background:#dc3545; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">X</button>
    ${conteudo}
  `;
  miniBar.style.display = "block";

  document.getElementById("fecharMiniBar").onclick = () => {
    miniBar.style.display = "none";
  };
}

// Adiciona eventos aos links
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    abrirMiniBar(link.textContent);
  });
});

const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
const userAvatar = document.getElementById("userAvatarInitial");

if(loggedUser.usuario){
  userAvatar.textContent = loggedUser.usuario.charAt(0).toUpperCase();
} else {
  userAvatar.textContent = "v"; // letra padrão se não estiver logado
}
const logsPorPagina = 5;
let paginaLogs = 1;

const logAnterior = document.getElementById("logAnterior");
const logProximo = document.getElementById("logProximo");
const paginaLogAtual = document.getElementById("paginaLogAtual");

function carregarLogs() {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  logsContainer.innerHTML = "";

  if (logs.length === 0) {
    logsContainer.innerHTML = "<p>Nenhum log criado ainda.</p>";
    paginaLogAtual.textContent = "0";
    return;
  }

  const inicio = (paginaLogs - 1) * logsPorPagina;
  const fim = inicio + logsPorPagina;
  const logsPaginados = logs.slice(inicio, fim);

  logsPaginados.forEach((log) => {
    const div = document.createElement("div");
    div.className = "log";
    div.innerHTML = `
      <div class="log-header">
        <div class="log-info">
          <img src="../img/image.png=${log.usuario}" alt="avatar">
          <div>
            <strong>${log.usuario}</strong><br>
            <small>${log.data}</small>
          </div>
        </div>
        <span class="category">${log.categoria}</span>
      </div>
      <h3>${log.titulo}</h3>
      <p>${log.descricao}</p>
    `;
    logsContainer.appendChild(div);
  });

  paginaLogAtual.textContent = paginaLogs;

  logAnterior.disabled = paginaLogs === 1;
  logProximo.disabled = fim >= logs.length;
}

// Eventos dos botões
logAnterior.onclick = () => {
  if (paginaLogs > 1) {
    paginaLogs--;
    carregarLogs();
  }
};

logProximo.onclick = () => {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  if (paginaLogs * logsPorPagina < logs.length) {
    paginaLogs++;
    carregarLogs();
  }
};
  


  