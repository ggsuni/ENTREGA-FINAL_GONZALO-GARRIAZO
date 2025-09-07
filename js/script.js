(function () {
  const storageKey = "carrito";
  const cartasDisponibles = [
    { id: 1, nombre: "Pikachu", precio: 30 },
    { id: 2, nombre: "Charizard", precio: 55 },
  ];

  const tiendaSection = document.getElementById("tienda");
  const carritoSection = document.getElementById("carritoSection");
  const respuestaBienvenida = document.getElementById("respuestaBienvenida");
  const seleccionCarta = document.getElementById("seleccionCarta");
  const mensajeOferta = document.getElementById("mensajeOferta");
  const carritoLista = document.getElementById("carritoLista");
  const resumenCompra = document.getElementById("resumenCompra");

  let carrito = [];

  function cargarCarrito() {
    try {
      const s = localStorage.getItem(storageKey);
      carrito = s ? JSON.parse(s) : [];
    } catch (e) {
      console.warn("localStorage no disponible:", e);
      carrito = [];
    }
  }
  function guardarCarrito() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(carrito));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
  }
  function limpiarStorageCarrito() {
    try {
      localStorage.removeItem(storageKey);
    } catch (e) {
      console.warn("No se pudo limpiar localStorage:", e);
    }
  }

  function mostrarCarrito() {
    carritoLista.innerHTML = "";
    carrito.forEach((carta) => {
      const li = document.createElement("li");
      li.textContent = `${carta.nombre} - S/${carta.precio}`;
      carritoLista.appendChild(li);
    });
  }

  window.comenzar = function (primeraVez) {
    respuestaBienvenida.textContent = primeraVez
      ? "¡Bienvenido! Puedes crear tu cuenta para acumular puntos."
      : "¡Bienvenido de nuevo! Puedes iniciar sesión si deseas.";
    tiendaSection.style.display = "block";
    carritoSection.style.display = "block";
  };

  window.agregarCarta = function (ev) {
    ev.preventDefault();
    const id = parseInt(seleccionCarta.value, 10);
    if (isNaN(id)) return false;
    const carta = cartasDisponibles.find((c) => c.id === id);
    if (!carta) return false;

    carrito.push(carta);
    guardarCarrito();
    mostrarCarrito();

    mensajeOferta.textContent =
      carta.precio > 50
        ? `¡${carta.nombre} tiene un 20% de descuento por superar los S/50!`
        : `La oferta no aplica para ${carta.nombre}.`;

    seleccionCarta.value = "";
    return false;
  };

  window.vaciarCarrito = function () {
    carrito.length = 0;
    limpiarStorageCarrito();
    mostrarCarrito();
    resumenCompra.textContent = "";
    mensajeOferta.textContent = "Carrito vacío con éxito ✅";
    console.log(
      "Carrito vaciado. localStorage:",
      localStorage.getItem(storageKey)
    );
  };

  window.finalizarCompra = function () {
    if (carrito.length === 0) {
      resumenCompra.textContent = "Tu carrito está vacío.";
      return;
    }
    const total = carrito.reduce((s, c) => s + c.precio, 0);
    const cantidad = carrito.length;
    const nombres = carrito.map((c) => c.nombre).join(", ");
    resumenCompra.textContent = `Tu total a pagar es de S/${total} por ${cantidad} producto${
      cantidad > 1 ? "s" : ""
    }: ${nombres}.`;
  };

  cargarCarrito();
  mostrarCarrito();
})();
