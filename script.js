let carrito = [];

const CARPETA_IMAGENES = "imagenes";

const RUTAS_IMAGENES = {
    vestidoRosa: `${CARPETA_IMAGENES}/vestido-rosa-nuevo.jpg`,
    blusaElegante: `${CARPETA_IMAGENES}/blusa-elegante.jpg`,
    bolsoModerno: `${CARPETA_IMAGENES}/bolso-moderno.jpg`,
    zapatosTacon: `${CARPETA_IMAGENES}/zapatos-tacon.jpg`,
    abrigoMinimal: `${CARPETA_IMAGENES}/abrigo-minimal.jpg`,
    camisaMinimal: `${CARPETA_IMAGENES}/camisa-minimal.jpg`,
    pantalonMinimal: `${CARPETA_IMAGENES}/pantalon-minimal.jpg`,
    vestidoNegro: `${CARPETA_IMAGENES}/vestido-negro.jpg`,
    taconesRojos: `${CARPETA_IMAGENES}/zapatos-esenciales-rojos-tacon.jpg`,
    tenisMinimal: `${CARPETA_IMAGENES}/tenis-minimal.jpg`,
    faldaMinimal: `${CARPETA_IMAGENES}/falda-minimal.jpg`,
    sacoElegante: `${CARPETA_IMAGENES}/saco-elegante.jpg`,
    sandaliasMinimal: `${CARPETA_IMAGENES}/sandalias-minimal.jpg`,
    bolsaNegra: `${CARPETA_IMAGENES}/bolsa-negra.jpg`,
    jeans: `${CARPETA_IMAGENES}/jeans-azules.jpg`,
    cardigan: `${CARPETA_IMAGENES}/ropa-03.jpg`,
    chaquetaCuero: `${CARPETA_IMAGENES}/chaqueta-cuero.jpg`,
    chaquetaDenim: `${CARPETA_IMAGENES}/chaqueta-denim.jpg`,
    vestidoVerde: `${CARPETA_IMAGENES}/vestido-azul.jpg`,
    vestidoMorado: `${CARPETA_IMAGENES}/ropa-10.jpg`,
    vestidoRojoEstampado: `${CARPETA_IMAGENES}/vestido-lunares.jpg`,
    vestidoRojoLargo: `${CARPETA_IMAGENES}/vestido-verde-nuevo.jpg`,
    corbata: `${CARPETA_IMAGENES}/camisa-lino.jpg`,
    camisaRayas: `${CARPETA_IMAGENES}/camisa-rayas.jpg`,
    camisaBotones: `${CARPETA_IMAGENES}/camisa-verde.jpg`,
    chaquetas: `${CARPETA_IMAGENES}/ropa-08.jpg`,
    sueter: `${CARPETA_IMAGENES}/chompa-beige.jpg`,
    camisetaEstampada: `${CARPETA_IMAGENES}/accesorio-05.jpg`,
    camisetaBlanca: `${CARPETA_IMAGENES}/blusa-mint.jpg`,
    blazer: `${CARPETA_IMAGENES}/blazer-gris.jpg`,
    pantalonBlanco: `${CARPETA_IMAGENES}/pantalon-blanco-17394915.jpg`,
    pantalonBeige: `${CARPETA_IMAGENES}/pantalon-gris.jpg`,
    pantalonAncho: `${CARPETA_IMAGENES}/pantalon-ancho-beige.jpg`,
    shorts: `${CARPETA_IMAGENES}/shorts-beige.jpg`,
    faldaBlanca: `${CARPETA_IMAGENES}/falda-cuadros.jpg`,
    conjuntoFalda: `${CARPETA_IMAGENES}/falda-negra.jpg`,
    tenisRojo: `${CARPETA_IMAGENES}/bota-negra.jpg`,
    zapatosAzules: `${CARPETA_IMAGENES}/bota-tacon.jpg`,
    zapatosBajos: `${CARPETA_IMAGENES}/zapatos-bajos.jpg`,
    zapatosMarron: `${CARPETA_IMAGENES}/zapatos-marron.jpg`,
    zapatosCafe: `${CARPETA_IMAGENES}/zapatillas-rosas.jpg`,
    tenisNegroRojo: `${CARPETA_IMAGENES}/tenis-negros.jpg`,
    gorraGris: `${CARPETA_IMAGENES}/gorra-negra.jpg`,
    gorraBlanca: `${CARPETA_IMAGENES}/gorra-beige.jpg`,
    bufanda: `${CARPETA_IMAGENES}/bufanda-gris.jpg`,
    bolsoRojo: `${CARPETA_IMAGENES}/bolso-rojo.jpg`,
    bolsoRosa: `${CARPETA_IMAGENES}/bolso-beige.jpg`,
    cinturon: `${CARPETA_IMAGENES}/cinturon-negro.jpg`,
    abrigoCamel: `${CARPETA_IMAGENES}/abrigo-camel.jpg`,
    reloj: `${CARPETA_IMAGENES}/reloj-minimal.jpg`
};

