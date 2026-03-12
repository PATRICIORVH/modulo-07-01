const tbody = document.getElementById('tabla-finanzas');
const mensaje = document.getElementById('mensaje');

async function cargarFinanzas() {
  try {
    const response = await fetch('/finanzas');

    if (!response.ok) {
      throw new Error('No se pudo obtener la información de finanzas');
    }

    const data = await response.json();

    if (data.length === 0) {
      mensaje.textContent = 'No hay registros para mostrar.';
      return;
    }

    tbody.innerHTML = data.map(item => `
      <tr>
        <td>${item.nombre}</td>
        <td>${item.me_debe}</td>
        <td>${item.cuotas_cobrar}</td>
        <td>${item.le_debo}</td>
        <td>${item.cuotas_pagar}</td>
      </tr>
    `).join('');
  } catch (error) {
    mensaje.textContent = error.message;
  }
}

cargarFinanzas();
