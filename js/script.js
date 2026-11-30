// Produtos do cardápio
const produtos = [
    {
        id: 1,
        categoria: "pratos",
        nome: "Carne de sol com baião",
        descricao: "Carne de sol, baião de dois e macaxeira.",
        preco: 34.90,
        imagem: "img/Prato rústico de carne, arroz.png"
    },
    {
        id: 2,
        categoria: "pratos",
        nome: "Lombo assado",
        descricao: "Lombo suíno assado com acompanhamentos.",
        preco: 32.90,
        imagem: "img/Lombo assado2.png"
    },
    {
        id: 3,
        categoria: "pratos",
        nome: "Escondidinho de carne de sol",
        descricao: "Purê de macaxeira com carne de sol.",
        preco: 29.90,
        imagem: "img/Gratinado Dourado de 3.png"
    },
    {
        id: 4,
        categoria: "lanches",
        nome: "Tapioca recheada",
        descricao: "Tapioca com recheio de queijo coalho.",
        preco: 14.90,
        imagem: "img/Tapioca Recheada.png"
    },
    {
        id: 5,
        categoria: "lanches",
        nome: "Cuscuz nordestino",
        descricao: "Cuscuz tradicional com manteiga.",
        preco: 12.90,
        imagem: "img/Cuscuz com Manteiga.png"
    },
    {
        id: 6,
        categoria: "lanches",
        nome: "Tapioca com carne de sol",
        descricao: "Tapioca recheada com carne de sol.",
        preco: 18.90,
        imagem: "img/Tapioca Recheada com Carne.png"
    },
    {
        id: 7,
        categoria: "porcoes",
        nome: "Macaxeira frita",
        descricao: "Porção de macaxeira dourada e crocante.",
        preco: 19.90,
        imagem: "img/Mandioca Frita Dourada.png"
    },
    {
        id: 8,
        categoria: "porcoes",
        nome: "Queijo coalho",
        descricao: "Queijo coalho grelhado.",
        preco: 16.90,
        imagem: "img/Espetinhos de queijo.png"
    },
    {
        id: 9,
        categoria: "porcoes",
        nome: "Porção mista",
        descricao: "Macaxeira frita e queijo coalho.",
        preco: 29.90,
        imagem: "img/Travessa rústica.png"
    },
    {
        id: 10,
        categoria: "bebidas",
        nome: "Suco de caju",
        descricao: "Suco natural de caju, 300 ml.",
        preco: 8.00,
        imagem: "img/Suco de Caju com.png"
    },
    {
        id: 11,
        categoria: "bebidas",
        nome: "Suco de acerola",
        descricao: "Suco natural de acerola, 300 ml.",
        preco: 8.00,
        imagem: "img/suco de acerola.png"
    },
    {
        id: 12,
        categoria: "bebidas",
        nome: "Suco de maracujá",
        descricao: "Suco natural de maracujá, 300 ml.",
        preco: 9.00,
        imagem: "img/suco de maracuja.png"
    },
    {
        id: 13,
        categoria: "sobremesas",
        nome: "Bolo de rolo",
        descricao: "Bolo tradicional com recheio de goiabada.",
        preco: 12.00,
        imagem: "img/bolo enrolado com goiabada.png"
    },
    {
        id: 14,
        categoria: "sobremesas",
        nome: "Cartola",
        descricao: "Banana, queijo, açúcar e canela.",
        preco: 14.00,
        imagem: "img/banana com queijo e canela.png"
    },
    {
        id: 15,
        categoria: "sobremesas",
        nome: "Cocada",
        descricao: "Doce tradicional de coco.",
        preco: 8.00,
        imagem: "img/cocada.png"
    },
    {
        id: 16,
        categoria: "combos",
        nome: "Combo de lombo",
        descricao: "Lombo assado, acompanhamentos e suco.",
        preco: 42.90,
        imagem: "img/carne suina com arros.png"
    },
    {
        id: 17,
        categoria: "combos",
        nome: "Combo carne de sol",
        descricao: "Carne de sol, baião, macaxeira e suco.",
        preco: 44.90,
        imagem: "img/Carne de sol com baiao.png"
    },
    {
        id: 18,
        categoria: "combos",
        nome: "Combo regional",
        descricao: "Cuscuz, queijo coalho e suco natural.",
        preco: 36.90,
        imagem: "img/cuzcuz, tapioca, ovo.png"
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
    const lista =produtos.filter(produto =>
    produto.categoria === categoria &&
    produtoDisponivel(produto.id)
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
                <button type="button" aria-label="Adicionar ${escaparTexto(produto.nome)} ao carrinho" data-produto="${produto.id}">
                    Adicionar ao carrinho
                </button>
            </article>
        `;
    });

    areaCategorias.innerHTML += `
        <p class="aviso-imagens">
            Imagens meramente ilustrativas.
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
        if (!produtoDisponivel(id)) {
        return;
    }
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

            <button type="button" class="btn-sistema" id="finalizar-sacola" ${carrinho.length ? "" : "disabled"}>Finalizar pedido</button>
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
// Unidades da rede Raízes do Nordeste

const unidadesRestaurante = {

    recife: {
        cidade: "Recife",
        bairro: "Boa Viagem",
        indisponiveis: [],
        mesasOcupadas: [2, 5, 6, 9, 13, 17]
    },

    olinda: {
        cidade: "Olinda",
        bairro: "Bairro Novo",
        indisponiveis: [11, 14],
        mesasOcupadas: [1, 4, 8, 10, 15]
    },

    jaboatao: {
        cidade: "Jaboatão dos Guararapes",
        bairro: "Piedade",
        indisponiveis: [12, 15],
        mesasOcupadas: [3, 7, 11, 12, 18, 20]
    }

};

const TOTAL_MESAS = 20;

let unidadeSelecionada = localStorage.getItem(
    "unidadeSelecionada"
);

if (!Object.hasOwn(
    unidadesRestaurante,
    unidadeSelecionada
)) {
    unidadeSelecionada = null;
}


// Verificar disponibilidade do produto

function produtoDisponivel(id) {

    if (!unidadeSelecionada) {
        return false;
    }

    const unidade =
        unidadesRestaurante[unidadeSelecionada];

    return produtos.some(produto =>
        produto.id === Number(id)
    ) && !unidade.indisponiveis.includes(Number(id));

}


// Identificação da unidade no cabeçalho

const textoUnidade = document.getElementById(
    "unidade-atual"
);

const botaoAlterarUnidade = document.getElementById(
    "alterar-unidade"
);

function atualizarIdentificacaoUnidade() {

    if (!unidadeSelecionada) {

        textoUnidade.textContent =
            "Selecione uma unidade";

        return;

    }

    const unidade =
        unidadesRestaurante[unidadeSelecionada];

    textoUnidade.textContent =
        `${unidade.cidade} — ${unidade.bairro}`;

}


// Janela central do sistema

const janelaSistema = document.createElement("dialog");

janelaSistema.className = "janela-sistema";

janelaSistema.setAttribute(
    "aria-labelledby",
    "titulo-sistema"
);

document.body.appendChild(janelaSistema);

let selecaoTemporaria = unidadeSelecionada;


// Ícones das janelas

const iconeLocalizacao = `
    <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true">

        <path d="M20 10c0 6-8 11-8 11S4 16 4 10
            a8 8 0 1 1 16 0Z"/>

        <circle cx="12" cy="10" r="3"/>

    </svg>
`;

const iconeRestaurante = `
    <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        aria-hidden="true">

        <path d="M3 10l2-6h14l2 6"/>

        <path d="M3 10a3 3 0 0 0 6 0
            a3 3 0 0 0 6 0
            a3 3 0 0 0 6 0"/>

        <path d="M5 13v8h14v-8M10 21v-6h4v6"/>

    </svg>
`;


// Abrir e fechar janelas

function abrirJanelaSistema() {

    if (!janelaSistema.open) {

        janelaSistema.showModal();

    }

    document.body.classList.add("sistema-aberto");

}

function fecharJanelaSistema() {

    janelaSistema.close();

}

janelaSistema.addEventListener("close", () => {

    if (!janelaSistema.open) {

        document.body.classList.remove(
            "sistema-aberto"
        );

    }

});

janelaSistema.addEventListener("cancel", evento => {

    // A primeira seleção da unidade é obrigatória.

    if (!unidadeSelecionada) {

        evento.preventDefault();

    }

});


// Cabeçalho reutilizável das janelas

function gerarCabecalhoSistema(
    titulo,
    icone = "",
    podeFechar = true
) {

    return `
        <div class="cabecalho-sistema">

            ${podeFechar ? `
                <button type="button"
                    class="fechar-sistema"
                    aria-label="Fechar janela">
                    &times;
                </button>
            ` : ""}

            ${icone}

            <h2 id="titulo-sistema">
                ${titulo}
            </h2>

        </div>
    `;

}


// Seleção da unidade

function mostrarSelecaoUnidades() {

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            unidadeSelecionada
                ? "Escolha sua unidade"
                : "Bem-vindo às nossas raízes!",
            iconeLocalizacao,
            Boolean(unidadeSelecionada)
        )}

        <div class="conteudo-sistema">

            <div class="introducao-unidades">

                <h3>Selecione sua unidade</h3>

                <p>
                    Escolha o restaurante mais
                    conveniente para você.
                </p>

            </div>

            <div class="lista-unidades">

                ${Object.entries(unidadesRestaurante)
                    .map(([id, unidade]) => `

                    <button type="button"
                        class="opcao-unidade
                        ${selecaoTemporaria === id
                            ? "selecionada" : ""}"
                        data-unidade="${id}"
                        aria-pressed="${
                            selecaoTemporaria === id
                        }">

                        ${iconeRestaurante}

                        <div class="dados-unidade">

                            <strong>
                                ${unidade.cidade} — PE
                            </strong>

                            <span>
                                ${unidade.bairro}
                            </span>

                        </div>

                        <span class="indicador-unidade"
                            aria-hidden="true">

                            ${selecaoTemporaria === id
                                ? "✓" : ""}

                        </span>

                    </button>

                `).join("")}

            </div>

            <button type="button"
                class="btn-sistema"
                id="confirmar-unidade"
                ${!selecaoTemporaria ? "disabled" : ""}>

                Acessar cardápio &rarr;

            </button>

            <small>
                Você poderá alterar sua unidade
                a qualquer momento.
            </small>

        </div>
    `;

    abrirJanelaSistema();

}


// Confirmação da troca de unidade

function confirmarTrocaUnidade() {

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            "Alterar unidade",
            iconeLocalizacao,
            Boolean(unidadeSelecionada)
        )}

        <div class="conteudo-sistema">

            <h3>Deseja continuar?</h3>

            <div class="aviso-sistema">

                Você possui produtos na sua sacola.

                Ao selecionar outra unidade,
                sua sacola será esvaziada,
                pois a disponibilidade dos produtos
                pode variar entre os restaurantes.

            </div>

            <button type="button"
                class="btn-sistema"
                id="confirmar-troca">

                Confirmar e continuar

            </button>

            <button type="button"
                class="btn-secundario"
                id="cancelar-troca">

                Cancelar

            </button>

        </div>
    `;

}


// Aplicar a unidade selecionada

function aplicarUnidade() {

    if (!Object.hasOwn(
        unidadesRestaurante,
        selecaoTemporaria
    )) {
        return;
    }

    if (unidadeSelecionada !== selecaoTemporaria) {

        carrinho = [];

    }

    unidadeSelecionada = selecaoTemporaria;

    localStorage.setItem(
        "unidadeSelecionada",
        unidadeSelecionada
    );

    atualizarIdentificacaoUnidade();

    voltarCategorias();

    atualizarCarrinho();

    fecharJanelaSistema();

}


// Botão de alteração da unidade

botaoAlterarUnidade.addEventListener("click", () => {

    selecaoTemporaria = unidadeSelecionada;

    mostrarSelecaoUnidades();

});


// Conteúdos informativos e demonstrativos

const paineisSistema = {

    instagram: {
        titulo: "Instagram",
        conteudo: `
            <p>
                Este canal de comunicação é demonstrativo
                e não está disponível para atendimento real.
            </p>
        `
    },

    facebook: {
        titulo: "Facebook",
        conteudo: `
            <p>
                Este canal de comunicação é demonstrativo
                e não está disponível para atendimento real.
            </p>
        `
    },

    whatsapp: {
        titulo: "WhatsApp",
        conteudo: `
            <p>
                Este canal de comunicação é demonstrativo
                e não está disponível para atendimento real.
            </p>
        `
    },

    duvidas: {
        titulo: "Dúvidas frequentes",
        conteudo: `

            <h3>Como faço um pedido?</h3>

            <p>
                Selecione uma unidade, escolha seus produtos
                e adicione-os à sacola.
            </p>

            <h3>O restaurante realiza entregas?</h3>

            <p>
                Não. Nosso atendimento contempla consumo
                no restaurante e retirada no balcão.
            </p>

            <h3>Os pagamentos são reais?</h3>

            <p>
                Não. Todas as operações de pagamento
                são simuladas.
            </p>

            <h3>Posso alterar minha unidade?</h3>

            <p>
                Sim. Utilize a opção Alterar unidade
                disponível no cabeçalho.
            </p>
        `
    },

    privacidade: {
        titulo: "Política de privacidade",
        conteudo: `

            <p>
                Este site utiliza armazenamento local
                do navegador para preservar informações
                relacionadas à sacola e à unidade selecionada.
            </p>

            <p>
                Utilize exclusivamente informações
                fictícias durante as simulações.
            </p>

            <p>
                Os dados registrados pelo sistema
                não são enviados a um banco de dados
                central do restaurante.
            </p>
        `
    },

    termos: {
        titulo: "Termos de uso",
        conteudo: `

            <p>
                As unidades, pedidos, pagamentos,
                disponibilidades e informações comerciais
                do restaurante são demonstrativos.
            </p>

            <p>
                Nenhum pedido será encaminhado
                a uma cozinha real e nenhuma
                cobrança será realizada.
            </p>

            <p>
                As imagens dos produtos são ilustrativas.
            </p>
        `
    },

    preferencias: {
        titulo: "Preferências de privacidade",
        conteudo: `
            <p>
                O sistema utiliza armazenamento local
                para manter a unidade e os itens da sacola.
            </p>

            <p>
                A configuração completa das preferências
                será integrada na próxima etapa.
            </p>
        `
    }

};


// Abrir painel informativo

function abrirPainelSistema(tipo) {
    if(tipo === "contato") return mostrarContatoFinal();
    if(tipo === "preferencias") return mostrarPrivacidadeFinal();
    if(tipo === "ofertas") return abrirOfertasRede();
    if(tipo === "pedidos") return historicoRede();
    if(tipo === "fidelidade") return fidelidadeRede();
        if (tipo === "entrar") {

        if (clienteAtual) {

            mostrarMinhaConta();

        } else {

            mostrarAutenticacao("login");

        }

        return;

    }

    const painel = paineisSistema[tipo];

    if (!painel) {

        // Funcionalidades dos próximos blocos.

        janelaSistema.innerHTML = `

            ${gerarCabecalhoSistema(
                "Em desenvolvimento"
            )}

            <div class="conteudo-sistema">

                <p>
                    Esta funcionalidade está sendo integrada
                    ao nosso sistema.
                </p>

                <button type="button"
                    class="btn-sistema fechar-painel">
                    Voltar
                </button>

            </div>
        `;

    } else {

        janelaSistema.innerHTML = `

            ${gerarCabecalhoSistema(painel.titulo)}

            <div class="conteudo-sistema">

                ${painel.conteudo}

                <button type="button"
                    class="btn-sistema fechar-painel">
                    Entendido
                </button>

            </div>
        `;

    }

    abrirJanelaSistema();

}


// Eventos do cabeçalho e rodapé

document.querySelectorAll("[data-painel]")
    .forEach(elemento => {

        elemento.addEventListener("click", evento => {

            evento.preventDefault();

            abrirPainelSistema(
                elemento.dataset.painel
            );

        });

    });


// Eventos internos das janelas

janelaSistema.addEventListener("click", evento => {

    const opcao = evento.target.closest(
        "[data-unidade]"
    );

    if (opcao) {

        selecaoTemporaria = opcao.dataset.unidade;

        mostrarSelecaoUnidades();

        const opcaoSelecionada =
            janelaSistema.querySelector(
                ".opcao-unidade.selecionada"
            );

        opcaoSelecionada?.focus();

        return;

    }

    if (evento.target.closest("#confirmar-unidade")) {

        if (!selecaoTemporaria) {
            return;
        }

        if (
            unidadeSelecionada !== selecaoTemporaria &&
            carrinho.length > 0
        ) {

            confirmarTrocaUnidade();

        } else {

            aplicarUnidade();

        }

        return;

    }

    if (evento.target.closest("#confirmar-troca")) {

        aplicarUnidade();

        return;

    }

    if (evento.target.closest("#cancelar-troca")) {

        selecaoTemporaria = unidadeSelecionada;

        mostrarSelecaoUnidades();

        return;

    }

    if (evento.target.closest(
        ".fechar-sistema, .fechar-painel"
    )) {

        if (unidadeSelecionada) {

            fecharJanelaSistema();

        }

    }

});


// Inicialização do sistema de unidades

atualizarIdentificacaoUnidade();

if (!unidadeSelecionada) {

    selecaoTemporaria = null;

    mostrarSelecaoUnidades();

} else {

    carrinho = carrinho.filter(item =>
        produtoDisponivel(item.id)
    );

    atualizarCarrinho();

}
// Cadastro e autenticação simulada

function lerDadosConta(chave, valorPadrao) {

    try {

        return JSON.parse(
            localStorage.getItem(chave)
        ) ?? valorPadrao;

    } catch {

        return valorPadrao;

    }

}

let clientes = lerDadosConta(
    "clientesRaizes", []
);

if (!Array.isArray(clientes)) {

    clientes = [];

}

let clienteAtual = clientes.find(cliente =>
    cliente.id === sessionStorage.getItem("sessaoRaizes")
) || null;


// Proteger textos inseridos no HTML

function escaparTexto(valor) {

    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


// Gerar identificador do cliente

function gerarIdCliente() {

    return crypto.randomUUID();

}


// Gerar resumo criptográfico da senha fictícia

async function gerarHashSenha(senha, salt) {

    const dados = new TextEncoder().encode(
        salt + ":" + senha
    );

    const resultado = await crypto.subtle.digest(
        "SHA-256", dados
    );

    return Array.from(new Uint8Array(resultado))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}


// Ícones da interface

const iconeConta = `
    <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true">

        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="9" r="3"/>
        <path d="M5 19a7 7 0 0 1 14 0"/>

    </svg>
`;

const iconeOlho = `
    <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true">

        <path d="M2 12s4-7 10-7
            10 7 10 7-4 7-10 7
            -10-7-10-7Z"/>

        <circle cx="12" cy="12" r="3"/>

    </svg>
`;

const iconeOlhoFechado = `
    <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true">

        <path d="M2 12s4-7 10-7
            10 7 10 7-4 7-10 7
            -10-7-10-7Z"/>

        <path d="M3 3l18 18"/>

    </svg>
`;


// Atualizar identificação no cabeçalho

function atualizarMenuConta() {

    const linkConta = document.querySelector(
        '[data-painel="entrar"]'
    );

    if (!linkConta) {
        return;
    }

    linkConta.textContent = clienteAtual
        ? "Minha conta"
        : "Entrar";

}


// Gerar campos reutilizáveis

function gerarCampoConta(
    id,
    rotulo,
    tipo,
    placeholder,
    autocomplete = "off"
) {

    const campoSenha = tipo === "password";

    return `

        <div class="campo-formulario">

            <label for="${id}">
                ${rotulo}
            </label>

            ${campoSenha
                ? '<div class="campo-senha">'
                : ""}

            <input
                id="${id}"
                name="${id}"
                type="${tipo}"
                placeholder="${placeholder}"
                autocomplete="${autocomplete}"
                aria-describedby="erro-${id}"
                aria-invalid="false"
                maxlength="${campoSenha ? 128 : 150}"
                required>

            ${campoSenha ? `

                <button type="button"
                    class="mostrar-senha"
                    data-senha="${id}"
                    aria-label="Mostrar senha"
                    aria-pressed="false">

                    ${iconeOlho}

                </button>

                </div>

            ` : ""}

            <span
                class="erro-campo"
                id="erro-${id}"
                aria-live="polite">
            </span>

        </div>

    `;

}


// Mostrar login ou cadastro

function mostrarAutenticacao(modo = "login") {

    const cadastro = modo === "cadastro";

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            "Bem-vindo às nossas raízes!",
            iconeConta
        )}

        <div class="conteudo-sistema">

            <div class="abas-conta">

                <button type="button"
                    data-auth="login"
                    class="${!cadastro ? "ativa" : ""}"
                    aria-pressed="${!cadastro}">

                    Entrar

                </button>

                <button type="button"
                    data-auth="cadastro"
                    class="${cadastro ? "ativa" : ""}"
                    aria-pressed="${cadastro}">

                    Criar conta

                </button>

            </div>

            <form id="form-conta"
                data-modo="${modo}"
                novalidate>

                <div
                    id="mensagem-conta"
                    class="mensagem-formulario"
                    role="alert"></div>

                ${cadastro ? `

                    ${gerarCampoConta(
                        "nome",
                        "Nome completo",
                        "text",
                        "Informe seu nome completo"
                    )}

                    ${gerarCampoConta(
                        "telefone",
                        "Celular",
                        "tel",
                        "(00) 00000-0000"
                    )}

                ` : ""}

                ${gerarCampoConta(
                    "email",
                    "E-mail",
                    "email",
                    "Informe seu e-mail"
                )}

                ${gerarCampoConta(
                    "senha",
                    "Senha",
                    "password",
                    "Informe sua senha",
                    cadastro
                        ? "new-password"
                        : "current-password"
                )}

                ${cadastro ? `

                    <small class="dica-campo">

                        Utilize pelo menos 8 caracteres,
                        incluindo letra e número.

                    </small>

                    ${gerarCampoConta(
                        "confirmacao",
                        "Confirme sua senha",
                        "password",
                        "Repita sua senha",
                        "new-password"
                    )}

                    <label class="aceite-termos">

                        <input
                            type="checkbox"
                            id="aceite"
                            name="aceite"
                            aria-describedby="erro-aceite"
                            required>

                        <span>
                            Li e aceito os termos de uso
                            e estou ciente da política
                            de privacidade.
                        </span>

                    </label>

                    <span
                        class="erro-campo"
                        id="erro-aceite"
                        aria-live="polite"></span>

                    <div class="documentos-conta">

                        <button type="button"
                            data-documento="termos">
                            Ler termos de uso
                        </button>

                        <button type="button"
                            data-documento="privacidade">
                            Ler política de privacidade
                        </button>

                    </div>

                ` : ""}

                <button type="submit"
                    class="btn-sistema">

                    ${cadastro
                        ? "Criar minha conta"
                        : "Entrar na minha conta"}

                </button>

            </form>

            <small>
                Ambiente de simulação.
                Utilize somente dados fictícios.
                Não utilize senhas reais.
            </small>

        </div>

    `;

    abrirJanelaSistema();

}


// Exibir erro específico do campo

function exibirErroConta(campo, mensagem) {

    const input = document.getElementById(campo);

    const erro = document.getElementById(
        `erro-${campo}`
    );

    if (input && erro) {

        input.setAttribute("aria-invalid", "true");

        erro.textContent = mensagem;

    }

}


// Limpar mensagens anteriores

function limparErrosConta(formulario) {

    formulario.querySelectorAll(".erro-campo")
        .forEach(erro => {

            erro.textContent = "";

        });

    formulario.querySelectorAll("[aria-invalid]")
        .forEach(campo => {

            campo.setAttribute(
                "aria-invalid", "false"
            );

        });

    const mensagem = document.getElementById(
        "mensagem-conta"
    );

    mensagem.textContent = "";

}


// Mensagem geral de autenticação

function mensagemErroConta(texto) {

    const mensagem = document.getElementById(
        "mensagem-conta"
    );

    if (!mensagem) {
        return;
    }

    mensagem.className =
        "mensagem-formulario erro";

    mensagem.textContent = texto;

}


// Validar formato do e-mail

function emailValido(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


// Validar formato do celular brasileiro

function telefoneValido(telefone) {

    const ddds = [

        11, 12, 13, 14, 15, 16, 17, 18, 19,
        21, 22, 24, 27, 28,
        31, 32, 33, 34, 35, 37, 38,
        41, 42, 43, 44, 45, 46, 47, 48, 49,
        51, 53, 54, 55,
        61, 62, 63, 64, 65, 66, 67, 68, 69,
        71, 73, 74, 75, 77, 79,
        81, 82, 83, 84, 85, 86, 87, 88, 89,
        91, 92, 93, 94, 95, 96, 97, 98, 99

    ];

    return /^\d{2}9\d{8}$/.test(telefone)
    && ddds.includes(
        Number(telefone.slice(0, 2))
    );
}


// Validar senha

function senhaValida(senha) {

    return senha.length >= 8
        && /[a-zA-Z]/.test(senha)
        && /\d/.test(senha);

}


// Criar cadastro ou efetuar login

janelaSistema.addEventListener(
    "submit",
    async evento => {

        const formulario = evento.target;

        if (formulario.id !== "form-conta") {
            return;
        }

        evento.preventDefault();

        limparErrosConta(formulario);

        const cadastro =
            formulario.dataset.modo === "cadastro";

        const dados = new FormData(formulario);

        const email = String(
            dados.get("email") || ""
        ).trim().toLowerCase();

        const senha = String(
            dados.get("senha") || ""
        );

        let valido = true;

        function registrarErro(campo, mensagem) {

            exibirErroConta(campo, mensagem);

            valido = false;

        }

        if (!emailValido(email)) {

            registrarErro(
                "email",
                "Informe um e-mail válido."
            );

        }

        if (!senha) {

            registrarErro(
                "senha",
                "Informe sua senha."
            );

        }

        let nome = "";
        let telefone = "";

        if (cadastro) {

            nome = String(
                dados.get("nome") || ""
            ).trim();

            telefone = String(
                dados.get("telefone") || ""
            ).replace(/\D/g, "");

            const confirmacao = String(
                dados.get("confirmacao") || ""
            );

            if (
                nome.length < 3 ||
                !/^[\p{L}\s'-]+$/u.test(nome)
            ) {

                registrarErro(
                    "nome",
                    "Informe um nome válido, sem números."
                );

            }

            if (!telefoneValido(telefone)) {

                registrarErro(
                    "telefone",
                    "Informe um DDD válido e um celular de 9 dígitos iniciado por 9."
                );

            }

            if (!senhaValida(senha)) {

                registrarErro(
                    "senha",
                    "Utilize pelo menos 8 caracteres, incluindo letra e número."
                );

            }

            if (
                !confirmacao ||
                confirmacao !== senha
            ) {

                registrarErro(
                    "confirmacao",
                    "As senhas devem ser iguais."
                );

            }

            if (!dados.get("aceite")) {

                registrarErro(
                    "aceite",
                    "Aceite os termos para continuar."
                );

            }

        }

        if (!valido) {

            formulario.querySelector(
                '[aria-invalid="true"]'
            )?.focus();

            return;

        }

        const botaoEnviar = formulario.querySelector(
            'button[type="submit"]'
        );

        botaoEnviar.disabled = true;

        botaoEnviar.textContent = "Aguarde...";

        try {

            if (cadastro) {

                const emailExistente = clientes.some(
                    cliente => cliente.email === email
                );

                if (emailExistente) {

                    exibirErroConta(
                        "email",
                        "Já existe uma conta com este e-mail neste navegador."
                    );

                    formulario.elements.email.focus();

                    return;

                }

                const salt = gerarIdCliente();

                const hashSenha = await gerarHashSenha(
                    senha, salt
                );

                const novoCliente = {

                    id: gerarIdCliente(),
                    nome,
                    email,
                    telefone,
                    salt,
                    hashSenha,
                    pontos: 0,
                    termosAceitosEm:
                        new Date().toISOString()

                };

                const novaLista = [
                    ...clientes,
                    novoCliente
                ];

                localStorage.setItem(
                    "clientesRaizes",
                    JSON.stringify(novaLista)
                );

                clientes = novaLista;

                iniciarSessaoCliente(novoCliente);

                mostrarConfirmacaoConta(true);

            } else {

                const cliente = clientes.find(
                    item => item.email === email
                );

                if (!cliente) {

                    mensagemErroConta(
                        "E-mail ou senha incorretos. Confira os dados e tente novamente."
                    );

                    return;

                }

                const hashInformado =
                    await gerarHashSenha(
                        senha, cliente.salt
                    );

                if (
                    hashInformado !== cliente.hashSenha
                ) {

                    mensagemErroConta(
                        "E-mail ou senha incorretos. Confira os dados e tente novamente."
                    );

                    return;

                }

                iniciarSessaoCliente(cliente);

                mostrarConfirmacaoConta(false);

            }

        } catch (erro) {

            console.error(erro);

            mensagemErroConta(
                "Não foi possível concluir a operação. Tente novamente."
            );

        } finally {

            botaoEnviar.disabled = false;

            botaoEnviar.textContent = cadastro
                ? "Criar minha conta"
                : "Entrar na minha conta";

        }

    }
);


// Iniciar sessão simulada

function iniciarSessaoCliente(cliente) {

    sessionStorage.setItem(
        "sessaoRaizes",
        cliente.id
    );

    clienteAtual = cliente;

    atualizarMenuConta();

}


// Confirmação personalizada

function mostrarConfirmacaoConta(cadastro) {
    if(compraPendente){compraPendente=false; return mostrarModalidadeRede();}

    const primeiroNome = escaparTexto(
        clienteAtual.nome.split(/\s+/)[0]
    );

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            cadastro
                ? "Cadastro realizado!"
                : "Acesso realizado!"
        )}

        <div class="conteudo-sistema">

            <div class="confirmacao-conta">

                <div class="icone-sucesso-conta"
                    aria-hidden="true">
                    ✓
                </div>

                <h3>Olá, ${primeiroNome}!</h3>

                <p>

                    ${cadastro
                        ? "Sua conta foi criada com sucesso. Seja bem-vindo às nossas raízes!"
                        : "Que bom ter você de volta. Aproveite os sabores do Nordeste!"}

                </p>

                <button type="button"
                    class="btn-sistema fechar-painel">

                    Continuar comprando

                </button>

            </div>

        </div>

    `;

}


