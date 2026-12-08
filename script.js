// =====================================================
// TRATAMENTO GLOBAL DE IMAGENS QUEBRADAS (FALLBACK)
// =====================================================
window.addEventListener(
  "error",
  (e) => {
    const t = e.target;

    // Se for uma <img> e ainda não recebeu o fallback
    if (t?.tagName === "IMG" && !t.dataset.fb) {
      t.dataset.fb = "1"; // Evita loop infinito de erros

      const src = t.getAttribute("src") || "";
      const emoji = src.includes("bebida")
        ? "🥤"
        : src.includes("carrinho")
          ? "🛒"
          : "🍔";

      // Gera o SVG de substituição com o emoji correspondente
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='420'>
            <rect width='100%' height='100%' fill='#24211c'/>
            <text x='50%' y='50%' font-size='110' text-anchor='middle' dominant-baseline='central'>${emoji}</text>
        </svg>`;

      t.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    }
  },
  true,
); // 'true' captura o erro na fase de disparo (obrigatório para mídia)

window.addEventListener("load", () => {
  const video = document.createElement("video");
  const divVideo = document.querySelector(".hero");

  console.log(video);

  // Configurações básicas
  video.src = "./assets/video/video.webm";
  video.controls = false;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";

  // Estilos opcionais
  video.width = 800;
  video.style.maxWidth = "100%";
  video.style.display = "block";

  video.style.opacity = 0;

  video.addEventListener("canplaythrough", () => {
    video.style.opacity = 1;
  });

  // Inserir no DOM
  divVideo.appendChild(video);

  video.play();
});

// =====================================================
// SISTEMA DE CARRINHO DE COMPRAS
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.demoOn) return;
  document.body.dataset.demoOn = "1";

  // ESTADO E REFERÊNCIAS DO DOM
  const cart = [];
  const $ = (id) => document.getElementById(id); // Função auxiliar para selecionar elementos
  const modal = $("cart-modal");
  const cartItem = $("cart-item");
  const cartTotal = $("cart-total");
  const counter = $("cart-counter");

  // UTILITÁRIOS
  const fmt = (n) => n.toFixed(2);

  const toast = (msg) => {
    if (window.Toastify) {
      Toastify({
        text: msg,
        duration: 2500,
        close: true,
        gravity: "top",
        position: "center",
        style: { background: "#221d17" },
      }).showToast();
    } else {
      const t = document.createElement("div");
      t.className = "toast-demo";
      t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2200);
    }
  };

  // =====================================================
  // PERSISTÊNCIA DO CARRINHO (ISOLADO)
  // =====================================================
  const salvarCarrinho = () => {
    localStorage.setItem("burger_cart", JSON.stringify(cart));
  };

  const carregarCarrinho = () => {
    const salvo = localStorage.getItem("burger_cart");
    if (!salvo) return;
    const dados = JSON.parse(salvo);
    if (Array.isArray(dados)) {
      cart.length = 0;
      cart.push(...dados);
    }
  };

  // =====================================================
  // FUNCAO PRINCIPAL RENDERIZAR CARRINHO
  // =====================================================
  const render = () => {
    if (!cartItem) return;
    cartItem.innerHTML = "";

    let total = 0,
      count = 0;

    cart.forEach((it, idx) => {
      total += it.price * it.qty;
      count += it.qty;

      const row = document.createElement("div");
      row.innerHTML = `
                <div style="flex:1">
                    <strong>${it.name}</strong><br>
                    <small>R$ ${fmt(it.price)} x${it.qty}</small>
                </div>
                <div style="display:flex; gap:6px">
                    <button class="btn-less">−</button>
                    <button class="btn-more">+</button>
                    <button class="btn-rm">Remover</button>
                </div>
            `;

      // Eventos dos botões do item
      row.querySelector(".btn-less").onclick = () => {
        it.qty--;
        if (it.qty <= 0) cart.splice(idx, 1);
        salvarCarrinho();
        render();
      };
      row.querySelector(".btn-more").onclick = () => {
        it.qty++;
        salvarCarrinho();
        render();
      };
      row.querySelector(".btn-rm").onclick = () => {
        cart.splice(idx, 1);
        salvarCarrinho();
        render();
      };

      cartItem.appendChild(row);
    });

    // Atualiza totais e contador
    if (cartTotal) cartTotal.textContent = fmt(total);
    if (counter) {
      counter.textContent = count || "";
      counter.style.display = count > 0 ? "inline-flex" : "none";
    }
  };

  // ADICIONAR ITEM
  document.querySelectorAll(".add-to-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price"));

      const ex = cart.find((i) => i.name === name);
      if (ex) ex.qty++;
      else cart.push({ name, price, qty: 1 });

      salvarCarrinho();
      render();
      toast(`${name} adicionado!`);
    });
  });

  // CONTROLES DO MODAL
  $("cart-btn")?.addEventListener("click", () => {
    render();
    modal.style.display = "flex";
  });
  $("close-modal-btn")?.addEventListener(
    "click",
    () => (modal.style.display = "none"),
  );
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // =====================================================
  // BUSCAR CEP
  // =====================================================
  const cepInput = $("cep-input");
  const addr = $("address");

  cepInput?.addEventListener("blur", async () => {
    const cep = cepInput.value.replace(/\D/g, "");
    if (cep.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const d = await res.json();
        if (!d.erro && addr)
          addr.value = `${d.logradouro},${d.bairro}, ${d.localidade}-${d.uf}`;
      } catch {}
    }
  });

  // =====================================================
  // FORMA DE PAGAMENTO (PIX ESTÁTICO E TROCO)
  // =====================================================
  const paymentMethod = $("payment-method");
  const pixBox = $("pix-box");
  const changeBox = $("change-box");
  const copyPixBtn = $("copy-pix-btn");
  const pixKeyText = $("pix-key-text");

  const atualizarCamposPagamento = () => {
    const metodo = paymentMethod?.value || "";

    if (pixBox) pixBox.classList.toggle("hidden", metodo !== "Pix");
    if (changeBox) changeBox.classList.toggle("hidden", metodo !== "Dinheiro");
  };

  paymentMethod?.addEventListener("change", atualizarCamposPagamento);

  copyPixBtn?.addEventListener("click", async () => {
    const chave = pixKeyText?.textContent.trim();
    if (!chave) return;

    try {
      await navigator.clipboard.writeText(chave);
      toast("Chave Pix copiada!");
    } catch {
      toast("Não foi possível copiar automaticamente");
    }
  });

  // CHECKOUT / FINALIZAÇÃO
  $("checkout-btn")?.addEventListener("click", () => {
    const num = $("address-number");
    const warn = $("address-warn");
    const metodo = paymentMethod?.value || "";

    if (cart.length === 0) return toast("Carrinho vazio!");
    if (!addr?.value.trim() || !num?.value.trim()) {
      warn?.classList.remove("hidden");
      return toast("Digite seu endereço completo");
    }
    if (!metodo) return toast("Selecione a forma de pagamento");
    if (!checkRestaurantOpen()) {
      return toast("O restaurante está fechado no momento!");
    }

    warn?.classList.add("hidden");

    const telefoneLoja = "5517999999999"; // 55 + DDD + número

    const itens = cart
      .map((it) => `• ${it.name} x${it.qty} - R$ ${fmt(it.price * it.qty)}`)
      .join("\n");
    const totalPedido = cart.reduce((s, it) => s + it.price * it.qty, 0);

    const mensagem = [
      "Olá! Quero fazer um pedido:",
      "",
      itens,
      "",
      `Total: R$ ${fmt(totalPedido)}`,
      `Pagamento: ${metodo}`,
      ...(metodo === "Dinheiro" && $("change-value")?.value.trim()
        ? [`Troco para: R$ ${$("change-value").value.trim()}`]
        : []),
      "",
      `Endereço: ${addr.value.trim()}, ${num.value.trim()}`,
      `CEP: ${cepInput?.value.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${telefoneLoja}?text=${encodeURIComponent(mensagem)}`,
      "_blank",
    );

    modal.style.display = "none";

    cart.length = 0;
    salvarCarrinho();
    render();
  });
});

// =====================================================
// BIBLIOTECA SWIPER
// =====================================================
const swiperLanches = new Swiper(".swiper-lanches", {
  slidesPerView: 1.15, // mobile: mostra 1 card + um pedaço do próximo
  spaceBetween: 16,
  grabCursor: true,
  loop: true,
  pagination: {
    el: ".swiper-lanches .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 2.1,
      spaceBetween: 24,
    },

    992: {
      slidesPerView: 2.5,
      spaceBetween: 24,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 32,
    },
  },
});

const swiperBedidas = new Swiper(".swiper-bebidas", {
  slidesPerView: 1.15, // mobile: mostra 1 card + um pedaço do próximo
  spaceBetween: 16,
  grabCursor: true,
  loop: true,
  pagination: {
    el: ".swiper-bebidas .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 2.1,
      spaceBetween: 24,
    },

    992: {
      slidesPerView: 2.5,
      spaceBetween: 24,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 32,
    },
  },
});

// =====================================================
// BIBLIOTECA  ScrollReveals
// =====================================================

ScrollReveal().reveal(".hero-titulo", {
  origin: "left",
  distance: "20%",
  duration: 1500,
  opacity: 0,
  reset: true,
  delay: 0, // atraso em ms (ex: 200)
  duration: 1500, // duração em ms (ex: 1000)
  interval: 0, // intervalo entre vários elementos em ms (ex: 100)
  easing: "ease",
});

ScrollReveal().reveal(".hero-descricao", {
  origin: "right",
  distance: "20%",
  duration: 1500,
  opacity: 0,
  reset: true,
  delay: 0, // atraso em ms (ex: 200)
  duration: 1500, // duração em ms (ex: 1000)
  interval: 0, // intervalo entre vários elementos em ms (ex: 100)
  easing: "ease",
});

ScrollReveal().reveal(".hero-acoes", {
  origin: "bottom",
  distance: "20%",
  duration: 2000,
  opacity: 0,
  reset: true,
  delay: 2, // atraso em ms (ex: 200)
  duration: 1500, // duração em ms (ex: 1000)
  interval: 0, // intervalo entre vários elementos em ms (ex: 100)
  easing: "ease",
});

ScrollReveal().reveal("h2", {
  origin: "right",
  distance: "20%",
  duration: 2000,
  opacity: 0,
  reset: true,
  delay: 0, // atraso em ms (ex: 200)
  duration: 1500, // duração em ms (ex: 1000)
  interval: 0, // intervalo entre vários elementos em ms (ex: 100)
  easing: "ease",
});

ScrollReveal().reveal(".swiper", {
  origin: "left",
  distance: "20%",
  duration: 2000,
  opacity: 0,
  reset: true,
  delay: 1, // atraso em ms (ex: 200)
  duration: 1500, // duração em ms (ex: 1000)
  interval: 0, // intervalo entre vários elementos em ms (ex: 100)
  easing: "ease",
});

function checkRestaurantOpen() {
  const data = new Date();
  const hora = data.getHours();
  return hora >= 18 && hora <= 22;
}

// =====================================================
// HORARIO DE FUNCIONAMENTO DO BURGER
// =====================================================
const openItem = document.getElementById("date-span");
const isOpen = checkRestaurantOpen();

if (openItem) {
  if (isOpen) {
    openItem.classList.remove("horario-fechado");
    openItem.classList.add("horario-aberto");
  } else {
    openItem.classList.remove("horario-aberto");
    openItem.classList.add("horario-fechado");
  }
}
