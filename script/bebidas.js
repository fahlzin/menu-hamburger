const nomesBebidas = [
  "Coca Cola lata 350ml",
  "Guaraná lata 350ml",
  "Pepsi lata 350ml",
  "Cerveja lata 350ml",
  "Cerveja Longneck 330ml",
  "Água 500 ml",
  "Suco de Laranja 500ml",
  "Suco de Morango 500ml",
  "Suco de Abacaxi 500ml",
];
const descBebidas = [
    "Simples, direto e irresistível: 160g de carne bovina premium, queijo cheddar derretido e maionese em um pão brioche dourado.",
    "O clássico da casa: 180g de carne bovina angus, pão brioche artesanal, queijo cheddar, alface, tomate e molho da casa.",
    "Combinação clássica e cremosa com gema perfeita e sabor marcante: 180g de carne bovina, queijo cheddar, ovo frito, pão brioche amanteigado e o molho da casa.",
    "Um hambúrguer robusto e saboroso: 180g de carne bovina, queijo prato, bacon crocante, cebola roxa e maionese defumada.",
    "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
    "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
    "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
    "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
    "Duas camadas de sabor intenso com toque defumado: dois hamburgueres com 150g de carne bovina, pão brioche, cheddar duplo, bacon defumado e molho barbecue.",
];
const valoresBebidas = [
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
]

gerarCardapio(".cardapio-lista", nomesBebidas, descBebidas, valoresBebidas, "../assets/imgs/bebidas");

tituloPagina.textContent = "Bebidas";