// Produtos do cardápio
const produtos = [
    {
        id: 1,
        categoria: "pratos",
        nome: "Carne de sol com baião",
        descricao: "Carne de sol, baião de dois e macaxeira.",
        preco: 34.90,
        imagem: "img/prato principal.png"
    },
    {
        id: 2,
        categoria: "pratos",
        nome: "Lombo assado",
        descricao: "Lombo suíno assado com acompanhamentos.",
        preco: 32.90,
        imagem: "img/Lombo assado.png"
    },
    {
        id: 3,
        categoria: "pratos",
        nome: "Escondidinho de carne de sol",
        descricao: "Purê de macaxeira com carne de sol.",
        preco: 29.90,
        imagem: "img/prato principal.png"
    },
    {
        id: 4,
        categoria: "lanches",
        nome: "Tapioca recheada",
        descricao: "Tapioca com recheio de queijo coalho.",
        preco: 14.90,
        imagem: "img/lanches.png"
    },
    {
        id: 5,
        categoria: "lanches",
        nome: "Cuscuz nordestino",
        descricao: "Cuscuz tradicional com manteiga.",
        preco: 12.90,
        imagem: "img/lanches.png"
    },
    {
        id: 6,
        categoria: "lanches",
        nome: "Tapioca com carne de sol",
        descricao: "Tapioca recheada com carne de sol.",
        preco: 18.90,
        imagem: "img/lanches.png"
    },
    {
        id: 7,
        categoria: "porcoes",
        nome: "Macaxeira frita",
        descricao: "Porção de macaxeira dourada e crocante.",
        preco: 19.90,
        imagem: "img/porções.png"
    },
    {
        id: 8,
        categoria: "porcoes",
        nome: "Queijo coalho",
        descricao: "Queijo coalho grelhado.",
        preco: 16.90,
        imagem: "img/porções.png"
    },
    {
        id: 9,
        categoria: "porcoes",
        nome: "Porção mista",
        descricao: "Macaxeira frita e queijo coalho.",
        preco: 29.90,
        imagem: "img/porções.png"
    },
    {
        id: 10,
        categoria: "bebidas",
        nome: "Suco de caju",
        descricao: "Suco natural de caju, 300 ml.",
        preco: 8.00,
        imagem: "img/bebidas.png"
    },
    {
        id: 11,
        categoria: "bebidas",
        nome: "Suco de acerola",
        descricao: "Suco natural de acerola, 300 ml.",
        preco: 8.00,
        imagem: "img/bebidas.png"
    },
    {
        id: 12,
        categoria: "bebidas",
        nome: "Suco de maracujá",
        descricao: "Suco natural de maracujá, 300 ml.",
        preco: 9.00,
        imagem: "img/bebidas.png"
    },
    {
        id: 13,
        categoria: "sobremesas",
        nome: "Bolo de rolo",
        descricao: "Bolo tradicional com recheio de goiabada.",
        preco: 12.00,
        imagem: "img/sobremesas.png"
    },
    {
        id: 14,
        categoria: "sobremesas",
        nome: "Cartola",
        descricao: "Banana, queijo, açúcar e canela.",
        preco: 14.00,
        imagem: "img/sobremesas.png"
    },
    {
        id: 15,
        categoria: "sobremesas",
        nome: "Cocada",
        descricao: "Doce tradicional de coco.",
        preco: 8.00,
        imagem: "img/sobremesas.png"
    },
    {
        id: 16,
        categoria: "combos",
        nome: "Combo de lombo",
        descricao: "Lombo assado, acompanhamentos e suco.",
        preco: 42.90,
        imagem: "img/Lombo assado.png"
    },
    {
        id: 17,
        categoria: "combos",
        nome: "Combo carne de sol",
        descricao: "Carne de sol, baião, macaxeira e suco.",
        preco: 44.90,
        imagem: "img/prato principal.png"
    },
    {
        id: 18,
        categoria: "combos",
        nome: "Combo regional",
        descricao: "Cuscuz, queijo coalho e suco natural.",
        preco: 36.90,
        imagem: "img/lanches.png"
    }
];

