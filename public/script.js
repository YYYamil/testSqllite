async function guardarCliente() {

    const nombre =
        document.getElementById('nombre').value;

    const telefono =
        document.getElementById('telefono').value;

    await fetch('/guardar', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            nombre,
            telefono
        })

    });

    cargarClientes();
}

async function cargarClientes() {

    const respuesta =
        await fetch('/clientes');

    const clientes =
        await respuesta.json();

    const lista =
        document.getElementById('listaClientes');

    lista.innerHTML = '';

    clientes.forEach(cliente => {

        const li =
            document.createElement('li');

        li.textContent =
            cliente.id +
            ' - ' +
            cliente.nombre +
            ' - ' +
            cliente.telefono;

        lista.appendChild(li);

    });

}

cargarClientes();