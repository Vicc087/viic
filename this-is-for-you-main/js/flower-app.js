// ========================================
// FLOWER APP - Aplicación de flores
// ========================================

class FlowerApp {
    constructor() {
        this.init();
    }

    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.setupBodyAnimation();
    }

    setupBodyAnimation() {
        // Remover la clase container del body al cargar
        document.body.classList.remove('container');
    }
}

// Inicializar la aplicación cuando el DOM esté listo
const flowerApp = new FlowerApp();