// Exibir dados da conta

function mostrarMinhaConta() {

    if (!clienteAtual) {

        mostrarAutenticacao("login");

        return;

    }

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            "Minha conta",
            iconeConta
        )}

        <div class="conteudo-sistema">

            <h3>
                Olá, ${escaparTexto(
                    clienteAtual.nome.split(/\s+/)[0]
                )}!
            </h3>

            <div class="dados-cliente">

                <strong>
                    ${escaparTexto(clienteAtual.nome)}
                </strong>

                <p>
                    ${escaparTexto(clienteAtual.email)}
                </p>

                <p>
                    ${escaparTexto(formatarTelefoneConta(clienteAtual.telefone))}
                </p>

            </div>

            <button type="button" class="btn-secundario" data-conta-acao="editar">
                Editar meus dados
            </button>
            <button type="button" class="btn-secundario" data-conta-acao="senha">
                Alterar minha senha
            </button>
            <button type="button"
                class="btn-sistema"
                style="margin-top: 12px"
                data-conta-acao="fidelidade">

                Meu programa de fidelidade

            </button>

            <button type="button"
                class="btn-secundario"
                data-conta-acao="pedidos">

                Meus pedidos

            </button>

            <button type="button"
                class="btn-sair"
                data-conta-acao="sair">

                Sair da minha conta

            </button>

            <button type="button" class="btn-sair" data-conta-acao="excluir">
                Excluir minha conta
            </button>
            <small>
                Conta demonstrativa armazenada
                neste navegador.
            </small>

        </div>

    `;

    abrirJanelaSistema();

}


// Encerrar sessão

function sairDaConta() {

    sessionStorage.removeItem("sessaoRaizes");

    clienteAtual = null;

    atualizarMenuConta();

    janelaSistema.innerHTML = `

        ${gerarCabecalhoSistema(
            "Sessão encerrada"
        )}

        <div class="conteudo-sistema">

            <div class="confirmacao-conta">

                <div class="icone-sucesso-conta"
                    aria-hidden="true">
                    ✓
                </div>

                <h3>Até logo!</h3>

                <p>
                    Você saiu da sua conta com sucesso.
                </p>

                <button type="button"
                    class="btn-sistema fechar-painel">

                    Continuar navegando

                </button>

            </div>

        </div>

    `;

}   
// Eventos da autenticação

janelaSistema.addEventListener("click", evento => {

    const aba = evento.target.closest(
        "[data-auth]"
    );

    if (aba) {

        mostrarAutenticacao(
            aba.dataset.auth
        );

        return;

    }

    const botaoSenha = evento.target.closest(
        "[data-senha]"
    );

    if (botaoSenha) {

        const campo = document.getElementById(
            botaoSenha.dataset.senha
        );

        const mostrar =
            campo.type === "password";

        campo.type = mostrar
            ? "text"
            : "password";

        botaoSenha.innerHTML = mostrar
            ? iconeOlhoFechado
            : iconeOlho;

        botaoSenha.setAttribute(
            "aria-label",
            mostrar
                ? "Ocultar senha"
                : "Mostrar senha"
        );

        botaoSenha.setAttribute(
            "aria-pressed",
            String(mostrar)
        );

        return;

    }

    const documento = evento.target.closest(
        "[data-documento]"
    );

    if (documento) {

        const formulario = document.getElementById(
            "form-conta"
        );

        const painel = paineisSistema[
            documento.dataset.documento
        ];

        const detalhes = document.createElement(
            "div"
        );

        detalhes.className = "aviso-sistema";

        detalhes.id = "documento-conta";

        detalhes.innerHTML = `

            <h3>${painel.titulo}</h3>

            ${painel.conteudo}

            <button type="button"
                class="btn-secundario"
                id="fechar-documento">

                Fechar documento

            </button>

        `;

        document.getElementById(
            "documento-conta"
        )?.remove();

        formulario.querySelector(
            ".documentos-conta"
        ).after(detalhes);

        detalhes.querySelector(
            "button"
        ).focus();

        return;

    }

    if (evento.target.closest(
        "#fechar-documento"
    )) {

        document.getElementById(
            "documento-conta"
        )?.remove();

        janelaSistema.querySelector(
            "[data-documento]"
        )?.focus();

        return;

    }

    const acaoConta = evento.target.closest(
        "[data-conta-acao]"
    );

    if (acaoConta) {

        const acao = acaoConta.dataset.contaAcao;

        if (acao === "sair") {

            sairDaConta();

        } else if (["editar", "senha", "excluir"].includes(acao)) {
            mostrarEdicaoConta(acao);
        } else if (acao === "voltar-conta") {
            mostrarMinhaConta();
        } else {
            abrirPainelSistema(acao);
        }

    }

});


// Máscara automática do celular

janelaSistema.addEventListener("input", evento => {

    const campo = evento.target;

    if (!campo.closest("#form-conta, #form-edicao-conta")) {
        return;
    }

    if (campo.id === "telefone") {

        let numero = campo.value
            .replace(/\D/g, "")
            .slice(0, 11);

        if (numero.length > 7) {

            numero = numero.replace(
                /^(\d{2})(\d{5})(\d{1,4})$/,
                "($1) $2-$3"
            );

        } else if (numero.length > 2) {

            numero = numero.replace(
                /^(\d{2})(\d+)$/,
                "($1) $2"
            );

        } else if (numero.length > 0) {

            numero = "(" + numero;

        }

        campo.value = numero;

    }

    // Remover o erro enquanto o cliente corrige

    campo.setAttribute(
        "aria-invalid",
        "false"
    );

    const erro = document.getElementById(
        `erro-${campo.id}`
    );

    if (erro) {

        erro.textContent = "";

    }

});


// Atualizar política de privacidade

paineisSistema.privacidade.conteudo = `

    <h3>Informações armazenadas</h3>

    <p>
        O sistema utiliza o armazenamento local
        do navegador para registrar a unidade,
        os produtos da sacola e os cadastros
        demonstrativos.
    </p>

    <h3>Finalidade</h3>

    <p>
        As informações são utilizadas para simular
        a identificação do cliente e as funcionalidades
        de atendimento do restaurante.
    </p>

    <h3>Proteção dos dados</h3>

    <p>
        Utilize exclusivamente dados fictícios.
        Nenhuma senha real ou informação bancária
        deve ser fornecida.
    </p>

    <p>
        Os dados do cadastro não são enviados
        a um banco de dados central do restaurante.
    </p>

    <h3>Controle das informações</h3>

    <p>
        As informações locais podem ser removidas
        pela limpeza dos dados deste site
        nas configurações do navegador.
    </p>

