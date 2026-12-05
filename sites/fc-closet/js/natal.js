/* =========================================================
   FC CLOSET · decoração de Natal (temporária)
   Liga sozinha até 31/12/2026 23:59 (horário de Brasília).
   A partir de 01/01/2027 00:00 o site volta ao visual normal,
   sem precisar de novo deploy. Para remover de vez: apagar
   js/natal.js, css/natal.css e as duas linhas que os carregam
   em index.html e loja.html.
   ========================================================= */
(function () {
  var FIM = Date.UTC(2027, 0, 1, 3, 0, 0); /* 01/01/2027 00:00 em Brasília (UTC-3) */
  if (Date.now() >= FIM) return;

  var html = document.documentElement;
  html.classList.add("natal");

  var CORES = ["#7A1F2B", "#CFAE74", "#2F4A3A"]; /* vinho, dourado, verde-pinheiro */

  function cria(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
  }

  function f1(n) { return n.toFixed(1); }

  /* ponto da curva quadrática (x0,y0) -> controle (xc,yc) -> (x1,y1) */
  function curva(t, x0, y0, xc, yc, x1, y1) {
    var u = 1 - t;
    return [u * u * x0 + 2 * u * t * xc + t * t * x1, u * u * y0 + 2 * u * t * yc + t * t * y1];
  }

  /* agulhas de pinheiro em volta de um ponto (deterministico, sem sorteio) */
  function agulhas(x, y, r, n, semente) {
    var s = "", i, a, c;
    for (i = 0; i < n; i++) {
      a = (i / n) * Math.PI * 2 + semente;
      c = r * (i % 3 === 0 ? 1 : i % 3 === 1 ? .78 : .6);
      s += '<line x1="' + f1(x) + '" y1="' + f1(y) + '" x2="' + f1(x + Math.cos(a) * c) + '" y2="' + f1(y + Math.sin(a) * c) + '"/>';
    }
    return s;
  }

  function laco(x, y, e) {
    return '<g class="laco" transform="translate(' + f1(x - 17 * e) + ' ' + f1(y - 9 * e) + ') scale(' + e + ')">' +
      '<path d="M17 11C12 3 3 2 3 8s9 5 14 3Z"/><path d="M17 11c5-8 14-9 14-3s-9 5-14 3Z"/>' +
      '<path d="M15.5 12 9 27l4-1.5 2 3 3-15Z"/><path d="M18.5 12 25 27l-4-1.5-2 3-3-15Z"/><circle cx="17" cy="11.5" r="3"/></g>';
  }

  /* festão: cordão de pinheiro com fita dourada, bolas penduradas e laços nas pontas */
  function festao(largura, curvas, cai, escala) {
    var passo = largura / curvas, topo = 14 * escala, fundo = topo + cai * 2;
    var verde = "", fita = "", bolas = "", lacos = "", i, j, x0, x1, xm, p, k = 0;
    for (i = 0; i < curvas; i++) {
      x0 = i * passo; x1 = x0 + passo; xm = x0 + passo / 2;
      /* pinheiro: tufos de agulhas ao longo da curva */
      var tufos = Math.round(passo / (7 * escala));
      for (j = 0; j <= tufos; j++) {
        p = curva(j / tufos, x0, topo, xm, fundo, x1, topo);
        verde += agulhas(p[0], p[1], 11 * escala, 7, j * 1.7 + i);
      }
      /* fita dourada enrolada: onda fina sobre a curva */
      var d = "";
      for (j = 0; j <= tufos; j++) {
        p = curva(j / tufos, x0, topo, xm, fundo, x1, topo);
        d += (j ? "L" : "M") + f1(p[0]) + " " + f1(p[1] + Math.sin(j * 1.2) * 4 * escala) + " ";
      }
      fita += '<path d="' + d + '"/>';
      /* 3 bolas por curva */
      [[.28, 0], [.5, 1], [.72, 0]].forEach(function (b) {
        p = curva(b[0], x0, topo, xm, fundo, x1, topo);
        var bx = p[0], by = p[1] + 6 * escala, fio = (b[1] ? 22 : 10) * escala, rb = (b[1] ? 13 : 9) * escala, cor = CORES[k++ % 3];
        bolas += '<g class="bola" style="animation-delay:' + f1(-k * .7) + 's;transform-origin:' + f1(bx) + 'px ' + f1(by) + 'px">' +
          '<line x1="' + f1(bx) + '" y1="' + f1(by) + '" x2="' + f1(bx) + '" y2="' + f1(by + fio) + '" class="cordao"/>' +
          '<rect x="' + f1(bx - rb * .3) + '" y="' + f1(by + fio - 2 * escala) + '" width="' + f1(rb * .6) + '" height="' + f1(4 * escala) + '" class="tampa"/>' +
          '<circle cx="' + f1(bx) + '" cy="' + f1(by + fio + rb) + '" r="' + f1(rb) + '" fill="' + cor + '" class="globo"/>' +
          '<circle cx="' + f1(bx - rb * .35) + '" cy="' + f1(by + fio + rb * .6) + '" r="' + f1(rb * .25) + '" class="reflexo"/></g>';
      });
    }
    for (i = 0; i <= curvas; i++) lacos += laco(i * passo, topo + 2 * escala, 1.25 * escala);
    return '<svg viewBox="0 0 ' + largura + ' ' + f1(fundo / 2 + topo + 70 * escala) + '" preserveAspectRatio="xMidYMin meet" aria-hidden="true">' +
      '<g class="pinheiro">' + verde + '</g><g class="fita">' + fita + '</g>' + bolas + lacos + '</svg>';
  }

  function poeFestao(onde, classe) {
    var f = cria("div", "natal-festao " + (classe || ""));
    f.setAttribute("aria-hidden", "true");
    f.innerHTML = '<div class="festao-largo">' + festao(1440, 4, 40, 1) + '</div><div class="festao-celular">' + festao(400, 2, 28, .72) + '</div>';
    onde.insertBefore(f, onde.firstChild);
  }

  function selo() {
    var p = cria("p", "natal-selo");
    p.innerHTML = '<span class="natal-selo-traco"></span>Especial de Natal<span class="natal-selo-traco"></span>';
    return p;
  }

  function decora() {
    /* aviso do topo: "Boas festas" em dourado */
    var aviso = document.querySelector(".aviso");
    if (aviso && !aviso.querySelector(".natal-aviso")) {
      aviso.appendChild(cria("span", "natal-aviso", "✦ Boas festas ✦"));
    }

    /* estrelinha dourada junto ao logo */
    var logo = document.querySelector(".topo .logo");
    if (logo && !logo.querySelector(".natal-estrela")) {
      var estrela = cria("span", "natal-estrela");
      estrela.setAttribute("aria-hidden", "true");
      logo.appendChild(estrela);
    }

    /* hero (página inicial): festão, selo "Especial de Natal" e brilho caindo */
    var hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".natal-festao")) {
      poeFestao(hero, "no-hero");
      var txt = hero.querySelector(".hero-txt");
      if (txt) txt.insertBefore(selo(), txt.firstChild);

      var brilho = cria("div", "natal-brilho");
      brilho.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 40; i++) {
        var p = cria("span");
        var t = 2 + Math.random() * 3.5;
        p.style.left = (Math.random() * 100).toFixed(1) + "%";
        p.style.width = p.style.height = t.toFixed(1) + "px";
        p.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
        p.style.animationDuration = (10 + Math.random() * 10).toFixed(1) + "s";
        p.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
        if (i % 3 === 0) p.className = "ouro";
        brilho.appendChild(p);
      }
      hero.appendChild(brilho);
    }

    /* página da loja: festão e selo no cabeçalho */
    var cabeca = document.querySelector(".loja-cabeca");
    if (cabeca && !cabeca.querySelector(".natal-festao")) {
      cabeca.classList.add("natal-cabeca");
      poeFestao(cabeca, "na-loja");
      var sobre = cabeca.querySelector(".sobretitulo");
      cabeca.insertBefore(selo(), sobre || cabeca.firstChild.nextSibling);
    }

    /* faixa: mensagem de festas no mesmo ritmo de "Moda ✦ Estilo ✦ Você" */
    var faixa = document.querySelector(".faixa");
    if (faixa && !faixa.dataset.natal) {
      faixa.dataset.natal = "1";
      faixa.innerHTML = '<span>Presenteie</span><span class="faixa-ponto">✦</span><span>Celebre</span><span class="faixa-ponto">✦</span><span>Você</span>';
    }

    /* rodapé: votos de boas festas */
    var rodape = document.querySelector(".rodape");
    if (rodape && !rodape.querySelector(".natal-votos")) {
      var votos = cria("p", "natal-votos", "Boas festas e um 2027 cheio de estilo");
      var logoRodape = rodape.querySelector(".logo-rodape");
      rodape.insertBefore(votos, logoRodape ? logoRodape.nextSibling : rodape.firstChild);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decora);
  else decora();
})();
