async function calcular() {
    const cantidad = document.getElementById('cantidad').value;
    const precio = document.getElementById('precio').value;
    const resultado = document.getElementById('resultado');
    
    if (!cantidad || !precio) {
        mostrarResultado('Por favor completa todos los campos', true);
        return;
    }
    
    try {
        mostrarResultado('Obteniendo cotización actual...', false, true);
        
        const response = await fetch('https://dolarapi.com/v1/dolares');
        const data = await response.json();
        const oficial = data.find(item => item.casa === 'oficial');
        
        if (!oficial) {
            throw new Error('No se pudo obtener la cotización');
        }
        
        const dolarActual = oficial.venta;
        const valorActual = cantidad * dolarActual;
        const valorCompra = cantidad * precio;
        const ganancia = valorActual - valorCompra;
        
        const resultadoTexto = `Dólar actual oficial: $${dolarActual.toFixed(2)}
Valor total actual: $${valorActual.toFixed(2)}
Valor de compra: $${valorCompra.toFixed(2)}
${ganancia > 0 ? 'Ganancia' : 'Pérdida'}: $${Math.abs(ganancia).toFixed(2)}`;
        
        mostrarResultado(resultadoTexto, false);
        
    } catch (error) {
        mostrarResultado(`Error: ${error.message}`, true);
    }
}

function mostrarResultado(texto, esError = false, esLoading = false) {
    const resultado = document.getElementById('resultado');
    resultado.textContent = texto;
    resultado.style.display = 'block';
    resultado.className = 'resultado';
    
    if (esError) {
        resultado.classList.add('error');
    } else if (esLoading) {
        resultado.classList.add('loading');
    }
}

// Permitir calcular con Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calcular();
    }
});