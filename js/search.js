// Sistema de búsqueda de certificados
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const searchResults = document.getElementById('searchResults');

// Base de datos de ejemplo de certificados
const certificadosDB = {
    '12345678': {
        nombre: 'Juan Pérez García',
        certificados: [
            {
                curso: 'Administración Pública',
                fecha: '15 de Enero 2025',
                codigo: 'CERT-ADM-2025-001',
                horas: '120 horas'
            },
            {
                curso: 'Excel Avanzado',
                fecha: '20 de Diciembre 2024',
                codigo: 'CERT-TEC-2024-089',
                horas: '60 horas'
            }
        ]
    },
    '87654321': {
        nombre: 'María García López',
        certificados: [
            {
                curso: 'Contabilidad General',
                fecha: '20 de Febrero 2025',
                codigo: 'CERT-CONT-2025-045',
                horas: '90 horas'
            }
        ]
    },
    '11223344': {
        nombre: 'Carlos López Martínez',
        certificados: [
            {
                curso: 'Marketing Digital',
                fecha: '30 de Noviembre 2024',
                codigo: 'CERT-MKT-2024-112',
                horas: '80 horas'
            },
            {
                curso: 'Diseño Gráfico',
                fecha: '5 de Enero 2025',
                codigo: 'CERT-DIS-2025-003',
                horas: '100 horas'
            },
            {
                curso: 'Inglés Intermedio',
                fecha: '15 de Octubre 2024',
                codigo: 'CERT-ING-2024-078',
                horas: '120 horas'
            }
        ]
    },
    '55667788': {
        nombre: 'Ana Rodríguez Silva',
        certificados: [
            {
                curso: 'Gestión Educativa',
                fecha: '10 de Marzo 2025',
                codigo: 'CERT-EDU-2025-067',
                horas: '110 horas'
            }
        ]
    },
    '99887766': {
        nombre: 'Pedro Sánchez Torres',
        certificados: [
            {
                curso: 'Derecho Laboral',
                fecha: '25 de Febrero 2025',
                codigo: 'CERT-DER-2025-034',
                horas: '95 horas'
            },
            {
                curso: 'Gestión de Recursos Humanos',
                fecha: '18 de Enero 2025',
                codigo: 'CERT-RRHH-2025-021',
                horas: '85 horas'
            }
        ]
    }
};

// Función principal de búsqueda
function buscarCertificado() {
    const documento = searchInput.value.trim();
    
    // Validar que se ingresó algo
    if (!documento) {
        mostrarError('Por favor, ingresa tu número de documento');
        return;
    }
    
    // Validar que solo sean números
    if (!/^\d+$/.test(documento)) {
        mostrarError('El número de documento debe contener solo números');
        return;
    }
    
    // Buscar en la base de datos
    const resultado = certificadosDB[documento];
    
    if (resultado) {
        mostrarResultados(resultado);
    } else {
        mostrarNoEncontrado();
    }
}

