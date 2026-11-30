// ==========================
// VARIÁVEIS GLOBAIS
// ==========================
let productList;
let cartList;
let totalEl;

let cartCount;
let miniList;
let miniTotal;

let btnFinalizar;
let mensagemCompra;
let abaPagamento;
let btnConfirmarPagamento;
let btnCancelarPagamento;

let carrinho = [];

// ==========================
// DADOS DOS PRODUTOS
// ==========================
// ==========================
// DADOS DOS PRODUTOS
// ==========================
const produtos = [
    {
      id: 1,
      nome: "Smartphone",
      preco: 1500,
      imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80"
    },
    {
      id: 2,
      nome: "Camiseta",
      preco: 80,
      imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80"
    },
    {
      id: 3,
      nome: "Relógio",
      preco: 250,
      imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
    }
  ];
  
  produtos.push({
    id: 4,
    nome: "Tênis",
    preco: 700,
    imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
  });

// ==========================
// RENDERIZAÇÃO DOS PRODUTOS
// ==========================
function renderizarProdutos() {
  if (!productList) return;

  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p>R$ ${produto.preco}</p>
      <button>Adicionar ao carrinho</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      adicionarAoCarrinho(produto.id);
    });

    productList.appendChild(card);
  });
}

// ==========================
// ADICIONAR PRODUTO AO CARRINHO
// ==========================
function adicionarAoCarrinho(id) {
  const itemNoCarrinho = carrinho.find(item => item.id === id);

  if (itemNoCarrinho) {
    itemNoCarrinho.quantidade += 1;
  } else {
    const produto = produtos.find(p => p.id === id);
    carrinho.push({ ...produto, quantidade: 1 });
  }

  salvarCarrinho();
}

// ==========================
// RENDERIZAÇÃO DO CARRINHO PRINCIPAL
// ==========================
function renderizarCarrinho() {
  if (!cartList || !totalEl) return;

  cartList.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, index) => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.nome} ${item.quantidade}x - R$ ${subtotal}</span>
      <button>Remover</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      carrinho.splice(index, 1);
      salvarCarrinho();
    });

    cartList.appendChild(li);
  });

  totalEl.textContent = `Total: R$ ${total}`;
}

// ==========================
// MINI CARRINHO
// ==========================
function atualizarMiniCarrinho() {
  if (!cartCount || !miniList || !miniTotal) return;

  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
  cartCount.textContent = totalItens;

  miniList.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;

    const li = document.createElement("li");
    li.textContent = `${item.nome} (${item.quantidade}x) - R$ ${subtotal}`;
    miniList.appendChild(li);
  });

  miniTotal.textContent = `Total: R$ ${total}`;
}

// ==========================
// PAGAMENTO E CHECKOUT
// ==========================
function abrirPagamento() {
  if (carrinho.length === 0) {
    mensagemCompra.textContent = "Seu carrinho está vazio!";
    mensagemCompra.style.color = "red";
    return;
  }

  mensagemCompra.textContent = "";
  abaPagamento.style.display = "block";
}

function confirmarPagamento() {
  const opcaoSelecionada = document.querySelector('input[name="pagamento"]:checked').value;

  mensagemCompra.textContent = `Compra realizada com sucesso via ${opcaoSelecionada}!`;
  mensagemCompra.style.color = "green";

  abaPagamento.style.display = "none";

  carrinho = [];
  salvarCarrinho();
}

// ==========================
// PERSISTÊNCIA (LOCALSTORAGE)
// ==========================
function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
  atualizarMiniCarrinho();
}

// ==========================
// INICIALIZAÇÃO DO SISTEMA
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  productList = document.getElementById("product-list");
  cartList = document.getElementById("cart-list");
  totalEl = document.getElementById("total");

  cartCount = document.getElementById("cart-count");
  miniList = document.getElementById("mini-cart-list");
  miniTotal = document.getElementById("mini-total");

  btnFinalizar = document.getElementById("finalizar-compra");
  mensagemCompra = document.getElementById("mensagem-compra");
  abaPagamento = document.getElementById("aba-pagamento");
  btnConfirmarPagamento = document.getElementById("confirmar-pagamento");
  btnCancelarPagamento = document.getElementById("cancelar-pagamento");

  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  renderizarProdutos();
  renderizarCarrinho();
  atualizarMiniCarrinho();

  if (btnFinalizar && btnConfirmarPagamento && btnCancelarPagamento) {
    btnFinalizar.addEventListener("click", abrirPagamento);
    btnConfirmarPagamento.addEventListener("click", confirmarPagamento);
    btnCancelarPagamento.addEventListener("click", () => {
      abaPagamento.style.display = "none";
    });
  }
});
