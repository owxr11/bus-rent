# Evidencia 3

## Clase 25 de Agosto 2026 

### Codigo desarrollado o modificado 

index.html
``` html
             <div class="row align-items-center min-vh-50">
                 <div class="col-lg-7">
                     <span class="badge text-bg-warning mb-3">
+                        Busca tu proximo viaje 🏖
                     </span>
                     <h1 class="display-4 fw-bold">
+                        Autobuses para grupos, empresas y turismo
                     </h1>
                     <p class="lead text-secondary mb-4">
+                        Seleccona una ruta, fecha y número de pasajeros
                     </p>
                 </div>
                 <div class="col-lg-5 text-center mt-4 mt-lg-0">
                     <div class="bus-hero-icon">
             </div>
         </div>
     </header>
+    <main clas="containwe py-5">
+        <section class="card border-0 shadow-sm mb-5">
+            <div class="card-body p-4 p-lg-5">
+                <h2 class="h3 fw-bold mb-4">
+                    Buscar Autobús
+                </h2>
+                <form id="search-form">
+                    <div class="row g-3">
+                        <div class="col-lg-5">
+                            <label for="route" class="form-label">Ruta</label>
+                            <select id="route" required class="form-select">
+                                <option value="">
+                                    Cargando rutas...
+                                </option>
+                            </select>
+                        </div>
+                        <div class="col-mb-6 col-lg-3">
+                            <label for="travel-date" class="form-label">Fecha</label>
+                            <input id="travel-date" required type="date" class="form-control">
+                        </div>
+                        <div class="col-mb-6 col-lg-2">
+                            <label for="passengers" class="form-label">Pasajeros</label>
+                            <input id="pasajeros" required type="number" class="form-control" min="1" max="70"
+                                value="1">
+                        </div>
+                        <div class="col-lg-2 d-flex-align-items-end">
+                            <button type="submit" class="btn btn-primary w-100">Buscar</button>
+                        </div>
+                    </div>
+                </form>
+            </div>
+        </section>
+
+        <section>
             <div class="d-flex justify-content-between align-items-end mb-4">
                 <div>
                     <p class="text-primary fw-bold mb-1">
+                        RESULTADOS
                     </p>
                     <h2 class="fw-bold mb-0">
                         Autobuses Disponibles
                     0 Autobuses
                 </span>
             </div>
+            <div id="status-message" class="alert alert-info">
+                Selecciona los datos el viaje
+            </div>
             <div id="bus-container" class="row g-4"></div>
         </section>
         <section id="selection-section" class="container pb-5 d-none">
                 </div>
             </div>
         </section>
     </main>
     <footer class="bg-dark text-white py-4">
         <div class="container text-center">
```
app.js
``` js 
+import { getBuses } from './buses.js'
+import { getRoutes } from './routes.js'
+
+let buses = []
+let routes = []
+let selectedBus = null
+let selectedRoute = null
+
+
+// Variables nuevas del form 
+const searchForm = document.querySelector('#search-form')
+const routeSelect = document.querySelector('#route')
+const travelDateInput = document.querySelector('#travel-date')
+const passengersInput = document.querySelector('#passengers')
+
+const statusMessage = document.querySelector('#status-message')

const busContainer = document.querySelector('#bus-container')
const busCount = document.querySelector('#bus-count')
const selectionSection = document.querySelector('#selection-section')
const selectedBusContainer = document.querySelector('#selected-bus')
 
+// Funciones Nuevas 
+const setMinimumDate = () => {
+    const today = new Date().toISOString().split('T')[0]
+
+    travelDateInput.min = today
+}
+
+const renderRoutes = () => {
+    routeSelect.innerHTML = `
+    <option value="">
+        Selecciona una ruta
+    </option>
+    `
+
+    routes.forEach(route => {
+        routeSelect.innerHTML =
+            `
+            <option value="${route.id}">
+            ${route.origin}
+            ⮕
+            ${route.destination}
+            </option>
+        `
+    })
+}
+
+//Fin Funciones Nuevas 
+
const formatCurrency = value => {
     return new Intl.NumberFormat("es-MX", {
         style: "currency",
        const buildFeature = features => {
     ).join('')
 }
 
+const renderBuses = busList => {
+    // Queda Igual
     busCount.textContent = `${buses.length} unidades`
+
+    //Fucion nueva 
+    if (busList.length === 0) {
+        busContainer.innerHTML = ''
+        statusMessage.className = 'alert alert-warning'
+        statusMessage.textContent = 'No existen autobuses con capacidad suficiente'
+    }
+
+    statusMessage.className = 'alert alert-success'
+    statusMessage.textContent = `Encontramos ${busList.length} opcion(es)`
+    //
+
+    busContainer.innerHTML = busList.map(
         bus => `
                     <div class= "col-md-6 col-lg-4">
                 <article class="card bus-card shadow-sm h-100">
                 const renderBuses = () => {
                                 Disponible
                             </span>
                         </div>
+
                         <p class="text-primary fw-bold small mb-1">
                             ${bus.type.toUpperCase()}
                         </p>
+
                         <h3 class="h4 fw-bold">
                             ${bus.name}
                         </h3>
+
                         <p class="text-secondary mb-2">
                             Código: ${bus.id}
                         </p>
+
                         <p class="mb-3">
                             <strong>
                                 ${bus.seats}
                             </strong>
                             pasajeros
                         </p>
+
                         <div class="mb-4">
                             ${buildFeature(bus.feature)}
                         </div>
            const selectBus = busId => {
         behavior: "smooth"
     })
 }
