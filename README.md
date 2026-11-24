# Lanchonete da Dona Márcia — MVP de pedidos com retirada no balcão

Projeto da disciplina de Gestão Ágil. O cliente faz o pedido pelo celular e a equipe acompanha a fila no painel do balcão.

## Tecnologia

- HTML, CSS e JavaScript puro (sem framework)
- Firebase (Firestore) como banco de dados na nuvem

## Estrutura

```
index.html            1. Cardápio (US01)
carrinho.html         2. Carrinho e envio do pedido (US02, US03)
pedido.html           3. Confirmação e acompanhamento (US03, US07)
painel.html           4. Painel do balcão (US04, US05, US06, US08)
css/style.css         Estilos compartilhados
js/cardapio-data.js   Cardápio fictício (15 itens) para popular o banco
js/firebase-config.js Configuração do Firebase (preencher)
```

## Como rodar

1. Clone o repositório.
2. Abra a pasta no VS Code e instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

## Configurar o Firebase (uma vez, por um integrante)

1. Acesse https://console.firebase.google.com e crie um projeto.
2. Em **Firestore Database**, crie o banco em modo de teste.
3. Em **Configurações do projeto → Seus apps**, adicione um app Web e copie o objeto `firebaseConfig`.
4. Cole os valores em `js/firebase-config.js`.

## Banco de dados (Firestore)

- `itens`: nome, descricao, categoria, preco, esgotado, ativo
- `pedidos`: numero, nome_cliente, telefone, status (recebido | em_preparo | pronto | retirado), total, criado_em, atualizado_em, itens [{item_id, nome, quantidade, preco_unitario}]

## Como trabalhar

- Cada história (USxx) está no quadro do Trello com critérios de aceitação e checklist da Definition of Done.
- Antes de mover um cartão para "Em teste", peça para outro integrante revisar o código.
