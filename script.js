//Clases con herencia ---
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }
  hablar() {
    return `${this.nombre} hace un sonido.`;
  }
}
class Perro extends Animal {
  hablar() {
    return `${this.nombre} ladra: ¡Guau Guau!`;
  }
}
class Vehiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }
  descripcion() {
    return `Vehículo: ${this.marca} ${this.modelo}`;
  }
}
class Auto extends Vehiculo {
  descripcion() {
    return `Auto: ${this.marca} ${this.modelo} con motor a gasolina.`;
  }
}
class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
  }
  informacion() {
    return `${this.nombre} gana ${this.salario} al mes.`;
  }
}
class Gerente extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }
  informacion() {
    return `${this.nombre} es gerente del departamento de ${this.departamento} y gana ${this.salario} al mes.`;
  }
}
class Figura {
  constructor(color) {
    this.color = color;
  }
  mostrarColor() {
    return `Color de la figura: ${this.color}`;
  }
}
class Circulo extends Figura {
  constructor(color, radio) {
    super(color);
    this.radio = radio;
  }
  area() {
    return `Área del círculo: ${(Math.PI * this.radio ** 2).toFixed(2)}`;
  }
}
class Dispositivo {
  constructor(nombre) {
    this.nombre = nombre;
  }
  encender() {
    return `${this.nombre} está encendido.`;
  }
}
class Celular extends Dispositivo {
  encender() {
    return `${this.nombre} está encendido y listo para usarse.`;
  }
}

// Funciones DOM 
const resultados = document.getElementById('resultados');

function mostrarMensaje(mensaje) {
  const div = document.createElement('div');
  div.classList.add('resultado');
  div.textContent = mensaje;
  resultados.appendChild(div);
}

document.getElementById('btnPerro').addEventListener('click', () => {
  const perro = new Perro('Firulais');
  mostrarMensaje(perro.hablar());
});

document.getElementById('btnAuto').addEventListener('click', () => {
  const auto = new Auto('Toyota', 'Corolla');
  mostrarMensaje(auto.descripcion());
});

document.getElementById('btnGerente').addEventListener('click', () => {
  const gerente = new Gerente('María', 5000, 'Ventas');
  mostrarMensaje(gerente.informacion());
});

document.getElementById('btnCirculo').addEventListener('click', () => {
  const circulo = new Circulo('Rojo', 5);
  mostrarMensaje(circulo.mostrarColor());
  mostrarMensaje(circulo.area());
});

document.getElementById('btnCelular').addEventListener('click', () => {
  const celular = new Celular('Samsung Galaxy');
  mostrarMensaje(celular.encender());
});

document.getElementById('btnLimpiar').addEventListener('click', () => {
  resultados.innerHTML = '';
});