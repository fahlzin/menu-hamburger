const nomesSobremesas = [
  "Cookie",
  "Cheesecake",
  "Milkshake 500ml",
  "Mousse",
];
const descSobremesas = [
    "Simples, direto e irresistível: 160g de carne bovina premium, queijo cheddar derretido e maionese em um pão brioche dourado.",
    "O clássico da casa: 180g de carne bovina angus, pão brioche artesanal, queijo cheddar, alface, tomate e molho da casa.",
    "Combinação clássica e cremosa com gema perfeita e sabor marcante: 180g de carne bovina, queijo cheddar, ovo frito, pão brioche amanteigado e o molho da casa.",
    "Um hambúrguer robusto e saboroso: 180g de carne bovina, queijo prato, bacon crocante, cebola roxa e maionese defumada.",
];
const valoresSobremesas = [
  'R$00,00',
  'R$00,00',
  'R$00,00',
  'R$00,00',
]

gerarCardapio(".cardapio-lista", nomesSobremesas, descSobremesas, valoresSobremesas, "../assets/imgs/sobremesas");

tituloPagina.textContent = "Sobremesas";