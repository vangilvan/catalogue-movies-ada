
const show = document.getElementById('show');

//Array de objetos contendo todos os dados dos filmes
let filmes = [
  {
    id: 1,
    nome: "Captain America: Brave New World",
    diretor: "Julius Onah",
    avaliacao: 5.6,  
    lancamento: "2025-02-14",
    duracaoMin: 118,
    streaming: true,             
    poster: "https://lh4.googleusercontent.com/proxy/wlTETMg5RkUOlAQuHOTA6roY5eozRzBnLu-Z_H0VVAckN5GRE3vQEsf5kAgGdZK_Ne_9eaAzzb_s-cEpvW3ZIhM1fFXWEHYU8srJkLg3Equ4qvum6X7H-OtVEZ3mEnR0neg"
  },
  {
    id: 2,
    nome: "A Minecraft Movie",
    diretor: "Jared Hess",
    avaliacao: 5.6,
    lancamento: "2025-04-04",
    duracaoMin: 101,
    streaming: true,
    poster: "https://cdn.ome.lt/MU13gQiDrfaDpD9Ayu57w59-nS4=/fit-in/837x500/smart/uploads/conteudo/fotos/image_8.png"
  },
  {
    id: 3,
    nome: "Superman",
    diretor: "James Gunn",
    avaliacao: 7.3,
    lancamento: "2025-07-11",
    duracaoMin: 129,
    streaming: false,
    poster: "https://s2-gshow.glbimg.com/56ENuNMROH1S-do1PSrtvhYDF7s=/0x0:1080x1921/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2024/B/z/B2erq5SsatSYfOcCvpXA/superman-o-legado.jpg"
  },
  {
    id: 4,
    nome: "The Fantastic Four: First Steps",
    diretor: "Matt Shakman",
    avaliacao: 7.3,
    lancamento: "2025-07-25",
    duracaoMin: 114,
    streaming: false,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV1swqCF07nWswVqXe4gtd05Th7I_JtGwpyw&s"
  },
  {
    id: 5,
    nome: "How to Train Your Dragon",
    diretor: "Dean DeBlois",
    avaliacao: 7.8, 
    lancamento: "2025-06-13",
    duracaoMin: 125,
    streaming: false, 
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNnCXvonUAePsXq5J3pE1PpvXOAYEUQtgD0w&s"
  },
  {
    id: 6,
    nome: "Thunderbolts*",
    diretor: "Jake Schreier",
    avaliacao: 7,  
    lancamento: "2025-05-02", 
    duracaoMin: 127,
    streaming: true,
    poster: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5RADWs1iP7MRdp935uA2W8Gvnga4VX0aKKrQtw5vD1mBObwMzp5BRJDKOu7z6INvbH8nv4549GBuJWOV84sy9g0fUgUaf99_JqiboQ-MUj7P-OZhhGx7tDf81Hq-ZCSG6DODN4B9NNU3VdUxrLEVMDO3EjTj_sQYpDw31o9ZliCRnvGa1TN328w/w1200-h630-p-k-no-nu/IMG_9131.jpeg" 
  }
];
//Função que renderiza o HTML da página, por isso o nome render()
function render() {
  show.innerHTML = ''; // limpa os cards
  for (let filme of filmes) {
    show.innerHTML += `
      <div class="card" style="width: 18rem; border: 1px solid #000; margin: 5px; padding:5px;">
        <button onclick="apagar(${filme.id})">[X]</button>
        <img src="${filme.poster ?? 'https://drive-in-theatre.netlify.app/movieImages/default-movie.png'}" class="card-img-top" style="width:270px;">
        <div class="card-body">
          <h5 class="card-title">${filme.nome}</h5>
          <ul>
            <li><b>Diretor:</b> ${filme.diretor}</li>
            <li><b>Avaliação:</b> ${filme.avaliacao}</li>
            <li><b>Lançamento:</b> ${filme.lancamento}</li>
            <li><b>Duração:</b> ${filme.duracaoMin} min</li>
            <li><b>Streaming:</b> ${filme.streaming ? "Sim" : "Não"}</li>
          </ul>
          <button class="btn btn-outline-primary rounded-pill" onclick="editar(${filme.id})">Editar</button>
        </div>
      </div>`;
    }
}

 //Essa função é responsável pela pesquisa, por meio de um termo ela é capaz de localizar o resultado dentro do array e imprimir no topo da página
 function buscarFilme() {
      const termo = document.getElementById("busca").value.toLowerCase();
      const resultadoDiv = document.getElementById("resultado");

      // filtra os filmes que contenham o termo no nome
      const encontrados = filmes.filter(f => 
        f.nome.toLowerCase().includes(termo)
      );
      if (encontrados.length > 0) {
        resultadoDiv.innerHTML = encontrados.map(f => `
          
          <p>
            <b>${f.nome}</b><br>
            Diretor: ${f.diretor}<br>
            Avaliação: ${f.avaliacao}<br>
            Lançamento: ${f.lancamento}
          </p>
         
        `);
      } else {
        //Aqui é tratamento caso a função não encontre nenhum resultado
        resultadoDiv.innerHTML = "<p>Nenhum filme encontrado.</p>";
      }
    }



