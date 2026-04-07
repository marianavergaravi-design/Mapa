var map = L.map('map').setView([6.13, -75.51], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Panel lateral
var panel = document.getElementById("panel");

function openPanel(content) {
    panel.innerHTML = `
        <span id="closeBtn">&times;</span>
        ${content}
    `;

    panel.classList.add("active");

    // Evento para cerrar
    document.getElementById("closeBtn").onclick = function () {
        panel.classList.remove("active");
    };
}

 /*FUNCIONES DE ESTILO*/


function defaultStyle() {
    return {
        color: "#3388ff",
        weight: 2,
        fillOpacity: 0.4
    };
}

function hoverStyle() {
    return {
        color: "#ef1818",
        weight: 3,
        fillOpacity: 0.6
    };
}

function addInteractions(layer, content) {

    // Hover
    layer.on("mouseover", function () {
        layer.setStyle(hoverStyle());
    });

    layer.on("mouseout", function () {
        layer.setStyle(defaultStyle());
    });

    // Click
    layer.on("click", function () {

        // Zoom animado al polígono
        map.fitBounds(layer.getBounds(), {
            padding: [50, 50],
            maxZoom: 17,
            animate: true,
            duration: 0.5
        });

        // Abrir panel
        openPanel(content);
    });
}


/*POLÍGONO 1*/
var poly1 = L.polygon([
    [6.149076104044411, -75.5356017661899],
    [6.142752066101323, -75.53110605721463],
    [6.146990173135109, -75.52474546155291],
    [6.153479709093361, -75.52970739219964],
    [6.149076104044411, -75.5356017661899]
], defaultStyle()).addTo(map);

addInteractions(poly1, `
   <h3>D1 despues del peaje</h3>
    <iframe height="200"
        src="https://kuula.co/share/Lf56Q?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1">
    </iframe>
`);


/* POLÍGONO 2*/
var poly2 = L.polygon([
    [6.1155399825209, -75.50212192471459],
    [6.1123068340373266, -75.50236503824993],
    [6.112201076513742, -75.49920456229106],
    [6.115600415016345, -75.49906781092754],
    [6.1155399825209, -75.50212192471459]
], defaultStyle()).addTo(map);

addInteractions(poly2, `
   <h3>Entrada a la Iglesia Los Caballeros de la Virgen</h3>
    <iframe height="200"
        src="https://kuula.co/share/Lff8n?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1">
    </iframe>
`);


/*POLÍGONO 3*/
var poly3 = L.polygon([
    [6.115710902262165, -75.50791015163762],
    [6.112326672677767, -75.5079709300216],
    [6.11217559050111, -75.50411150264839],
    [6.115710902262165, -75.50400514047716],
    [6.115710902262165, -75.50791015163762]
], defaultStyle()).addTo(map);

addInteractions(poly3, `
    <h3>Recorrido Iglesia Los Caballeros de la Virgen</h3>
    <iframe height="200"
        src="https://kuula.co/share/collection/7Mcwh?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1">
    </iframe>
    
`);


/*POLÍGONO 4*/
var poly4 = L.polygon([
    [6.110634685289014, -75.50232431758259],
    [6.107841184758442, -75.50284982733801],
    [6.107399046647714, -75.49935316627463],
    [6.1103533261832865, -75.49874680886437],
    [6.110634685289014, -75.50232431758259]
], defaultStyle()).addTo(map);

addInteractions(poly4, `
   <h3>Restaurante la cantaleta</h3>
    <iframe height="200"
        src="https://kuula.co/share/Lf5xW?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1">
    </iframe>
    <h1>!Si estas acá, ya te pasaste de la subida a la iglesia!</h1>
`);


/*Ajustar vista inicial*/
var group = L.featureGroup([poly1, poly2, poly3, poly4]);
map.fitBounds(group.getBounds());