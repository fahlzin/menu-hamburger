const tituloPagina = document.querySelector('.titulo-cardapio');

function gerarCardapio(seletorContainer, listaNomes, listaDescricoes, listaPrecos, caminhoImagens) {
  const container = document.querySelector(seletorContainer);

  listaNomes.forEach((lanche, i) => {
    const div = document.createElement("div");
    div.classList.add("cardapio-item");
    div.innerHTML = `
      <img class="cardapio-item-img" src="${caminhoImagens}/${lanche.toLowerCase().replace(/[\s-]/g, "")}.png" alt="${lanche}">
      <div class="cardapio-descricao">
          <h3 class="cardapio-item-nome">${lanche}</h3>
          <span class="cardapio-item-desc">${listaDescricoes[i]}</span>
          <div class="comprar">
              <span class="preco">${listaPrecos[i]}</span>
              <button class="comprar-btn">Adicionar</button>
          </div>
      </div>
    `;
    container.appendChild(div);
  });
}

const footer = document.querySelector('.rodape');

footer.innerHTML = `
  <div class="footer-menu">
    <a class="footer-link" href=""><img class="footer-link-img" src="" alt="">Fale Conosco</a>
    <a class="footer-link" href=""><img class="footer-link-img" src="" alt="">Dúvidas</a>
    <a class="footer-link" href=""><img class="footer-link-img" src="" alt="">Acesse nosso Instagram</a>
  </div>
  <span class="copyright">© Copyright 2021 - FireBurger - Todos os direitos reservados</span>
`