// Elementos do cardápio
const areaCategorias = document.querySelector(".categorias");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinho = document.getElementById("total");
const botaoSacola = document.querySelector(".btn-sacola");

const conteudoCategorias = areaCategorias.innerHTML;
const conteudoCarrinhoVazio = itensCarrinho.innerHTML;

const categorias = [
    "pratos",
    "lanches",
    "porcoes",
    "bebidas",
    "sobremesas",
    "combos"
];

const nomesCategorias = {
    pratos: "Pratos principais",
    lanches: "Lanches regionais",
    porcoes: "Porções",
    bebidas: "Bebidas",
    sobremesas: "Sobremesas",
    combos: "Combos"
};

// Recuperar carrinho salvo
let carrinho = [];

try {
    const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");

    if (Array.isArray(dados)) {
        carrinho = dados.filter(item =>
            item &&
            produtos.some(produto => produto.id === item.id) &&
            Number.isInteger(item.quantidade) &&
            item.quantidade > 0
        );
    }
} catch {
    carrinho = [];
}

// Formatar valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Configurar os botões das categorias
function configurarCategorias() {
    const botoes = areaCategorias.querySelectorAll(".categoria button");

    botoes.forEach((botao, indice) => {
        botao.addEventListener("click", () => {
            mostrarProdutos(categorias[indice]);
        });
    });
}

// Mostrar os produtos da categoria
function mostrarProdutos(categoria) {
    const lista = produtos.filter(
        produto => produto.categoria === categoria
    );

    areaCategorias.innerHTML = `
        <div class="topo-produtos">
            <button type="button" class="btn-voltar" id="voltar-categorias">
                &larr; Voltar ao cardápio
            </button>
            <h3>${nomesCategorias[categoria]}</h3>
        </div>
    `;

    lista.forEach(produto => {
        areaCategorias.innerHTML += `
            <article class="categoria produto">
                <img src="${produto.imagem}" alt="">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <strong class="preco-produto">
                    ${formatarPreco(produto.preco)}
                </strong>
                <button type="button" data-produto="${produto.id}">
                    Adicionar ao carrinho
                </button>
            </article>
        `;
    });

    areaCategorias.innerHTML += `
        <p class="aviso-imagens">
            Imagens meramente ilustrativas, geradas por inteligência artificial.
        </p>
    `;

    document.getElementById("voltar-categorias")
        .addEventListener("click", voltarCategorias);

    areaCategorias.querySelectorAll("[data-produto]")
        .forEach(botao => {
            botao.addEventListener("click", () => {
                adicionarProduto(Number(botao.dataset.produto));
            });
        });
}

// Voltar às categorias
function voltarCategorias() {
    areaCategorias.innerHTML = conteudoCategorias;
    configurarCategorias();
}