function mostrarSeccion(nombre) {
    const vistasValidas = ["inicio", "productos", "carrito", "calificacion"];
    const vistaNombre = vistasValidas.includes(nombre) ? nombre : "inicio";

    document.querySelectorAll(".vista").forEach(vista => {
        vista.hidden = vista.id !== vistaNombre;
    });

    document.querySelectorAll("nav a[data-vista]").forEach(enlace => {
        enlace.classList.toggle("activo", enlace.dataset.vista === vistaNombre);
    });

    if (window.location.hash !== "#" + vistaNombre) {
        history.pushState(null, "", "#" + vistaNombre);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("nav a[data-vista]").forEach(enlace => {
    enlace.addEventListener("click", evento => {
        evento.preventDefault();
        mostrarSeccion(enlace.dataset.vista);
    });
});

window.addEventListener("popstate", () => {
    mostrarSeccion(window.location.hash.replace("#", ""));
});

mostrarSeccion(window.location.hash.replace("#", "") || "inicio");

const productosAdicionales = [
    ["Jean de tela", 35.99, RUTAS_IMAGENES.jeans, "M", "beige", true],
    ["Cárdigan crema", 32.50, RUTAS_IMAGENES.cardigan, "M", "beige", false],
    ["Chamarra de cuero", 69.99, RUTAS_IMAGENES.chaquetaCuero, "L", "negro", true],
    ["Chaqueta denim clara", 48.99, RUTAS_IMAGENES.chaquetaDenim, "M", "blanco", true],
    ["Vestido verde estampado", 44.50, RUTAS_IMAGENES.vestidoVerde, "S", "beige", false],
    ["Vestido morado", 39.99, RUTAS_IMAGENES.vestidoMorado, "M", "rosa", true],
    ["Vestido rojo estampado", 42.99, RUTAS_IMAGENES.vestidoRojoEstampado, "S", "rosa", false],
    ["Vestido rojo largo", 58.99, RUTAS_IMAGENES.vestidoRojoLargo, "L", "beige", true],
    ["Corbata cafés con puntos", 27.99, RUTAS_IMAGENES.corbata, "M", "beige", false],
    ["Camisas blancas", 24.99, RUTAS_IMAGENES.camisaRayas, "S", "blanco", true],
    ["Camisas de botones", 26.50, RUTAS_IMAGENES.camisaBotones, "L", "azul", false],
    ["Colección de chaquetas", 18.99, RUTAS_IMAGENES.chaquetas, "XL", "negro", true],
    ["Suéter tejido crema", 36.50, RUTAS_IMAGENES.sueter, "M", "beige", false],
    ["Camiseta blanca con estampado", 31.99, RUTAS_IMAGENES.camisetaEstampada, "S", "blanco", true],
    ["Camiseta blanca estampada", 22.50, RUTAS_IMAGENES.camisetaBlanca, "M", "blanco", false],
    ["Blazer azul formal", 55.99, RUTAS_IMAGENES.blazer, "L", "negro", true],
    ["Pantalón blanco", 34.99, RUTAS_IMAGENES.pantalonBlanco, "M", "blanco", false],
    ["Pantalón beige urbano", 37.50, RUTAS_IMAGENES.pantalonBeige, "L", "beige", true],
    ["Pantalón beige ancho", 40.99, RUTAS_IMAGENES.pantalonAncho, "XL", "beige", false],
    ["Shorts denim claros", 23.99, RUTAS_IMAGENES.shorts, "M", "blanco", true],
    ["Falda blanca", 29.99, RUTAS_IMAGENES.faldaBlanca, "S", "blanco", false],
    ["Vestimenta con camisa rayada y falda negra", 33.50, RUTAS_IMAGENES.conjuntoFalda, "M", "negro", true],
    ["Tenis rojo deportivo", 49.99, RUTAS_IMAGENES.tenisRojo, "L", "negro", true],
    ["Zapatos azules estampados", 46.50, RUTAS_IMAGENES.zapatosAzules, "M", "negro", false],
    ["Zapatos bajos marrón", 41.99, RUTAS_IMAGENES.zapatosBajos, "L", "beige", true],
    ["Zapatos marrón clásicos", 43.50, RUTAS_IMAGENES.zapatosMarron, "M", "beige", false],
    ["Zapatos deportivos café", 39.99, RUTAS_IMAGENES.zapatosCafe, "S", "beige", true],
    ["Zapatos negros y rojos", 44.99, RUTAS_IMAGENES.tenisNegroRojo, "L", "negro", true],
    ["Gorra gris clásica", 14.99, RUTAS_IMAGENES.gorraGris, "M", "negro", false],
    ["Gorra blanca", 15.99, RUTAS_IMAGENES.gorraBlanca, "S", "blanco", true],
    ["Bufanda de líneas", 19.50, RUTAS_IMAGENES.bufanda, "M", "beige", false],
    ["Bolso rojo elegante", 38.99, RUTAS_IMAGENES.bolsoRojo, "M", "rosa", true],
    ["Bolso rosa elegante", 36.50, RUTAS_IMAGENES.bolsoRosa, "S", "rosa", false],
    ["Abrigo camel elegante", 62.99, RUTAS_IMAGENES.abrigoCamel, "XL", "beige", true],
    ["Cinturón café formal", 16.99, RUTAS_IMAGENES.cinturon, "M", "beige", false],
    ["Reloj minimalista", 55.99, RUTAS_IMAGENES.reloj, "M", "negro", true]
];

const catalogo = document.querySelector(".catalogo");
productosAdicionales.forEach(([nombre, precio, imagen, talla, color, vendido]) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "producto";
    tarjeta.innerHTML = `
        <div class="imagen"><img src="${imagen}" alt="${nombre}"></div>
        <h3>${nombre}</h3>
        <p>$${precio.toFixed(2)}</p>
        <button type="button" onclick="agregar('${nombre}', ${precio}, '${imagen}')">Agregar al carrito</button>
    `;
    tarjeta.dataset.talla = talla;
    tarjeta.dataset.color = color;
    tarjeta.dataset.vendido = vendido ? "true" : "false";
    catalogo.appendChild(tarjeta);
});

function filtrarCatalogo() {
    const texto = document.getElementById("buscador")?.value.toLowerCase().trim() || "";
    const precio = document.getElementById("filtroPrecio")?.value || "todos";
    const talla = document.getElementById("filtroTalla")?.value || "todos";
    const color = document.getElementById("filtroColor")?.value || "todos";
    let visibles = 0;

    document.querySelectorAll(".producto").forEach(producto => {
        const nombre = producto.querySelector("h3")?.textContent.toLowerCase() || "";
        const precioProducto = Number(producto.querySelector("p")?.textContent.replace("$", "") || 0);
        const coincideTexto = nombre.includes(texto);
        const coincidePrecio = precio === "todos" ||
            (precio === "bajo" && precioProducto <= 25) ||
            (precio === "medio" && precioProducto >= 26 && precioProducto <= 35) ||
            (precio === "alto" && precioProducto > 35);
        const coincideTalla = talla === "todos" || producto.dataset.talla === talla;
        const coincideColor = color === "todos" || producto.dataset.color === color;
        const visible = coincideTexto && coincidePrecio && coincideTalla && coincideColor;

        producto.hidden = !visible;
        if (visible) visibles++;
    });

    document.getElementById("sinResultados").hidden = visibles > 0;
}

function filtrarMasVendidos() {
    document.querySelectorAll(".producto").forEach(producto => {
        producto.hidden = producto.dataset.vendido !== "true";
    });
    document.getElementById("sinResultados").hidden = true;
}

["buscador", "filtroPrecio", "filtroTalla", "filtroColor"].forEach(id => {
    document.getElementById(id)?.addEventListener(id === "buscador" ? "input" : "change", filtrarCatalogo);
});

document.getElementById("suscripcion")?.addEventListener("submit", evento => {
    evento.preventDefault();
    const correo = document.getElementById("correoSuscripcion");
    alert("¡Gracias por suscribirte, " + correo.value + "!");
    correo.value = "";
});

const modoGuardado = localStorage.getItem("moda-modo");
if (modoGuardado === "oscuro") document.body.classList.add("modo-oscuro");

document.getElementById("modoToggle")?.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");
    localStorage.setItem("moda-modo", document.body.classList.contains("modo-oscuro") ? "oscuro" : "claro");
});