+// Funcion Nueva 
+const handleSearch = event => {
+    event.preventDefaul()
+    const routeId = routeSelect.value
+    const travelDate = travelDateInput.value
+    const passengers = Number(passengersInput.value)
+    if (!routeId || !travelDate || !passengers) {
+        statusMessage.className = 'alert alert-danger'
+        statusMessage.textContent = 'Completa todos los datos'
+        return
+    }
+    selectedRoute = routes.find(route => route.id === routeId)
+    selectBus = null
+    selectionSection.classList.add('d-none')
+    const availableBuses = buses.filter(bus => {
+        bus.status === 'available' && Number(bus.seats) >= passengers
+    })
+    renderBuses(availableBuses)
+}
+
+const initialize = async () => {
+    try {
+        statusMessage.className = 'alert alert-info'
+        statusMessage.textContent = 'Cargando información de la BD...';
+
+        [buses, routes] = await Promise.all([
+            getBuses(),
+            getRoutes()
+        ])
+
+        renderRoutes()
+
+        busContainer.innerHTML = ''
+        busContainer.textContent = `${buses.length} unidades registradas`
+
+        statusMessage.className = 'alert alert-info'
+        statusMessage.textContent = 'Selecciona ruta, fecha y pasajeros para poder buscar...'
+
+    } catch (error) {
+        console.log(error)
+        statusMessage.className = 'alert alert-danger'
+        statusMessage.textContent = 'No fue posible cargar la informacion de la base de datos'
+    }
+}
+
+searchForm.addEventListener('submit', handleSearch)
+
+setMinimumDate()
+initialize()
+//
```

### Archivos Nuevos 

seed.hmtl
``` html 
<!doctype html>
<html lang="es">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>
        BusRent | Seed Firebase
    </title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
</head>

<body class="bg-light">
    <main class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-7">
                <div class="card border-0 shadow">
                    <div class="card-body p-5">
                        <span class="badge text-bg-warning mb-3">
                            Herramienta académica
                        </span>
                        <h1 class="fw-bold">
                            🚌 BusRent
                        </h1>
                        <h2 class="h4 text-secondary mb-4">
                            Inicialización de Firestore
                        </h2>
                        <p>
                            Este script insertará toda
                            la información necesaria
                            para trabajar hasta la
                            sesión 2.
                        </p>
                        <hr>
                        <h3 class="h5">
                            Se crearán:
                        </h3>
                        <ul>
                            <li>
                                Colección
                                <code>buses
              </li>
              <li>
                4 autobuses
              </li>
              <li>
                Colección
                <code>routes</code>
                            </li>
                            <li>
                                4 rutas
                            </li>
                        </ul>
                        <div class="alert alert-warning">
                            Si ya existen datos en
                            <code>buses</code>
                            o
                            <code>routes</code>,
                            serán eliminados y
                            recreados.
                        </div>
                        <button id="seed-button" class="btn btn-primary btn-lg">
                            Insertar datos en Firebase
                        </button>
                        <div id="seed-status" class="alert alert-secondary mt-4">
                            Listo para ejecutar.
                        </div>

                        <hr>

                        <a href="./index.html" class="btn btn-outline-secondary">
                            Ir a BusRent
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <script type="module" src="./js/seed.js"></script>
</body>

</html></code>