// Essa função apaga os itens do array usando o filter(), ela tem um tratamento de confirmação para evitar erros de deleção.
function apagar(id) {
  const apagarDefinitivo = confirm("Tem certeza que quer apagar o Filme?");
  if(apagarDefinitivo){
  filmes = filmes.filter(f => f.id !== id);
  render();
  }
}

// Essa é a função de edição dos itens do catálogo
function editar(id) {
  const filme = filmes.find(f => f.id === id);
  const novoNome = prompt("Novo nome do filme:", filme.nome);
  if (novoNome) filme.nome = novoNome;
  const novoDiretor = prompt("Novo diretor:", filme.diretor);
  if (novoDiretor) filme.diretor = novoDiretor;
  const novaAvaliacao = prompt("Nova avaliação:", filme.avaliacao);
  if (novaAvaliacao) filme.avaliacao = parseFloat(novaAvaliacao);
  const novaData = prompt("Data de Lançamento:", filme.lancamento);
  if(novaData) filme.lancamento = novaData;
  const novaDuracao = prompt("Nova duração (min):", filme.duracaoMin);
  if (novaDuracao) filme.duracaoMin = parseInt(novaDuracao);
  const novoStreaming = confirm("Está disponível em streaming?");
  filme.streaming = novoStreaming;
  const novoPoster = prompt("Novo link do Poster:", filme.poster);
  if(novoPoster) filme.poster = novoPoster;
  render();
}

// Para adicionar novos titulos foi utilizado uma arrow function, uma função anônima que é executada somente quando o botão for clicado
document.getElementById('adicionar').addEventListener('click', () => {
  const nome = prompt("Nome do filme:");
  const diretor = prompt("Diretor:");
  const avaliacao = parseFloat(prompt("Avaliação:"));
  const lancamento = prompt("Digite a data de lançamento (AAAA-MM-DD):");
  const duracaoMin = parseInt(prompt("Duração (min):"));
  const streaming = confirm("Está disponível em streaming?");
  const poster = prompt("Link poster");
   if (nome && diretor && !isNaN(avaliacao) && !isNaN(duracaoMin)) {
    //Aqui é aplicado o método push() para adicionar intens ao array
    filmes.push({ id: Date.now(), nome, diretor, avaliacao, lancamento, duracaoMin, streaming, poster});
    render();
  }
});

// Essa função lista os Filmes com avaliação > 6

function filmesNotaAlta() {
  const avaliacaoTexto = document.getElementById('avaliacaoMaior');
  const lista = filmes.filter(f => f.avaliacao > 6).map(f => f.nome);
  avaliacaoTexto.innerHTML = `
     <h5>Filmes com avaliação > 6:</h5>
     <p>${lista.join("<br>")}</p>`;
}
setInterval(filmesNotaAlta, 1000); //Aqui é determinado o tempo para a função ser atualizada
filmesNotaAlta(); //Chamada da função para que ela inicie junto com a página

// Essa função lista todos os filmes que estão numa plataforma de streaming
function filmesEmStreaming() {
  const streamingTexto = document.getElementById('streamingFilmes');
  const lista = filmes.filter(f => f.streaming).map(f => f.nome);
  streamingTexto.innerHTML = `
  <h5>Filmes em streaming</h5>
   <p>${lista.join("<br>")}</p>`;
  
}
setInterval(filmesEmStreaming, 1000);
filmesEmStreaming();

// Aqui é exibido o filme de maior ou menor duração de acordo com o parâmetro recebido

function filmePorDuracao(tipo) {
  if (filmes.length === 0) return null;
  let filme = filmes[0];
  for (let f of filmes) {
    if (tipo === "maior" && f.duracaoMin > filme.duracaoMin) filme = f;
    if (tipo === "menor" && f.duracaoMin < filme.duracaoMin) filme = f;
  }
  alert(`Filme com ${tipo} duração: ${filme.nome} (${filme.duracaoMin} min)`);
}

// Essa função tira a média de todas as avaliações
function mediaAvaliacoes() {
  const avaliacaoMedia = document.getElementById('mediaDasAvaliacoes');
  //Aqui é tratado se o array estiver vazio
  if (filmes.length === 0) return 0;
  //O reduce() percorre o array e acumula as notas, que são divididas pela quantidado total de filmes
  const media = filmes.reduce((acc, f) => acc + f.avaliacao, 0) / filmes.length;
  avaliacaoMedia.innerHTML = `
  <h5>Média das avaliações:</h5>
   <p>${media.toFixed(2)}</p>`;
}
setInterval(mediaAvaliacoes, 1000);
mediaAvaliacoes()

render();