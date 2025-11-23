// INFORMATION EXPERT

// Versão errada 

class ItemErrado {
  constructor(descricao, preco, quantidade) {
    this.descricao = descricao;
    this.preco = preco;
    this.quantidade = quantidade;
  }
}

class PedidoErrado {
  constructor() {
    this.itens = [];
  }

  adicionarItem(item) {
    this.itens.push(item);
  }
}

// Função solta que faz o cálculo do total 
function calcularTotalPedidoErrado(pedido) {
  let total = 0;
  for (const item of pedido.itens) {
    total += item.preco * item.quantidade;
  }
  return total;
}

function rodarVersaoErradaInformationExpert() {
  console.log("Information Expert – Versão errada");

  const pedido = new PedidoErrado();
  pedido.adicionarItem(new ItemErrado("Camiseta", 50, 2));
  pedido.adicionarItem(new ItemErrado("Calça", 120, 1));

  const total = calcularTotalPedidoErrado(pedido);
  console.log("Total do pedido (errado): R$", total);
}

// Versão correta

class Item {
  constructor(descricao, preco, quantidade) {
    this.descricao = descricao;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  getSubtotal() {
    return this.preco * this.quantidade;
  }
}

class Pedido {
  constructor() {
    this.itens = [];
  }

  adicionarItem(item) {
    this.itens.push(item);
  }

  calcularTotal() {
    let total = 0;
    for (const item of this.itens) {
      total += item.getSubtotal(); 
    }
    return total;
  }
}

function rodarVersaoCorretaInformationExpert() {
  console.log("\nInformation Expert – Versão correta");

  const pedido = new Pedido();
  pedido.adicionarItem(new Item("Camiseta", 50, 2));
  pedido.adicionarItem(new Item("Calça", 120, 1));

  const total = pedido.calcularTotal();
  console.log("Total do pedido (correto): R$", total);
}

rodarVersaoErradaInformationExpert();
rodarVersaoCorretaInformationExpert();
