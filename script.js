let cardContainer = document.querySelector(".card-container");
let searchButton = document.querySelector("#botao-busca");
let searchInput = document.querySelector(".search-container input");
let backToTopButton = document.querySelector("#back-to-top");
let spinnerContainer = document.querySelector(".spinner-container");
let dados = [];
let heroButton = document.querySelector('.hero-button');
let activeTag = null; // Variável para rastrear a tag ativa

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
}

function renderizarCards(dados){
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = ''; 
    if (dados.length === 0) {
        cardContainer.innerHTML = `<p class="sem-resultados">Nenhum resultado encontrado.</p>`;
        return;
    }

    dados.forEach((dado, index) => {
        let article = document.createElement("article");
        // Adiciona um delay para a animação escalonada
        article.style.animationDelay = `${index * 0.05}s`;

        // Cria os botões de tag
        const tagsHtml = dado.tags.map(tag => {
            const isActive = tag === activeTag ? 'active' : '';
            return `<button class="tag-button ${isActive}">${tag}</button>`;
        }).join('');

        article.innerHTML = `
            <img src="${dado.logo}" alt="Logo ${dado.nome}" class="card-logo" onerror="this.style.display='none'">
            <div class="card-content">
                <h2>${dado.nome}</h2>
                <p>${dado.descricao}</p>
                <p>Ano de criação: ${dado.data_criacao}</p>
                <div class="tags-container">${tagsHtml}</div>
                <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
            </div>
        `;

        cardContainer.appendChild(article);
    });

    // Adiciona o evento de clique para cada botão de tag recém-criado
    document.querySelectorAll('.tag-button').forEach(button => {
        button.addEventListener('click', () => filtrarPorTag(button.textContent));
    });
}

function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        const tags = dado.tags.join(' ').toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca) || tags.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function filtrarPorTag(tag) {
    // Se a tag clicada já for a ativa, limpa o filtro. Senão, define como ativa.
    activeTag = activeTag === tag ? null : tag;

    // Coloca a tag no campo de busca para feedback visual
    searchInput.value = tag;
    // Reutiliza a lógica de busca principal
    iniciarBusca();
    // Rola a tela para o topo para ver os resultados
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
// Garante que o script rode após o carregamento do DOM e busca os dados iniciais.
document.addEventListener('DOMContentLoaded', async () => {
    await carregarDados();
    spinnerContainer.classList.add('hidden'); // Esconde o spinner
    renderizarCards(dados); // Exibe todos os cards inicialmente
});
searchButton.addEventListener('click', iniciarBusca);
searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        iniciarBusca();
    }
});

// Lógica para o botão "Voltar ao Topo"
window.addEventListener('scroll', () => {
    // Mostra o botão se a rolagem passar de 300px
    if (window.scrollY > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', () => {
    // Rolagem suave para o topo
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Lógica para o botão "Explorar" da seção hero
heroButton.addEventListener('click', (event) => {
    event.preventDefault(); // Previne o comportamento padrão do link
    const target = document.querySelector(heroButton.getAttribute('href'));
    if (target) {
        // Rola suavemente até a seção de conteúdo principal
        target.scrollIntoView({ behavior: 'smooth' });
    }
});