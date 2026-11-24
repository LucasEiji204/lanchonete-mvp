// Cardápio fictício da Lanchonete da Dona Márcia (15 itens).
// Usado para popular a coleção "itens" do Firestore e para testes.
const CARDAPIO = [
  { id: "x-burguer",       categoria: "Lanches",    nome: "X-Burguer",                   descricao: "Pão, hambúrguer, queijo e molho da casa", preco: 18.00, esgotado: false },
  { id: "x-salada",        categoria: "Lanches",    nome: "X-Salada",                    descricao: "X-Burguer com alface, tomate e maionese",  preco: 20.00, esgotado: false },
  { id: "x-bacon",         categoria: "Lanches",    nome: "X-Bacon",                     descricao: "X-Burguer com bacon crocante",            preco: 23.00, esgotado: false },
  { id: "misto-quente",    categoria: "Lanches",    nome: "Misto quente",                descricao: "Pão de forma, presunto e queijo na chapa", preco: 10.00, esgotado: false },
  { id: "bauru",           categoria: "Lanches",    nome: "Bauru",                       descricao: "Pão francês, rosbife, queijo e tomate",   preco: 14.00, esgotado: false },
  { id: "coxinha",         categoria: "Salgados",   nome: "Coxinha de frango",           descricao: "",                                         preco: 7.00,  esgotado: false },
  { id: "pastel-carne",    categoria: "Salgados",   nome: "Pastel de carne",             descricao: "",                                         preco: 9.00,  esgotado: false },
  { id: "pastel-queijo",   categoria: "Salgados",   nome: "Pastel de queijo",            descricao: "",                                         preco: 8.50,  esgotado: false },
  { id: "pao-de-queijo",   categoria: "Salgados",   nome: "Pão de queijo (porção com 5)", descricao: "",                                        preco: 8.00,  esgotado: false },
  { id: "refrigerante",    categoria: "Bebidas",    nome: "Refrigerante lata 350 ml",    descricao: "",                                         preco: 6.00,  esgotado: false },
  { id: "suco-laranja",    categoria: "Bebidas",    nome: "Suco natural de laranja 300 ml", descricao: "",                                      preco: 8.00,  esgotado: false },
  { id: "agua",            categoria: "Bebidas",    nome: "Água mineral 500 ml",         descricao: "",                                         preco: 4.00,  esgotado: false },
  { id: "cafe",            categoria: "Bebidas",    nome: "Café expresso",               descricao: "",                                         preco: 5.00,  esgotado: false },
  { id: "brigadeiro",      categoria: "Sobremesas", nome: "Brigadeiro",                  descricao: "",                                         preco: 3.50,  esgotado: false },
  { id: "bolo-de-pote",    categoria: "Sobremesas", nome: "Bolo de pote (chocolate)",    descricao: "",                                         preco: 9.00,  esgotado: false }
];
