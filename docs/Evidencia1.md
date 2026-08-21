# Evidencia 1 

## Clase 18 de Agosto 2026 

### Estructura del Proyecto

```
bus-rent/
├── css/
│   ├── styles.css    
├── docs/
│   └── 00_PREPARACION_ENTORINO.md
│   └── Evidencia1.md
├── js/
│   └── app.js
├── index.js
```

### Código desarrollado 

#### index.html
```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bus-Rent | Renta de Autobuses</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous" />
    <link rel="stylesheet" href="./css/styles.css" />
</head>

<body>
    <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
        <div class="container">
            <a class="navbar-brand fw-bold" href="./index.html">
                Bus-Rent
            </a>
            <span class="navbar-text text-white--50">
                Renta de Autobuses
            </span>
        </div>
    </nav>
    <header class=" hero-section">
        <div class="container py-5">
            <div class="row align-items-center min-vh-50">
                <div class="col-lg-7">
                    <span class="badge text-bg-warning mb-3">
                        Proyecto de Repaso
                    </span>
                    <h1 class="display-4 fw-bold">
                        Encuentra el Autobús Perfecto para tu Viaje
                    </h1>
                    <p class="lead text-secondary mb-4">
                        Consulta Unidades Disponibles y Renta el Autobús que Mejor se Adapte a tus Necesidades
                    </p>
                    <a href="#catalog" class="btn btn-primary btn-lg">
                        Explorar Unidades
                    </a>
                </div>
                <div class="col-lg-5 text-center mt-4 mt-lg-0">
                    <div class="bus-hero-icon">
                        🚌
                    </div>
                </div>
            </div>
        </div>
    </header>
    <main>
        <section id="catalog" class="container py-5">
            <div class="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <p class="text-primary fw-bold mb-1">
                        Catálogo de Autobuses
                    </p>
                    <h2 class="fw-bold mb-0">
                        Autobuses Disponibles
                    </h2>
                </div>
                <span id="bus-count" class="badge rounded-pill text-bg-dark">
                    0 Autobuses
                </span>
            </div>
            <div id="bus-container" class="row g-4"></div>
        </section>
        <section id="selection-section" class="container pb-5 d-none">
            <div class="card border-0 shadow">
                <div class="car-body p-4">
                    <h3 class="h4 fw-bold">
                        Autobus Seleccionado
                    </h3>
                    <div id="selected-bus"></div>
                </div>
            </div>
        </section>


    </main>
    <footer class="bg-dark text-white py-4">
        <div class="container text-center">
            <small>&copy; 2026 Bus-Rent. Todos los derechos reservados |
                Desarrollado por Omar Frias
            </small>
        </div>
    </footer>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
        crossorigin="anonymous"></script>
    <script type="module" src="./js/app.js"></script>
</body>

</html>
```

#### styles.css
```css
:root {
    --busrent-bg: #F5F7FB;
}

html {
    scroll-behavior: smooth;
}

body {
    background-color: var(--busrent-bg);
    min-height: 100vh;
}

.hero-section {
    background: linear-gradient(135deg, #FFFF 0%, #EEF4FF 100%)
}

.min-vh-50 {
    min-height: 50vh;
}

.bus-hero-icon {
    font-size: clamp(7rem, 15vw, 12rem);
    line-height: 1;
}

.bus-card {
    border: 0;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.bus-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 1rem 2rem rgba(0 0 0 / 10%);
}

.bus-icon {
    width: 64px;
    height: 64px;
    display: grid;
    place-items: center;
    border-radius: 1rem;
    background: #EEF4FF;
    font-size: 2rem;
}

.feature-pill {
    display: inline-block;
    margin: 0.15rem;
    padding: 0.25rem 0.55rem;
    border-radius: 999px;
    background: #F0F1F3;
    font-size: 0.8rem;
    color: #555;
}
```

#### app.js
```js
const buses = [
    {
        id: 'BUS-001',
        name: 'Mercedes Sprinter',
        type: 'Ejecutivo',
        seats: 20,
        price: 5500,
        status: 'available',
        feature: [
            'Aire Acondicionado', 'Wifi', 'USB'
        ]
    },
    {
        id: 'BUS-002',
        name: 'Volvo 9800',
        type: 'Lujo',
        seats: 40,
        price: 8500,
        status: 'available',
        feature: [
            'Aire Acondicionado', 'Wifi', 'USB', 'Baño', 'Asientos Reclinables'
        ]
    },
    {
        id: 'BUS-003',
        name: 'Mercedes Sprinter',
        type: 'Ejecutivo',
        seats: 15,
        price: 4800,
        status: 'unavailable',
        feature: [
            'Aire Acondicionado', 'Wifi', 'USB', 'Pantalla LED'
        ]
    },
    {
        id: 'BUS-004',
        name: 'Scania K360',
        type: 'Estándar',
        seats: 45,
        price: 3200,
        status: 'available',
        feature: [
            'Aire Acondicionado', 'USB'
        ]
    },
    {
        id: 'BUS-005',
        name: 'Iveco Daily',
        type: 'Ejecutivo',
        seats: 18,
        price: 5000,
        status: 'maintenance',
        feature: [
            'Aire Acondicionado', 'Wifi', 'USB', 'Asientos Reclinables'
        ]
    }
]

const busContainer = document.querySelector('#bus-container')
const busCount = document.querySelector('#bus-count')
const selectionSection = document.querySelector('#selection-section')
const selectedBusContainer = document.querySelector('#selection-bus')

const formatCurrency = value => {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN"
    }).format(value)
}

const buildFeature = features => {
    return features.map(
        feature => `
        <span class="feature-pill">
        ${feature}
        </span>`
    ).join('')
}

const renderBuses = () => {
    busCount.textContent = `${buses.length} unidades`
    busContainer.innerHTML = buses.map(
        bus => `
                    <div class= "col-md-6 col-lg-4">
                <article class="card bus-card shadow-sm h-100">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="bus-icon">
                                🚌
                            </div>
                            <span class="badge text-bg-seccess">
                                Disponible
                            </span>
                        </div>
 
                        <p class="text-primary fw-bold small mb-1">
                            ${bus.type.toUpperCase()}
                        </p>
 
                        <h3 class="h4 fw-bold">
                            ${bus.name}
                        </h3>
 
                        <p class="text-secondary mb-2">
                            Código: ${bus.id}
                        </p>
 
                        <p class="mb-3">
                            <strong>
                                ${bus.seats}
                            </strong>
                            pasajeros
                        </p>
 
                        <div class="mb-4">
                            ${buildFeatures(bus.features)}
                        </div>
 
                    </div>
                </article>
            </div>
        `
    )
}
```