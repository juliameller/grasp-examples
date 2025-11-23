// POLYMORPHISM

// Versão errada 

class FreteServiceErrado {
    calcularFrete(tipoEntrega, distanciaEmKm) {
      if (tipoEntrega === "normal") {
        return distanciaEmKm * 2;
      } else if (tipoEntrega === "expresso") {
        return distanciaEmKm * 5;
      } else {
        throw new Error("Tipo de entrega inválido");
      }
    }
  }
  
  function rodarVersaoErradaPolymorphism() {
    console.log("Polymorphism – Versão errada");
  
    const service = new FreteServiceErrado();
    console.log("Frete normal (errado): R$", service.calcularFrete("normal", 10));
    console.log("Frete expresso (errado): R$", service.calcularFrete("expresso", 10));
  }
  
  // Versão correta
  
  class CalculadoraFrete {
    calcular(distanciaEmKm) {
      throw new Error("Método calcular() deve ser implementado");
    }
  }
  
  class FreteNormal extends CalculadoraFrete {
    calcular(distanciaEmKm) {
      return distanciaEmKm * 2;
    }
  }
  
  class FreteExpresso extends CalculadoraFrete {
    calcular(distanciaEmKm) {
      return distanciaEmKm * 5; 
    }
  }
  
  class FreteService {
    constructor(calculadoraFrete) {
      this.calculadoraFrete = calculadoraFrete;
    }
  
    calcularFrete(distanciaEmKm) {
      return this.calculadoraFrete.calcular(distanciaEmKm); 
    }
  }
  
  function rodarVersaoCorretaPolymorphism() {
    console.log("\nPolymorphism – Versão correta");
  
    const freteNormal = new FreteService(new FreteNormal());
    const freteExpresso = new FreteService(new FreteExpresso());
  
    console.log("Frete normal (correto): R$", freteNormal.calcularFrete(10));
    console.log("Frete expresso (correto): R$", freteExpresso.calcularFrete(10));
  }
  
  rodarVersaoErradaPolymorphism();
  rodarVersaoCorretaPolymorphism();
  