// Mostrar resultados encontrados
function mostrarResultados(data) {
    const certificadosHTML = data.certificados.map(cert => `
        <div class="certificado-encontrado">
            <div class="certificado-header">
                <h4>${cert.curso}</h4>
                <span class="certificado-badge">Certificado</span>
            </div>
            <div class="certificado-info">
                <p><strong>📅 Fecha de emisión:</strong> ${cert.fecha}</p>
                <p><strong>🔖 Código:</strong> ${cert.codigo}</p>
                <p><strong>⏱️ Duración:</strong> ${cert.horas}</p>
            </div>
            <button class="btn btn-primary" onclick="descargarCertificado('${cert.codigo}', '${cert.curso}')">
                📥 Descargar Certificado
            </button>
        </div>
    `).join('');
    
    searchResults.innerHTML = `
        <div class="resultado-exito">
            <div class="exito-header">
                <span class="exito-icon">✅</span>
                <h3>¡Certificados encontrados!</h3>
            </div>
            <p class="resultado-nombre"><strong>Nombre:</strong> ${data.nombre}</p>
            <p class="resultado-total">Se encontraron <strong>${data.certificados.length}</strong> certificado(s)</p>
        </div>
        
        <div class="certificados-lista">
            ${certificadosHTML}
        </div>
    `;
    
    searchResults.classList.add('active');
    searchResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Mostrar mensaje de no encontrado
function mostrarNoEncontrado() {
    searchResults.innerHTML = `
        <div class="resultado-error">
            <span class="error-icon">❌</span>
            <h3>No se encontraron certificados</h3>
            <p>No hay certificados registrados con el número de documento ingresado.</p>
            <div class="error-sugerencias">
                <h4>Sugerencias:</h4>
                <ul>
                    <li>Verifica que el número sea correcto</li>
                    <li>Asegúrate de haber completado el curso</li>
                    <li>Los certificados se emiten en 48 horas</li>
                    <li>Si el problema persiste, <a href="contacto.html">contáctanos</a></li>
                </ul>
            </div>
        </div>
    `;
    
    searchResults.classList.add('active');
    searchResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    searchResults.innerHTML = `
        <div class="resultado-advertencia">
            <span class="advertencia-icon">⚠️</span>
            <p>${mensaje}</p>
        </div>
    `;
    
    searchResults.classList.add('active');
}

// Función para descargar certificado
function descargarCertificado(codigo, curso) {
    // Simular descarga
    const confirmacion = confirm(`¿Deseas descargar el certificado de "${curso}"?\n\nCódigo: ${codigo}`);
    
    if (confirmacion) {
        // Aquí iría la lógica real para descargar el PDF
        alert(`Descargando certificado...\n\nCódigo: ${codigo}\n\nEn un sistema real, esto generaría y descargaría el PDF del certificado.`);
        
        // Simular proceso de descarga
        console.log(`Descargando certificado ${codigo} - ${curso}`);
    }
}

// Event Listeners
if (searchButton) {
    searchButton.addEventListener('click', buscarCertificado);
}

if (searchInput) {
    // Buscar al presionar Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            buscarCertificado();
        }
    });
    
    // Limpiar resultados cuando se modifica el input
    searchInput.addEventListener('input', () => {
        if (searchInput.value.trim() === '') {
            searchResults.classList.remove('active');
            searchResults.innerHTML = '';
        }
    });
}

// Estilos CSS adicionales para los resultados (agregar al archivo certificados.css)
const estilosResultados = `
<style>
.resultado-exito {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 2rem;
    border-radius: 16px;
    margin-bottom: 2rem;
    text-align: center;
}

.exito-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.exito-icon {
    font-size: 3rem;
}

.resultado-nombre, .resultado-total {
    font-size: 1.125rem;
    margin-top: 0.5rem;
}

.certificados-lista {
    display: grid;
    gap: 1.5rem;
}

.certificado-encontrado {
    background: white;
    border: 2px solid rgba(99, 102, 241, 0.2);
    border-radius: 16px;
    padding: 1.5rem;
    transition: all 0.3s ease;
}

.certificado-encontrado:hover {
    border-color: var(--primary);
    box-shadow: 0 8px 24px rgba(99, 102, 241, 0.15);
    transform: translateY(-2px);
}

.certificado-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.certificado-header h4 {
    font-size: 1.5rem;
    color: var(--primary);
    margin: 0;
}

.certificado-badge {
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    padding: 0.375rem 1rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 600;
}

.certificado-info {
    margin-bottom: 1.5rem;
}

.certificado-info p {
    margin: 0.5rem 0;
    color: var(--text-gray);
    font-size: 1rem;
}

.resultado-error {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    padding: 2rem;
    border-radius: 16px;
    text-align: center;
}

.error-icon {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
}

.resultado-error h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.resultado-error p {
    font-size: 1.125rem;
    margin-bottom: 1.5rem;
}

.error-sugerencias {
    background: rgba(255, 255, 255, 0.15);
    padding: 1.5rem;
    border-radius: 12px;
    text-align: left;
    margin-top: 1.5rem;
}

.error-sugerencias h4 {
    margin-bottom: 1rem;
}

.error-sugerencias ul {
    list-style: none;
    padding: 0;
}

.error-sugerencias li {
    padding: 0.5rem 0;
    padding-left: 1.5rem;
    position: relative;
}

.error-sugerencias li::before {
    content: '→';
    position: absolute;
    left: 0;
    font-weight: bold;
}

.error-sugerencias a {
    color: white;
    text-decoration: underline;
    font-weight: 600;
}

.resultado-advertencia {
    background: rgba(245, 158, 11, 0.15);
    border: 2px solid #f59e0b;
    color: #92400e;
    padding: 1.5rem;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 1rem;
}

.advertencia-icon {
    font-size: 2rem;
}

@media (max-width: 768px) {
    .certificado-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }
    
    .certificado-badge {
        align-self: flex-start;
    }
}
</style>
`;
