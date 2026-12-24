// Procura pelo número do vídeo. A lista já vem pronta no HTML (scripts/gerar_vitrine.py);
// aqui só se rola até o cartão e se acende a borda. Também funciona pelo endereço: /#1.
const form = document.querySelector("form");
const campo = document.querySelector("#numero");
const aviso = document.querySelector(".aviso");
const cartoes = [...document.querySelectorAll(".produto")];

function acender(numero) {
  const alvo = document.getElementById(String(numero));
  cartoes.forEach((c) => c.classList.toggle("achado", c === alvo));
  return alvo;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const numero = parseInt(campo.value.replace(/\D/g, ""), 10);
  aviso.textContent = "";
  if (!numero) {
    aviso.textContent = "Digite o número que aparece no vídeo.";
    campo.focus();
    return;
  }
  const alvo = acender(numero);
  if (!alvo) {
    aviso.textContent = `Ainda não tem o número ${numero} aqui. Confere no vídeo?`;
    return;
  }
  campo.blur(); // fecha o teclado do celular antes de rolar
  history.replaceState(null, "", `#${numero}`);
  alvo.scrollIntoView();
});

// Quem chega por /#4 cai direto no cartão, sem animação.
const doEndereco = () => acender(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
addEventListener("hashchange", doEndereco);
addEventListener("load", doEndereco);
