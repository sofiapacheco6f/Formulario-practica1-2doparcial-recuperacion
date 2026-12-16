//registro
const formPedido = document.querySelector('.pedido-form');

if (formPedido) {
  const carrito = [];

  document.querySelectorAll('.producto').forEach((producto) => {
    const nombre = producto.querySelector('h2').textContent;
    const imagen = producto.querySelector('img').getAttribute('src');
    const [cantidad, tamano] = producto.querySelectorAll('select');
    const boton = producto.querySelector('button');
    let temporizador;

    boton.addEventListener('click', () => {
      if (cantidad.value === '' || tamano.value === '') {
        alert(`Elige la cantidad y el tamaño de tu ${nombre}.`);
        return;
      }

      const repetido = carrito.find(
        (item) => item.nombre === nombre && item.tamano === tamano.value
      );

      if (repetido) {
        repetido.cantidad += Number(cantidad.value);
      } else {
        carrito.push({
          nombre: nombre,
          imagen: imagen,
          tamano: tamano.value,
          cantidad: Number(cantidad.value)
        });
      }

      cantidad.value = '';
      tamano.value = '';

      boton.textContent = '¡Añadido!';
      clearTimeout(temporizador);
      temporizador = setTimeout(() => (boton.textContent = 'Añadir'), 1500);
    });
  });

  formPedido.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = document.querySelector('#nombre');

    if (nombre.value.trim() === '') {
      alert('Escribe tu nombre.');
      nombre.focus();
      return;
    }

    if (carrito.length === 0) {
      alert('Añade al menos un producto antes de registrar.');
      return;
    }

    const entrega = document.querySelector('input[name="entrega"]:checked');
    const pedido = {
      productos: carrito,
      entrega: entrega.value === 'llevar' ? 'Para llevar' : 'En local'
    };

    const cliente = {
      nombre: nombre.value.trim(),
      correo: document.querySelector('#correo').value.trim(),
      pago: document.querySelector('#pago').value
    };

    localStorage.setItem('cliente', JSON.stringify(cliente));
    localStorage.setItem('pedido', JSON.stringify(pedido));
    window.location.href = 'gracias.html';
  });
}

// confirmacion
const lista = document.querySelector('#r-lista');

if (lista) {
  const cliente = JSON.parse(localStorage.getItem('cliente'));
  const pedido = JSON.parse(localStorage.getItem('pedido'));

  if (cliente) {
    document.querySelector('#r-nombre').textContent = cliente.nombre;
    document.querySelector('#r-correo').textContent = cliente.correo;
    document.querySelector('#r-pago').textContent = cliente.pago;
  }

  if (pedido) {
    pedido.productos.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.cantidad} × ${item.nombre} (${item.tamano})`;
      lista.appendChild(li);
    });
    document.querySelector('#r-entrega').textContent = pedido.entrega;
  }
}