// Adicionar produto
function adicionarProduto(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const existente = carrinho.find(item => item.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            id: id,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

// Diminuir quantidade
function diminuirProduto(id) {
    const item = carrinho.find(produto => produto.id === id);

    if (item) {
        item.quantidade--;

        if (item.quantidade <= 0) {
            removerProduto(id);
            return;
        }
    }

    atualizarCarrinho();
}

// Remover produto
function removerProduto(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    atualizarCarrinho();
}

// Calcular subtotal
function calcularTotal() {
    return carrinho.reduce((total, item) => {
        const produto = produtos.find(p => p.id === item.id);

        return total +
            Math.round(produto.preco * 100) * item.quantidade;
    }, 0) / 100;
}

// Elementos da sacola mobile
const sacolaMobile = document.getElementById("sacola-mobile");
const quantidadeMobile = document.getElementById("quantidade-mobile");
const totalMobile = document.getElementById("total-mobile");

// Criar a janela da sacola
const janelaSacola = document.createElement("dialog");

janelaSacola.className = "janela-sacola";
janelaSacola.setAttribute("aria-labelledby", "titulo-sacola");

document.body.appendChild(janelaSacola);

// Gerar os itens do carrinho
function gerarItensCarrinho() {
    return carrinho.map(item => {
        const produto = produtos.find(p => p.id === item.id);

        return `
            <div class="item-carrinho">
                <div class="info-item">
                    <strong>${produto.nome}</strong>
                    <p>
                        ${formatarPreco(produto.preco * item.quantidade)}
                    </p>
                </div>

                <div class="controle-quantidade">
                    <button type="button"
                        aria-label="Diminuir ${produto.nome}"
                        data-acao="diminuir"
                        data-id="${item.id}">−</button>

                    <span>${item.quantidade}</span>

                    <button type="button"
                        aria-label="Adicionar ${produto.nome}"
                        data-acao="adicionar"
                        data-id="${item.id}">+</button>
                </div>
            </div>
        `;
    }).join("");
}

// Atualizar o carrinho
function atualizarCarrinho() {
    const posicao = itensCarrinho.scrollTop;

    itensCarrinho.innerHTML = carrinho.length === 0
        ? conteudoCarrinhoVazio
        : gerarItensCarrinho();

    itensCarrinho.scrollTop = posicao;

    const total = formatarPreco(calcularTotal());

    const quantidade = carrinho.reduce(
        (soma, item) => soma + item.quantidade, 0
    );

    totalCarrinho.textContent = total;
    totalMobile.textContent = total;

    quantidadeMobile.textContent =
        quantidade === 1 ? "1 item" : `${quantidade} itens`;

    try {
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
    } catch {
        // Mantém o carrinho funcionando durante a navegação.
    }

    if (janelaSacola.open) {
        atualizarSacola();
    }
}

// Controles de quantidade
function controlarQuantidade(evento) {
    const botao = evento.target.closest("button[data-acao]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.acao;
    const area = evento.currentTarget;

    if (acao === "adicionar") {
        adicionarProduto(id);
    }

    if (acao === "diminuir") {
        diminuirProduto(id);
    }

    const novoBotao = area.querySelector(
        `[data-id="${id}"][data-acao="${acao}"]`
    );

    if (novoBotao) {
        novoBotao.focus({ preventScroll: true });
    } else {
        const proximo = area.querySelector("button[data-acao]");

        if (proximo) {
            proximo.focus({ preventScroll: true });
        } else if (janelaSacola.open) {
            janelaSacola.querySelector(".btn-fechar-sacola").focus();
        } else {
            botaoSacola.focus();
        }
    }
}

itensCarrinho.addEventListener("click", controlarQuantidade);

// Atualizar a sacola
function atualizarSacola() {
    const listaAnterior = janelaSacola.querySelector(".lista-sacola");
    const posicao = listaAnterior ? listaAnterior.scrollTop : 0;

    janelaSacola.innerHTML = `
        <div class="cabecalho-sacola">
            <h2 id="titulo-sacola">Minha sacola</h2>

            <button type="button"
                class="fechar-sacola"
                aria-label="Fechar sacola">×</button>
        </div>

        <div class="lista-sacola">
            ${carrinho.length === 0
                ? conteudoCarrinhoVazio
                : gerarItensCarrinho()}
        </div>

        <div class="rodape-sacola">
            <div class="resumo-total">
                Total: ${formatarPreco(calcularTotal())}
            </div>

            <button type="button" class="btn-fechar-sacola">
                Continuar comprando
            </button>
        </div>
    `;

    janelaSacola.querySelector(".lista-sacola").scrollTop = posicao;
}

// Abrir a sacola
function abrirSacola() {
    atualizarSacola();

    if (!janelaSacola.open) {
        janelaSacola.showModal();
        document.body.classList.add("sacola-aberta");
    }
}

botaoSacola.addEventListener("click", abrirSacola);
sacolaMobile.addEventListener("click", abrirSacola);

// Interações dentro da sacola
janelaSacola.addEventListener("click", evento => {
    if (evento.target.closest(".fechar-sacola, .btn-fechar-sacola")) {
        janelaSacola.close();
        return;
    }

    controlarQuantidade(evento);
});

janelaSacola.addEventListener("close", () => {
    document.body.classList.remove("sacola-aberta");
});

// Inicializar o cardápio
configurarCategorias();
atualizarCarrinho();