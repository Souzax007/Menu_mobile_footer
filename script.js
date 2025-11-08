const botoes = document.querySelectorAll('.btn');
const circulo = document.querySelector('.circulo');

function moverCirculo(botao) {
  const larguraBotao = botao.offsetWidth;
  const posicao = botao.offsetLeft + (larguraBotao / 2) - (circulo.offsetWidth / 2);
  circulo.style.left = `${posicao}px`;
}

botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    botoes.forEach(b => b.classList.remove('active'));
    botao.classList.add('active');
    moverCirculo(botao);
  });
});

window.addEventListener('load', () => {
  const ativo = document.querySelector('.btn.active');
  if (ativo) moverCirculo(ativo);
});
