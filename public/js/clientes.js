const lista = document.getElementById('lista-clientes');
const mensaje = document.getElementById('mensaje');

async function cargarClientes() {
  try {
    const response = await fetch('/clientes');

    if (!response.ok) {
      throw new Error('No se pudo obtener la información de clientes');
    }

    const data = await response.json();

    if (data.length === 0) {
      mensaje.textContent = 'No hay clientes para mostrar.';
      return;
    }

    lista.innerHTML = data.map(cliente => `
      <li>
        ${cliente.id} - ${cliente.nombre} - ${cliente.email} - ${cliente.ciudad}
      </li>
    `).join('');
  } catch (error) {
    mensaje.textContent = error.message;
  }
}

cargarClientes();