```

seed.js
``` js
import {
    collection,
    doc,
    setDoc,
    getDocs,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

import {
    db
} from "./firebase.js";

/**
 * Datos iniciales de autobuses
 */
const buses = [
    {
        id: "BUS-001",
        name: "Mercedes Sprinter",
        type: "Ejecutivo",
        seats: 20,
        price: 5500,
        status: "available",
        features: [
            "Aire acondicionado",
            "WiFi",
            "USB"
        ]
    },
    {
        id: "BUS-002",
        name: "Volvo 9800",
        type: "Turismo",
        seats: 45,
        price: 9500,
        status: "available",
        features: [
            "Aire acondicionado",
            "WiFi",
            "Baño",
            "Pantallas"
        ]
    },
    {
        id: "BUS-003",
        name: "Irizar i8",
        type: "Premium",
        seats: 50,
        price: 12000,
        status: "available",
        features: [
            "Asientos reclinables",
            "WiFi",
            "Baño",
            "Pantallas",
            "USB"
        ]
    },
    {
        id: "BUS-004",
        name: "Scania Touring",
        type: "Turismo Plus",
        seats: 48,
        price: 10500,
        status: "available",
        features: [
            "Aire acondicionado",
            "WiFi",
            "Baño",
            "USB",
            "Pantallas"
        ]
    }
];

/**
 * Datos iniciales de rutas
 */
const routes = [
    {
        id: "LEON-QRO",
        origin: "León, Gto.",
        destination: "Querétaro, Qro.",
        distance: 170,
        duration: "2h 30min",
        routePrice: 2500,
        active: true
    },
    {
        id: "LEON-CDMX",
        origin: "León, Gto.",
        destination: "Ciudad de México",
        distance: 390,
        duration: "5h",
        routePrice: 4500,
        active: true
    },
    {
        id: "SAL-GDL",
        origin: "Salamanca, Gto.",
        destination: "Guadalajara, Jal.",
        distance: 260,
        duration: "3h 30min",
        routePrice: 3500,
        active: true
    },
    {
        id: "QRO-SMA",
        origin: "Querétaro, Qro.",
        destination: "San Miguel de Allende, Gto.",
        distance: 65,
        duration: "1h 15min",
        routePrice: 1800,
        active: true
    }
];

/**
 * Inserta autobuses
 */
async function seedBuses() {

    console.log("Insertando autobuses...");

    for (const bus of buses) {

        const {
            id,
            ...data
        } = bus;

        await setDoc(
            doc(
                db,
                "buses",
                id
            ),
            data
        );

        console.log(
            `Autobús insertado: ${id}`
        );
    }
}

/**
 * Inserta rutas
 */
async function seedRoutes() {

    console.log("Insertando rutas...");

    for (const route of routes) {

        const {
            id,
            ...data
        } = route;

        await setDoc(
            doc(
                db,
                "routes",
                id
            ),
            data
        );

        console.log(
            `Ruta insertada: ${id}`
        );
    }
}

/**
 * Elimina todos los documentos
 * de una colección.
 *
 * Solo se utiliza para la práctica
 * y facilitar que el seed pueda
 * ejecutarse nuevamente.
 */
async function clearCollection(
    collectionName
) {

    console.log(
        `Limpiando ${collectionName}...`
    );

    const snapshot =
        await getDocs(
            collection(
                db,
                collectionName
            )
        );

    for (
        const documentSnapshot
        of snapshot.docs
    ) {

        await deleteDoc(
            doc(
                db,
                collectionName,
                documentSnapshot.id
            )
        );
    }
}

/**
 * Ejecuta el seed completo
 */
async function seedDatabase() {

    const seedButton =
        document.querySelector(
            "#seed-button"
        );

    const status =
        document.querySelector(
            "#seed-status"
        );

    try {

        seedButton.disabled = true;

        seedButton.textContent =
            "Insertando...";

        status.className =
            "alert alert-info";

        status.textContent =
            "Preparando Firestore...";

        /**
         * Para poder ejecutar varias
         * veces la práctica.
         */
        await clearCollection(
            "buses"
        );

        await clearCollection(
            "routes"
        );

        await seedBuses();

        await seedRoutes();

        status.className =
            "alert alert-success";

        status.innerHTML = `
      <strong>
        Base de datos preparada correctamente.
      </strong>

      


      ${buses.length}
      autobuses insertados.

      


      ${routes.length}
      rutas insertadas.
    `;

        console.log(
            "Seed completado."
        );

    }
    catch (error) {

        console.error(
            "Error ejecutando seed:",
            error
        );

        status.className =
            "alert alert-danger";

        status.textContent =
            "Ocurrió un error al insertar los datos. Revisa la consola.";

    }
    finally {

        seedButton.disabled = false;

        seedButton.textContent =
            "Insertar datos nuevamente";

    }
}

document
    .querySelector(
        "#seed-button"
    )
    .addEventListener(
        "click",
        seedDatabase
    );
```