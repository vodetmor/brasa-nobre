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

  function cria(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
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

    /* hero: enfeites pendurados + brilho caindo */
    var hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".natal-enfeites")) {
      var enfeites = cria("div", "natal-enfeites");
      enfeites.setAttribute("aria-hidden", "true");
      [["6%", 96, 0], ["13%", 150, 1], ["87%", 118, 2], ["94%", 70, 0]].forEach(function (e, i) {
        var fio = cria("span", "natal-fio natal-fio-" + e[2]);
        fio.style.left = e[0];
        fio.style.height = e[1] + "px";
        fio.style.animationDelay = (i * -1.3) + "s";
        enfeites.appendChild(fio);
      });
      hero.appendChild(enfeites);

      var brilho = cria("div", "natal-brilho");
      brilho.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 26; i++) {
        var p = cria("span");
        var t = 2 + Math.random() * 2.5;
        p.style.left = (Math.random() * 100).toFixed(1) + "%";
        p.style.width = p.style.height = t.toFixed(1) + "px";
        p.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
        p.style.animationDuration = (11 + Math.random() * 10).toFixed(1) + "s";
        p.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
        if (i % 3 === 0) p.className = "ouro";
        brilho.appendChild(p);
      }
      hero.appendChild(brilho);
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