`;


// Inicializar identificação do cliente

atualizarMenuConta();

// Gerenciamento dos dados da conta
function formatarTelefoneConta(telefone) {
    return String(telefone).replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
}

function mostrarEdicaoConta(acao) {
    if (!clienteAtual) return mostrarAutenticacao("login");
    const titulos = { editar: "Editar meus dados", senha: "Alterar minha senha", excluir: "Excluir minha conta" };
    const campos = acao === "editar" ? `
        ${gerarCampoConta("nome", "Nome completo", "text", "Informe seu nome")}
        ${gerarCampoConta("telefone", "Celular", "tel", "(00) 00000-0000")}
        <p>E-mail cadastrado: ${escaparTexto(clienteAtual.email)}</p>
    ` : `
        ${acao === "excluir" ? '<div class="aviso-sistema">Esta operação é irreversível. Seu cadastro local será removido. Confirme sua senha para continuar.</div>' : ""}
        ${gerarCampoConta("senha-atual", "Senha atual", "password", "Informe sua senha atual", "current-password")}
        ${acao === "senha" ? `
            ${gerarCampoConta("nova-senha", "Nova senha", "password", "Informe a nova senha", "new-password")}
            <small class="dica-campo">Mínimo de 8 caracteres, incluindo letra e número.</small>
            ${gerarCampoConta("confirmacao", "Confirme a nova senha", "password", "Repita a nova senha", "new-password")}
        ` : `<label class="aceite-termos"><input type="checkbox" id="confirmar-exclusao" name="confirmar-exclusao" aria-describedby="erro-confirmar-exclusao"> Confirmo que desejo excluir minha conta.</label><span class="erro-campo" id="erro-confirmar-exclusao" aria-live="polite"></span>`}
    `;
    janelaSistema.innerHTML = `
        ${gerarCabecalhoSistema(titulos[acao], iconeConta)}
        <div class="conteudo-sistema">
            <form id="form-edicao-conta" data-acao="${acao}" novalidate>
                <div id="mensagem-conta" class="mensagem-formulario" role="alert"></div>
                ${campos}
                <button type="submit" class="btn-sistema">${acao === "excluir" ? "Excluir definitivamente" : "Salvar alterações"}</button>
                <button type="button" class="btn-secundario" data-conta-acao="voltar-conta">Cancelar</button>
            </form>
        </div>`;
    if (acao === "editar") {
        janelaSistema.querySelector("#nome").value = clienteAtual.nome;
        janelaSistema.querySelector("#telefone").value = formatarTelefoneConta(clienteAtual.telefone);
    }
    abrirJanelaSistema();
    janelaSistema.querySelector("form input")?.focus();
}

janelaSistema.addEventListener("submit", async evento => {
    const form = evento.target;
    if (form.id !== "form-edicao-conta") return;
    evento.preventDefault();
    if (!clienteAtual) return mostrarAutenticacao("login");
    const cliente = clienteAtual;
    const acao = form.dataset.acao;
    const dados = new FormData(form);
    limparErrosConta(form);
    let valido = true;
    const erro = (campo, texto) => { exibirErroConta(campo, texto); valido = false; };
    let nome, telefone, novaSenha;
    if (acao === "editar") {
        nome = String(dados.get("nome") || "").trim();
        telefone = String(dados.get("telefone") || "").replace(/\D/g, "");
        if (nome.length < 3 || !/^[\p{L}\s'-]+$/u.test(nome)) erro("nome", "Informe um nome válido, sem números.");
        if (!telefoneValido(telefone)) erro("telefone", "Informe um celular com DDD válido.");
    } else {
        if (!dados.get("senha-atual")) erro("senha-atual", "Informe sua senha atual.");
        if (acao === "senha") {
            novaSenha = String(dados.get("nova-senha") || "");
            if (!senhaValida(novaSenha)) erro("nova-senha", "Utilize pelo menos 8 caracteres, incluindo letra e número.");
            if (novaSenha !== dados.get("confirmacao") || !novaSenha) erro("confirmacao", "As senhas devem ser iguais.");
        } else if (!dados.get("confirmar-exclusao")) erro("confirmar-exclusao", "Confirme a exclusão para continuar.");
    }
    if (!valido) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    const botao = form.querySelector('[type="submit"]');
    botao.disabled = true;
    try {
        if (acao !== "editar") {
            const hash = await gerarHashSenha(String(dados.get("senha-atual")), cliente.salt);
            if (!form.isConnected || clienteAtual !== cliente) return;
            if (hash !== cliente.hashSenha) { exibirErroConta("senha-atual", "Senha atual incorreta."); form.querySelector("#senha-atual").focus(); return; }
        }
        let atualizado = {...cliente};
        if (acao === "editar") Object.assign(atualizado, {nome, telefone});
        if (acao === "senha") {
            atualizado.salt = gerarIdCliente();
            atualizado.hashSenha = await gerarHashSenha(novaSenha, atualizado.salt);
            if (!form.isConnected || clienteAtual !== cliente) return;
        }
        const lista = acao === "excluir" ? clientes.filter(c => c.id !== cliente.id) : clientes.map(c => c.id === cliente.id ? atualizado : c);
        localStorage.setItem("clientesRaizes", JSON.stringify(lista));
        clientes = lista;
        if (acao === "excluir") {
            pedidosRede = pedidosRede.filter(p => p.cliente !== cliente.id);
            localStorage.setItem("pedidosRaizes", JSON.stringify(pedidosRede));
            sessionStorage.removeItem("sessaoRaizes");
            clienteAtual = null;
            atualizarMenuConta();
        } else clienteAtual = atualizado;
        janelaSistema.innerHTML = `${gerarCabecalhoSistema("Operação concluída")}
            <div class="conteudo-sistema confirmacao-conta">
                <div class="icone-sucesso-conta" aria-hidden="true">✓</div>
                <h3>${acao === "excluir" ? "Conta excluída" : acao === "senha" ? "Senha alterada!" : "Dados atualizados!"}</h3>
                <p>${acao === "excluir" ? "Seu cadastro foi removido deste navegador." : "Suas alterações foram salvas com sucesso."}</p>
                <button type="button" ${acao === "excluir" ? 'class="btn-sistema fechar-painel"' : 'class="btn-sistema" data-conta-acao="voltar-conta"'}>${acao === "excluir" ? "Continuar navegando" : "Voltar à minha conta"}</button>
            </div>`;
    } catch (e) {
        console.error(e);
        mensagemErroConta("Não foi possível salvar a alteração. Tente novamente.");
    } finally { botao.disabled = false; }
});

// Pedidos, ofertas e fidelidade
const cuponsRede = {BEMVINDO10:'10% no primeiro pedido',NORDESTE15:'15% a partir de R$ 80',RAIZES5:'R$ 5 a partir de R$ 40'};
let pedidosRede = lerDadosConta('pedidosRaizes', []);
if (!Array.isArray(pedidosRede)) pedidosRede = [];
let compraPendente = false;
let modalidade = 'mesa', mesaPedido = null, cupomPedido = '', pagamentoPedido = '', recompensaPedido = false;
const meusPedidosRede = () => pedidosRede.filter(p => p.cliente === clienteAtual?.id);
const pontosRede = () => Math.max(0, meusPedidosRede().reduce((s,p)=>s+p.pontos-(p.resgate||0),0));
function painelRede(titulo, conteudo) {
    janelaSistema.innerHTML = gerarCabecalhoSistema(titulo) + `<div class="conteudo-sistema">${conteudo}</div>`;
    abrirJanelaSistema();
}
function statusRede(p) { return Math.min(3, Math.floor(Math.max(0,Date.now()-p.data)/20000)); }
function mesasLivresRede() {
    const ocupadas = unidadesRestaurante[unidadeSelecionada].mesasOcupadas;
    return Array.from({length:TOTAL_MESAS},(_,i)=>i+1).filter(n=>!ocupadas.includes(n)&&!pedidosRede.some(p=>p.unidade===unidadeSelecionada&&p.mesa===n&&statusRede(p)<3&&p.cliente!==clienteAtual?.id));
}
function descontoRede(codigo) {
    const subtotal = calcularTotal();
    if (!codigo) return {valor:0};
    if (!Object.hasOwn(cuponsRede,codigo)) return {erro:'Cupom inválido. Confira o código.'};
    if(codigo==='BEMVINDO10' && meusPedidosRede().length) return {erro:'Cupom exclusivo do primeiro pedido.'};
    if(codigo==='NORDESTE15' && subtotal<80) return {erro:'Pedido mínimo de R$ 80,00.'};
    if(codigo==='RAIZES5' && subtotal<40) return {erro:'Pedido mínimo de R$ 40,00.'};
    return {valor: codigo==='RAIZES5'?5:Math.round(subtotal*(codigo==='NORDESTE15'?15:10))/100};
}
function ofertasRede() {
    return Object.entries(cuponsRede).map(([c,d])=>`<div class="dados-cliente"><strong>${c}</strong><p>${d}</p><button type="button" class="btn-secundario" aria-live="polite" data-copiar-cupom="${c}">Copiar cupom</button></div>`).join('');
}
function abrirOfertasRede(){painelRede('Ofertas especiais', ofertasRede()+'<p>Cupons não cumulativos.</p>');}
function iniciarPedidoRede(){
    if(!carrinho.length) return;
    janelaSacola.close();
    modalidade='mesa'; mesaPedido=null; cupomPedido=''; pagamentoPedido=''; recompensaPedido=false;
    if(!clienteAtual){compraPendente=true; mostrarAutenticacao('login');return;}
    compraPendente=false; mostrarModalidadeRede();
}
function mostrarModalidadeRede(){
    const livres=mesasLivresRede();
    painelRede('Como deseja consumir?',`<p><strong>${unidadesRestaurante[unidadeSelecionada].cidade} — ${unidadesRestaurante[unidadeSelecionada].bairro}</strong></p>
    <div class="abas-conta"><button type="button" data-modalidade="mesa" class="${modalidade==='mesa'?'ativa':''}" aria-pressed="${modalidade==='mesa'}">Consumir no local</button><button type="button" data-modalidade="retirada" class="${modalidade==='retirada'?'ativa':''}" aria-pressed="${modalidade==='retirada'}">Retirar no balcão</button></div>
    ${modalidade==='mesa'?`<h3>Selecione sua mesa</h3><p>Livre: branco · Ocupada: cinza · Selecionada: amarelo</p><div class="grade-mesas-rede">${Array.from({length:TOTAL_MESAS},(_,i)=>i+1).map(n=>`<button type="button" data-mesa-rede="${n}" ${livres.includes(n)?'':'disabled'} aria-label="Mesa ${n}, ${livres.includes(n)?'livre':'ocupada'}" aria-pressed="${mesaPedido===n}" class="${mesaPedido===n?'mesa-escolhida':''}">${String(n).padStart(2,'0')}</button>`).join('')}</div><p>${livres.length} mesas livres · ${mesaPedido?'Mesa '+mesaPedido:'Nenhuma selecionada'}</p>`:'<div class="dados-cliente"><strong>Retirada no balcão</strong><p>Apresente o número do pedido quando estiver pronto. Previsão ilustrativa: 25 a 35 minutos.</p></div>'}
    <button type="button" class="btn-sistema" data-pedido-acao="resumo" ${modalidade==='mesa'&&!livres.includes(mesaPedido)?'disabled':''}>Confirmar e continuar</button>`);
}
function mostrarResumoRede(msg='',erro=false){
    const subtotal=calcularTotal(), desconto=recompensaPedido?Math.min(10,subtotal):descontoRede(cupomPedido).valor||0;
    painelRede('Finalizar pedido',`<p>${modalidade==='mesa'?'Mesa '+mesaPedido:'Retirada no balcão'} — ${unidadesRestaurante[unidadeSelecionada].cidade}</p>
    <div class="dados-cliente">${carrinho.map(i=>{const p=produtos.find(p=>p.id===i.id);return `<p>${i.quantidade} × ${escaparTexto(p.nome)} — ${formatarPreco(p.preco*i.quantidade)}</p>`}).join('')}</div>
    <div class="campo-formulario"><label for="cupom-rede">Cupom de desconto</label><input id="cupom-rede" value="${escaparTexto(cupomPedido)}" placeholder="Digite o código"><button type="button" class="btn-secundario" data-pedido-acao="cupom">Aplicar cupom</button></div>
    <details><summary>Ver cupons disponíveis</summary>${Object.entries(cuponsRede).map(([c,d])=>`<p>${c} — ${d} <button type="button" class="btn-secundario" data-usar-cupom="${c}">Usar</button></p>`).join('')}</details>
    <button type="button" class="btn-secundario" data-pedido-acao="resgate" ${pontosRede()<100||subtotal<10?'disabled':''}>${recompensaPedido?'Remover recompensa':'Resgatar R$ 10 por 100 pontos'}</button>
    <p>Saldo: ${pontosRede()} pontos. Cupom e recompensa não cumulativos.</p>
    <div role="status" class="mensagem-formulario ${erro?'erro':''}">${escaparTexto(msg)}</div>
    <div class="dados-cliente"><p>Subtotal: ${formatarPreco(subtotal)}</p><p>Desconto: ${formatarPreco(desconto)}</p><strong>Total: ${formatarPreco(subtotal-desconto)}</strong></div>
    <fieldset><legend>Forma de pagamento</legend>${[['pix','Pix simulado'],['cartao','Cartão simulado'],['local','Pagar no restaurante']].map(([v,t])=>`<label class="aceite-termos"><input type="radio" name="pagamento-rede" value="${v}" ${pagamentoPedido===v?'checked':''}>${t}</label>`).join('')}</fieldset>
    <p><small>Nenhuma cobrança real será realizada.</small></p><button type="button" class="btn-sistema" data-pedido-acao="confirmar">Confirmar pedido</button><button type="button" class="btn-secundario" data-pedido-acao="modalidade">Voltar</button>`);
}
function aplicarCupomRede(c){const r=descontoRede(c);cupomPedido=r.erro?'':c; recompensaPedido=false; mostrarResumoRede(r.erro||(c?'Cupom aplicado com sucesso!':'Cupom removido.'),!!r.erro);}
function confirmarPedidoRede(){
    if(!clienteAtual||!carrinho.length)return painelRede('Pedido não concluído','<p>Entre na conta e adicione produtos à sacola.</p>');
    if(modalidade==='mesa'&&!mesasLivresRede().includes(mesaPedido))return mostrarModalidadeRede();
    if(!['pix','cartao','local'].includes(pagamentoPedido))return mostrarResumoRede('Escolha uma forma de pagamento.',true);
    if(carrinho.some(i=>!produtoDisponivel(i.id)))return mostrarResumoRede('Revise os produtos da sua unidade.',true);
    const r=descontoRede(cupomPedido);if(r.erro)return aplicarCupomRede(cupomPedido);
    if(recompensaPedido&&(pontosRede()<100||calcularTotal()<10)){recompensaPedido=false;return mostrarResumoRede('Recompensa indisponível.',true);}
    const total=Math.round((calcularTotal()-(recompensaPedido?10:r.valor))*100)/100;
    const p={id:crypto.randomUUID().slice(0,8).toUpperCase(),cliente:clienteAtual.id,data:Date.now(),unidade:unidadeSelecionada,modalidade,mesa:modalidade==='mesa'?mesaPedido:null,total,pontos:Math.floor(total),resgate:recompensaPedido?100:0,pagamento:pagamentoPedido,itens:carrinho.map(i=>({...i,nome:produtos.find(p=>p.id===i.id).nome}))};
    try{localStorage.setItem('pedidosRaizes',JSON.stringify([...pedidosRede,p]));}catch{return mostrarResumoRede('Não foi possível salvar o pedido.',true);}
    pedidosRede.push(p); carrinho=[]; atualizarCarrinho();
    painelRede('Pedido confirmado!',`<div class="confirmacao-conta"><div class="icone-sucesso-conta">✓</div><h3>Pedido #${p.id}</h3><p>${p.mesa?'Aguarde seu pedido na mesa '+p.mesa:'Retire seu pedido no balcão quando estiver pronto.'}</p><p>Total: ${formatarPreco(total)} · +${p.pontos} pontos</p><p>Envio à cozinha simulado.</p><button type="button" class="btn-sistema" data-pedido-acao="historico">Acompanhar meu pedido</button></div>`);
}
function historicoRede(){
    if(!clienteAtual)return mostrarAutenticacao('login');
    painelRede('Meus pedidos',`<p>O preparo avança automaticamente a cada 20 segundos nesta simulação.</p><div id="historico-rede">${htmlHistoricoRede()}</div><button type="button" class="btn-sistema fechar-painel">Voltar</button>`);
}
function htmlHistoricoRede(){return meusPedidosRede().slice().reverse().map(p=>`<div class="dados-cliente"><strong>Pedido #${p.id}</strong><p>${unidadesRestaurante[p.unidade].cidade} · ${p.mesa?'Mesa '+p.mesa:'Retirada'}</p><p>${formatarPreco(p.total)}</p>${p.itens.map(i=>`<p>${i.quantidade} × ${escaparTexto(i.nome)}</p>`).join('')}<p><strong>${['Pedido recebido','Em preparação',p.mesa?'Pronto para servir':'Pronto para retirada',p.mesa?'Servido à mesa':'Pedido retirado'][statusRede(p)]}</strong></p></div>`).join('')||'<p>Você ainda não realizou pedidos.</p>';}
function fidelidadeRede(){if(!clienteAtual)return mostrarAutenticacao('login');painelRede('Minha fidelidade',`<div class="dados-cliente"><strong>${pontosRede()} pontos</strong><p>Ganhe 1 ponto por real pago. Troque 100 pontos por R$ 10 de desconto na finalização.</p></div><button type="button" class="btn-sistema fechar-painel">Continuar comprando</button>`);}
setInterval(()=>{const el=document.getElementById('historico-rede');if(el&&janelaSistema.open)el.innerHTML=htmlHistoricoRede();},2000);
janelaSacola.addEventListener('click',e=>{if(e.target.closest('#finalizar-sacola'))iniciarPedidoRede();});
janelaSistema.addEventListener('change',e=>{if(e.target.name==='pagamento-rede')pagamentoPedido=e.target.value;});
janelaSistema.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.modalidade){modalidade=b.dataset.modalidade;mesaPedido=null;mostrarModalidadeRede();}
    if(b.dataset.mesaRede){const n=Number(b.dataset.mesaRede);if(mesasLivresRede().includes(n)){mesaPedido=n;mostrarModalidadeRede();janelaSistema.querySelector(`[data-mesa-rede="${n}"]`)?.focus();}}
    if(b.dataset.usarCupom)aplicarCupomRede(b.dataset.usarCupom);
    if(b.dataset.copiarCupom){try{await navigator.clipboard.writeText(b.dataset.copiarCupom);b.textContent="✓ Cupom copiado!"; b.classList.add("cupom-copiado"); clearTimeout(b.tempoCopia); b.tempoCopia=setTimeout(()=>{b.textContent="Copiar cupom";b.classList.remove("cupom-copiado");},3000);}catch{b.textContent="Copie o código manualmente";}}
    switch(b.dataset.pedidoAcao){case 'resumo':mostrarResumoRede();break;case 'modalidade':mostrarModalidadeRede();break;case 'cupom':aplicarCupomRede(document.getElementById('cupom-rede').value.trim().toUpperCase());break;case 'resgate':recompensaPedido=!recompensaPedido;cupomPedido='';mostrarResumoRede();break;case 'confirmar':confirmarPedidoRede();break;case 'historico':historicoRede();break;}
});
janelaSistema.addEventListener('close',()=>{if(!janelaSistema.open)compraPendente=false;});


