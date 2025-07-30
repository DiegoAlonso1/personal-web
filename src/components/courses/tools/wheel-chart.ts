import { Chart } from 'chart.js/auto';

interface Section {
    id: string;
    title: string;
    value: number;
    color: string;
}

let sections: Section[] = [];
let chart: Chart | null = null;


function updateChart() {
    const ctx = document.getElementById('life-wheel-chart') as HTMLCanvasElement;
    const titleInput = document.getElementById('wheel-title') as HTMLInputElement;
    const title = titleInput?.value || 'Mi Rueda de la Vida';

    // Detectar modo oscuro
    const isDarkMode = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (chart) {
        chart.destroy();
    }


    chart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: sections.map((s) => s.title),
            datasets: [
                {
                    label: title,
                    data: sections.map((s) => s.value),
                    backgroundColor: isDarkMode() ? 'rgba(75, 192, 192, 0.2)' : 'rgba(54, 162, 235, 0.2)',
                    borderColor: sections.map((s) => s.color),
                    borderWidth: 2,
                    pointBackgroundColor: sections.map((s) => s.color),
                },
            ],
        },
        options: {
            plugins: {
                legend: {
                    labels: {
                        color: isDarkMode() ? '#FFFFFF' : '#000000', // Texto de leyenda en modo oscuro/claro
                    },
                },
            },
            scales: {
                r: {
                    angleLines: { color: isDarkMode() ? '#555555' : '#E0E0E0' }, // Líneas de los ángulos
                    grid: { color: isDarkMode() ? '#555555' : '#E0E0E0' }, // Líneas del fondo
                    pointLabels: {
                        color: isDarkMode() ? '#FFFFFF' : '#000000', // Etiquetas de los puntos
                    },
                    suggestedMin: 1, // Rango mínimo sugerido
                    suggestedMax: 10, // Rango máximo sugerido
                    ticks: {
                        backdropColor: isDarkMode() ? '#333333' : '#FFFFFF', // Fondo detrás de los ticks
                        color: isDarkMode() ? '#FFFFFF' : '#000000', // Color de los ticks,
                        stepSize: 1, // Incremento entre valores
                    },
                },
            },
            maintainAspectRatio: false,
        },
    });
}

function updateSectionsFromDOM() {
    const sectionElements = document.querySelectorAll('.section-item');
    sections = Array.from(sectionElements).map((el) => ({
        id: el.getAttribute('data-section-id') || '',
        title: (el.querySelector('.section-title') as HTMLInputElement)?.value || '',
        value: parseInt((el.querySelector('.section-value') as HTMLInputElement)?.value || '0', 10),
        color: (el.querySelector('.section-color') as HTMLInputElement)?.value || '#000000',
    }));

    updateChart();
}

function setupEventListeners() {
    // Actualizar el gráfico al cambiar el título
    document.getElementById('wheel-title')?.addEventListener('input', updateChart);

    // Actualizar secciones desde el DOM al cambiar sus valores
    document.getElementById('sections-container')?.addEventListener('input', (e) => {
        if ((e.target as HTMLElement).matches('.section-title, .section-value, .section-color')) {
            updateSectionsFromDOM();
        }
    });

    // Añadir sección
    document.getElementById('add-section')?.addEventListener('click', () => {
        if (sections.length >= 12) return;

        const newId = (sections.length + 1).toString();
        const newSection: Section = {
            id: newId,
            title: `Nueva Área ${newId}`,
            value: 5,
            color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
        };

        const container = document.getElementById('sections-container');
        const sectionElement = document.createElement('div');
        sectionElement.className = 'section-item text-sm flex items-center gap-2';
        sectionElement.setAttribute('data-section-id', newId);
        sectionElement.innerHTML = `
                <input
                    type="text"
                    value="${newSection.title}"
                    class="section-title text-gray-700 dark:text-gray-300 bg-transparent border-b border-gray-300 dark:border-gray-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none w-24"
                />
                <input
                    type="color"
                    value="${newSection.color}"
                    class="section-color w-8 h-8 rounded cursor-pointer""
                />
                <div class="w-full">
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value="${newSection.value}"
                        class="section-value w-full h-1 bg-gray-200 dark:bg-gray-700 rounded cursor-pointer accent-indigo-600"
                    />
                </div>
                `;
        container?.appendChild(sectionElement);

        updateSectionsFromDOM();
    });


    // Eliminar última sección
    document.getElementById('remove-section')?.addEventListener('click', () => {
        if (sections.length <= 3) return;

        const container = document.getElementById('sections-container');
        container?.lastElementChild?.remove();

        updateSectionsFromDOM();
    });

    // Exportar gráfico como imagen
    document.getElementById('export-wheel')?.addEventListener('click', () => {
        const canvas = document.getElementById('life-wheel-chart') as HTMLCanvasElement;
        const link = document.createElement('a');
        link.download = 'rueda-de-la-vida.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });

    // Actualizar display del valor al cambiar el rango
    document.getElementById('sections-container')?.addEventListener('input', (e) => {
        if ((e.target as HTMLElement).matches('.section-value')) {
            const valueDisplay = (e.target as HTMLElement).parentElement?.querySelector('.value-display');
            if (valueDisplay) {
                valueDisplay.textContent = (e.target as HTMLInputElement).value;
            }
        }
    });
}



// Inicializar el gráfico y los eventos
export function initLifeWheel(initialSections: Section[]) {
    sections = initialSections;
    document.addEventListener('DOMContentLoaded', () => {
        setupEventListeners();
        updateChart();
    });
}



// export function handleSectionValueChange(sectionId: string, newValue: string) {
//     const sectionIndex = sections.findIndex((s) => s.id === sectionId);
//     if (sectionIndex !== -1) {
//         sections[sectionIndex].value = parseInt(newValue);
//         updateChart(); // Actualiza el gráfico al cambiar un valor
//     }
// }