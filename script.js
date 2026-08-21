const containerPersonagens = document.getElementById("container-personagens")
const formPersonagem = document.getElementById("form-personagem")
const btnCarregarMais = document.getElementById("btn-carregar-mais")
let paginaAtual = 1
let nomeAtual = ""

btnCarregarMais.addEventListener("click", async e => {
    e.preventDefault()
    paginaAtual++
    const novosPersonagens = await buscarPersonagem(nomeAtual, paginaAtual)
    novosPersonagens.forEach(personagem => {
        criarCardPersonagem(personagem)
    })
})

formPersonagem.addEventListener("submit", async e => {
    e.preventDefault()
    const nomePersonagem = document.getElementById("name").value
    const listaPersonagens = await buscarPersonagem(nomePersonagem)
    nomeAtual = nomePersonagem
    paginaAtual = 1
    containerPersonagens.innerHTML = ""
    if (listaPersonagens.length > 0) {
        listaPersonagens.forEach(personagem => {
            criarCardPersonagem(personagem);
        });
    }
    
})

async function buscarPersonagem(nome = "", pagina = 1) {
    const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${nome}&page=${pagina}`)

    if(response.ok) {
        const informacaoPersonagem = await response.json()
        return informacaoPersonagem.results
    }
    
    return []
}

function criarCardPersonagem(personagem) {

    const statusClasse = personagem.status.toLowerCase();

    let html = `
        <div class="card ${statusClasse}">
            <img src="${personagem.image}" alt="${personagem.name}">
            <h3>${personagem.name}</h3>
            <p><strong>Status:</strong> ${personagem.status}</p>
            <p><strong>Espécie:</strong> ${personagem.species}</p>
        </div>
    `;

    containerPersonagens.innerHTML += html;
}
async function renderizarPagina() {
    const listaPersonagens = await buscarPersonagem()
    listaPersonagens.forEach((personagem) => {
        criarCardPersonagem(personagem)
    })
}

renderizarPagina()