// Atendimento e privacidade — acabamento final
function mostrarContatoFinal() {
    painelRede("Fale conosco", `
        <p>Envie sua dúvida, sugestão ou elogio.</p>
        <form id="form-contato-final" novalidate>
            <div class="campo-formulario">
                <label for="contato-nome">Nome</label>
                <input id="contato-nome" name="nome" maxlength="100" required aria-describedby="erro-contato-nome">
                <span class="erro-campo" id="erro-contato-nome" aria-live="polite"></span>
            </div>
            <div class="campo-formulario">
                <label for="contato-email">E-mail</label>
                <input id="contato-email" name="email" type="email" maxlength="150" required aria-describedby="erro-contato-email">
                <span class="erro-campo" id="erro-contato-email" aria-live="polite"></span>
            </div>
            <div class="campo-formulario">
                <label for="contato-mensagem">Mensagem</label>
                <textarea id="contato-mensagem" name="mensagem" rows="4" maxlength="1000" required aria-describedby="erro-contato-mensagem"></textarea>
                <span class="erro-campo" id="erro-contato-mensagem" aria-live="polite"></span>
            </div>
            <button type="submit" class="btn-sistema">Enviar mensagem</button>
        </form>
        <small>Atendimento demonstrativo. Não informe dados pessoais reais. Nenhuma mensagem será enviada externamente.</small>`);
}

