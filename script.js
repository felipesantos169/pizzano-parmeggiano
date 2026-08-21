const containerPersonagens = document.getElementById("container-personagens")
const formPersonagem = document.getElementById("form-personagem")
const btnCarregarMais = document.getElementById("btn-carregar-mais")
const input = document.getElementById("name")
let paginaAtual = 1
let nomeAtual = ""
let temporizador

btnCarregarMais.addEventListener("click", async e => {
    e.preventDefault()
    paginaAtual++
    const novosPersonagens = await buscarPersonagem(nomeAtual, paginaAtual)
    novosPersonagens.forEach(personagem => {
        criarCardPersonagem(personagem)
    })
})

input.addEventListener("input", () => {
    clearTimeout(temporizador)

    temporizador = setTimeout(async () => {
        const nomePersonagem = input.value
        
        const listaPersonagens = await buscarPersonagem(nomePersonagem)
        nomeAtual = nomePersonagem
        paginaAtual = 1
        containerPersonagens.innerHTML = ""

        if (listaPersonagens.length > 0) {
            listaPersonagens.forEach(personagem => {
                criarCardPersonagem(personagem)
            });
        }
    }, 500) 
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