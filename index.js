  const botoes = document.querySelectorAll('.botao');

  botoes.forEach((botao, index) => {
    botao.addEventListener('click', () => {
      const resposta = document.querySelectorAll('.resposta')[index];
      resposta.classList.toggle('ativa');
    });
  });