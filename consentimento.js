// Aviso de medição: o Google Tag Manager só é carregado depois de o visitante aceitar.
// Sem escolha, nada externo é carregado. A escolha fica no próprio navegador (localStorage), sem cookies.
(function () {
  var CHAVE = "alianca-medicao";
  var GTM = "GTM-T2NMZHT5";

  function carregarGtm() {
    if (window.__gtmCarregado) return;
    window.__gtmCarregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM;
    document.head.appendChild(s);
  }

  function guardar(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) {}
  }

  var escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch (e) {}
  if (escolha === "aceito") { carregarGtm(); return; }
  if (escolha === "recusado") return;

  function mostrarAviso() {
    var box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Aviso de medição do site");
    box.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;max-width:560px;margin:0 auto;background:#0d2b33;color:#eef6f6;border-radius:8px;padding:16px 18px;font:15px/1.5 system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.2);z-index:9999";

    var texto = document.createElement("p");
    texto.style.margin = "0 0 12px";
    texto.textContent = "Usamos o Google Tag Manager para medir visitas e melhorar as páginas. Ele só é carregado se você aceitar. Você pode mudar sua escolha depois limpando os dados do site no navegador.";

    var linha = document.createElement("div");
    linha.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";

    function botao(rotulo, principal, acao) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = rotulo;
      b.style.cssText = "font:600 14px system-ui,-apple-system,sans-serif;border-radius:6px;padding:9px 14px;cursor:pointer;border:1px solid " + (principal ? "#e4572e" : "#eef6f6") + ";background:" + (principal ? "#e4572e" : "transparent") + ";color:#fff";
      b.addEventListener("click", function () { acao(); box.remove(); });
      return b;
    }

    linha.appendChild(botao("Aceitar", true, function () { guardar("aceito"); carregarGtm(); }));
    linha.appendChild(botao("Recusar", false, function () { guardar("recusado"); }));
    box.appendChild(texto);
    box.appendChild(linha);
    document.body.appendChild(box);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrarAviso);
  else mostrarAviso();
})();