function agregar(nombre, precio, imagen) {
    carrito.push({ nombre, precio, imagen });
    actualizar();
    alert("¡Producto agregado al carrito! 💗");
}

function actualizar() {
    document.getElementById("contador").textContent = carrito.length;

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    let total = 0;

    carrito.forEach((producto, indice) => {
        const elemento = document.createElement("li");
        elemento.className = "item-carrito";
        elemento.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="detalle-carrito">
                <strong>${producto.nombre}</strong>
                <span>$${producto.precio.toFixed(2)}</span>
            </div>
            <button type="button" class="quitar" onclick="quitarProducto(${indice})" aria-label="Quitar ${producto.nombre}">×</button>
        `;
        lista.appendChild(elemento);
        total += producto.precio;
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function calificar(numero) {
    const estrellas = document.querySelectorAll(".estrellas span");

    estrellas.forEach((estrella, i) => {
        estrella.style.color = i < numero ? "#e5a0b5" : "#ccc";
    });

    document.getElementById("resultado").textContent =
        "¡Gracias por calificarnos con " + numero + " estrellas! 💗";
}

function comprar() {
    if (carrito.length === 0) {
        alert("Primero agrega productos a tu carrito.");
        return;
    }

    const telefono = "50300000000";
    let mensaje = "Hola, quiero realizar este pedido en MODAÉ:\n";

    carrito.forEach(producto => {
        mensaje += producto.nombre + " - $" + producto.precio.toFixed(2) + "\n";
    });

    mensaje += "Total: $" +
        carrito.reduce((suma, producto) => suma + producto.precio, 0).toFixed(2);

    window.open(
        "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensaje),
        "_blank"
    );
}

function quitarProducto(indice) {
    carrito.splice(indice, 1);
    actualizar();
}

function vaciar() {
    carrito = [];
    actualizar();
}