janelaSistema.addEventListener("submit", evento => {
    const form = evento.target;
    if (form.id !== "form-contato-final") return;
    evento.preventDefault();
    const nome = form.elements.nome.value.trim();
    const email = form.elements.email.value.trim();
    const mensagem = form.elements.mensagem.value.trim();
    const erros = {
        nome: nome.length < 3 || !/^[\p{L}\s'-]+$/u.test(nome) ? "Informe um nome válido." : "",
        email: !emailValido(email) ? "Informe um e-mail válido." : "",
        mensagem: mensagem.length < 10 ? "Escreva uma mensagem com pelo menos 10 caracteres." : ""
    };
    Object.entries(erros).forEach(([campo, erro]) => {
        form.elements[campo].setAttribute("aria-invalid", String(Boolean(erro)));
        document.getElementById("erro-contato-" + campo).textContent = erro;
    });
    if (Object.values(erros).some(Boolean)) {
        form.querySelector('[aria-invalid="true"]').focus();
        return;
    }
    painelRede("Mensagem registrada!", `<div class="confirmacao-conta">
        <div class="icone-sucesso-conta" aria-hidden="true">✓</div>
        <h3>Obrigada pelo contato!</h3>
        <p>O envio foi simulado com sucesso. Nenhuma mensagem foi transmitida ou armazenada.</p>
        <button type="button" class="btn-sistema fechar-painel">Voltar ao site</button></div>`);
});

paineisSistema.privacidade.conteudo = `
    <h3>Dados e finalidade</h3>
    <p>O navegador armazena a unidade, sacola, cadastro demonstrativo, resumo da senha, aceite dos termos e histórico de pedidos e pontos para simular o atendimento. A sessão é mantida na aba.</p>
    <h3>Compartilhamento e segurança</h3>
    <p>O sistema não envia esses dados a um banco central, não realiza cobranças e não utiliza rastreadores próprios de publicidade. A hospedagem pode registrar dados técnicos de acesso. Não utilize informações pessoais ou senhas reais.</p>
    <h3>Retenção e controle</h3>
    <p>Os dados persistem neste navegador até serem removidos. Em Minha conta, você pode corrigir nome e telefone, alterar senha e excluir o cadastro e pedidos associados. Em Preferências de privacidade, pode apagar todos os dados locais do aplicativo.</p>
    <h3>Atendimento</h3>
    <p>O formulário de contato apenas valida e simula o envio, sem armazenar a mensagem. Este é um ambiente demonstrativo, não um serviço comercial real.</p>`;

function mostrarPrivacidadeFinal() {
    painelRede("Preferências de privacidade", `
        <h3>Armazenamento do site</h3>
        <p>O armazenamento local é necessário para preservar sua sacola, unidade, cadastro e pedidos. Não utilizamos armazenamento opcional para publicidade ou análise de comportamento.</p>
        <p>Você pode apagar os dados locais deste aplicativo quando desejar.</p>
        <button type="button" class="btn-secundario" data-privacidade-final="confirmar">Apagar todos os dados locais</button>
        <button type="button" class="btn-sistema fechar-painel">Voltar</button>`);
}

janelaSistema.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-privacidade-final]");
    if (!botao) return;
    const acao = botao.dataset.privacidadeFinal;
    if (acao === "confirmar") {
        painelRede("Confirmar exclusão", `<div class="aviso-sistema">Esta ação apagará todos os cadastros, pedidos, pontos, sessão, unidade e sacola deste aplicativo neste navegador. Não pode ser desfeita.</div>
            <button type="button" class="btn-sistema" data-privacidade-final="apagar">Apagar definitivamente</button>
            <button type="button" class="btn-secundario" data-privacidade-final="cancelar">Cancelar</button>`);
    } else if (acao === "cancelar") {
        mostrarPrivacidadeFinal();
    } else if (acao === "apagar") {
        try {
            ["carrinho", "unidadeSelecionada", "clientesRaizes", "pedidosRaizes"].forEach(chave => localStorage.removeItem(chave));
            sessionStorage.removeItem("sessaoRaizes");
            location.reload();
        } catch {
            painelRede("Não foi possível apagar", '<p>Tente novamente ou use as configurações de armazenamento do navegador.</p><button class="btn-sistema fechar-painel">Voltar</button>');
        }
    }
});

// Acessibilidade: anúncio de alterações no carrinho e atalho para o conteúdo
const anuncioCarrinhoFinal = document.createElement("div");
anuncioCarrinhoFinal.className = "somente-leitor";
anuncioCarrinhoFinal.setAttribute("role", "status");
anuncioCarrinhoFinal.setAttribute("aria-live", "polite");
document.body.appendChild(anuncioCarrinhoFinal);
new MutationObserver(() => {
    const quantidade = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    anuncioCarrinhoFinal.textContent = `${quantidade} ${quantidade === 1 ? "item" : "itens"} na sacola. Subtotal: ${formatarPreco(calcularTotal())}.`;
}).observe(totalCarrinho, {childList: true, characterData: true, subtree: true});
const principalFinal = document.querySelector("main");
if (principalFinal) {
    principalFinal.id ||= "conteudo-principal";
    principalFinal.tabIndex = -1;
    const atalho = document.createElement("a");
    atalho.className = "atalho-conteudo";
    atalho.href = "#" + principalFinal.id;
    atalho.textContent = "Pular para o conteúdo";
    document.body.prepend(atalho);
    atalho.addEventListener("click", () => principalFinal.focus());
}
