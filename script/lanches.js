const nomesLanches = [
  "Cheese Only",
  "Classic Prime",
  "Egg Burger",
  "Bacon Supreme",
  "Double Bacon",
  "Prime Rib",
  "Truffle Burger",
  "Pepper Jack Melt",
  "The Boss Burger",
  "Crispy Chicken",
  "Fire Chicken",
  "Veggie Garden",
];

const descLanches = [
  "Simples, direto e irresistível: 160g de carne bovina premium, queijo cheddar derretido e maionese em um pão brioche dourado.",
  "O clássico da casa: 180g de carne bovina angus, pão brioche artesanal, queijo cheddar, alface, tomate e molho da casa.",
  "Combinação clássica e cremosa com gema perfeita e sabor marcante: 180g de carne bovina, queijo cheddar, ovo frito, pão brioche amanteigado e o molho da casa.",
  "Um hambúrguer robusto e saboroso: 180g de carne bovina, queijo prato, bacon crocante, cebola roxa e maionese defumada.",
  "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
  "Sabor americano autêntico com toque agridoce e defumado: 200g de costela, queijo cheddar, cebola caramelizada, bacon e molho barbecue artesanal.",
  "Sofisticado e aromático: 170g de carne bovina black angus, queijo suíço, cogumelos salteados e maionese de trufas.",
  "Sabor levemente picante, equilibrado com cremosidade e frescor: 160g de carne bovina, queijo pepper jack, picles e maionese de alho.",
  "O hambúrguer dos amantes de carne: 220g de carne bovina premium, queijo cheddar duplo, bacon artesanal, cebola caramelizada e molho especial.",
  "Frango crocante por fora e suculento por dentro: Filé de frango empanado (160g), queijo prato, maionese temperada e alface americana.",
  "Ardente e saboroso: Filé de frango grelhado (170g), queijo cheddar, pimenta jalapeño e molho picante da casa.",
  "Leve e nutritivo: Hambúrguer vegetal de grão-de-bico e lentilha (150g), queijo minas, rúcula e maionese verde.",
];

const valoresLanches = [
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
];

gerarCardapio(".cardapio-lista", nomesLanches, descLanches, valoresLanches, "./assets/imgs/burgers");

tituloPagina.textContent = "Hamburguers";