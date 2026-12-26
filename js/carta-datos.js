/*
  LA CARTA DE VENECIA
  Es el único archivo que hay que tocar para cambiar platos, precios o datos del local.
  Productos y precios: los de la carta digital anterior de Venecia, leída el 26/12/2026.

  Cada producto:   ["Nombre", precio, "descripción", "marcas"]
  Un texto suelto: es un subtítulo dentro de la sección.
  Con dos tamaños: la sección lleva  tamanos: ["Media", "Entera"]  y el precio es [media, entera].
                   Si un tamaño no existe se pone null. Si no hay precio publicado, "consultar".
  Marcas:          v = sin carne ni pescado (solo en Comidas)     p = promo o combo
  Colores:         blanco, amarillo, negro o rojo. La foto está preparada para ese color.
*/

const LOCAL = {
  mostrarPrecios: true,
  /* Aclaración del pie. Vacío = no se muestra. */
  origen: "Productos y precios según la carta digital anterior de Venecia.",
  paraLlevar: "Para llevar, 10% de descuento.",
  direccion: "Libertad 193",
  galeria: "Galería Patio Teo Lau",
  localidad: "Santa Rosa de Calamuchita, Córdoba",
  /* Teléfono publicado en la ficha de Google Maps. Falta confirmarlo con el local. */
  telefono: "03546 45-3885",
  telefonoLlamar: "+543546453885",
  /* Vacío = "A confirmar". Ejemplo: ["Lunes a jueves, de 8 a 24", "Viernes y sábados, de 8 a 2"] */
  horarios: [],
  instagram: "https://www.instagram.com/venecia.restobar/",
  mapa: "https://www.google.com/maps/search/?api=1&query=Venecia%20Restobar%2C%20Libertad%20193%2C%20Santa%20Rosa%20de%20Calamuchita",
  ruta: "https://www.google.com/maps/dir/?api=1&destination=Venecia%20Restobar%2C%20Libertad%20193%2C%20Santa%20Rosa%20de%20Calamuchita"
};

const CARTA = [
  {
    id: "desayunos", nombre: "Desayunos", color: "blanco", foto: "desayuno",
    texto: "Meriendas y café",
    secciones: [
      {
        id: "combos", nombre: "Desayunos y meriendas", titulo: ["Desayunos", "y meriendas"], color: "blanco", foto: "desayuno",
        nota: "",
        productos: [
          ["Desayuno o merienda Venecia", 6400, "Combo J, la especialidad. Café solo o con leche, budín con nuez, pionono con dulce de leche, medialuna, 2 bizcochos, 5 rodajas de pan tostado, manteca y dulce en cazuela", "p"],
          ["Cortado jarrito y medialuna", 3500, "Combo A", "p"],
          ["Café con leche y medialuna", 4300, "Combo B", "p"],
          ["Café, pan negro, queso crema y mermelada", 6400, "Combo C, con café solo o con leche", "p"],
          ["Café, pan casero, manteca y miel", 6400, "Combo D, con café solo o con leche", "p"],
          ["Copa de yogur, fruta y granola", 5000, "Combo E", "p"],
          ["Copa de yogur y copos de maíz", 4100, "Combo F", "p"],
          ["Café y pan casero con bondiola, salame milán, queso y manteca", 6700, "Combo G, con café solo o con leche", "p"],
          ["Café y tostada con huevo, panceta y queso", 6400, "Combo H, con café solo o con leche", "p"],
          ["Café, budín con nueces y pionono con dulce de leche", 5000, "Combo I, con café solo o con leche", "p"],
          ["Café, omelette, panceta, queso y pan casero", 6700, "Combo K, con café solo o con leche", "p"],
          ["Cortado jarrito y 2 bizcochos", 3500, "Combo L", "p"],
          ["Café y 2 bizcochos", 4100, "Combo M, con café solo o con leche", "p"],
          ["Café, huevo revuelto con panceta y tostadas", 6700, "Combo N, con café solo o con leche", "p"],
          ["Café y 2 porciones de pizza especial", 6700, "Combo O, con café solo o con leche", "p"]
        ]
      },
      {
        id: "cafeteria", nombre: "Cafetería", titulo: ["Cafetería"], color: "negro", foto: "cafe",
        nota: "",
        productos: [
          ["Café", 2300],
          ["Café jarrito", 2600],
          ["Café doble", 2800],
          ["Café con leche", 3500],
          ["Café cortado", 2300],
          ["Café cortado jarrito", 2600],
          ["Café cappuccino", 3700, "Con o sin alcohol"],
          ["Submarino", 4100],
          ["Té", 2300],
          ["Té con leche", 2600],
          ["Mate cocido con leche", 2600],
          ["Chocolatada", 2800, "Fría o caliente"]
        ]
      },
      {
        id: "panes", nombre: "Medialunas y panes", titulo: ["Medialunas", "y panes"], color: "blanco", foto: "medialuna",
        nota: "",
        productos: [
          ["Medialuna dulce", 1300],
          ["Medialuna salada", 1300],
          ["Mafalda", 2000, "Medialuna con jamón y queso"],
          ["Mafalda Venecia", 3500, "Con manteca, bondiola y queso"],
          ["Bizcocho", 1000],
          ["Tostada o pan", 1100, "4 rodajas"],
          ["Pan negro", 1100, "2 rodajas"],
          ["Pan casero", 1100, "2 rodajas"],
          ["Pan casero con bondiola", 3600, "Bondiola, salame milán, queso y manteca"],
          ["Tostada y huevo revuelto", 3600],
          ["Tostada, queso, panceta y huevo", 3600],
          ["Budín con nueces", 1500, "2 rodajas"],
          ["Pionono", 1500, "Con dulce de leche y merengue"],
          "Para untar, en cazuela",
          ["Manteca", 1500],
          ["Dulce", 1500, "De durazno, de frutilla o dulce de leche"],
          ["Queso untable light", 1700],
          ["Miel", 1500]
        ]
      },
      {
        id: "tostados", nombre: "Tostados y sándwiches", titulo: ["Tostados", "y sándwiches"], color: "blanco", foto: "tostado",
        nota: "Los lomitos y las milanesas al pan están en Comidas.",
        productos: [
          ["Tostados", 8100],
          ["Sándwich de miga", 6500],
          ["Sándwich de miga de verdura o palmito", 7800],
          ["Sándwich de mortadela, salame milán o jamón cocido", 8100, "Con lechuga, tomate y queso"],
          ["Sándwich de jamón crudo o bondiola", 8500, "Con lechuga, tomate y queso"]
        ]
      }
    ]
  },
  {
    id: "comidas", nombre: "Comidas", color: "negro", foto: "hamburguesa",
    texto: "Pizzas, lomitos, pastas",
    secciones: [
      {
        /* Sin foto: a la derecha muestra el precio del primer producto */
        id: "menu", nombre: "Menú del día y promo", titulo: ["Menú del día", "y promo"], color: "rojo", bajada: "Plato, bebida y postre",
        nota: "Preguntá cuál es el menú de hoy.",
        productos: [
          ["Menú del día", 21900, "Plato principal, bebida y postre", "p"],
          ["Pizza mozzarella y cerveza de 1 litro", 21300, "Promo", "p"]
        ]
      },
      {
        id: "pizzas", nombre: "Pizzas", titulo: ["Pizzas"], color: "negro", foto: "pizza", tamanos: ["Media", "Entera"],
        nota: "Elegí la masa: media masa, gruesita, o a la piedra, finita. Para llevar, pueden ser cocidas o crudas.",
        productos: [
          ["Mozzarella", [8300, 15000], "", "v"],
          ["Especial", [9900, 18000], "Mozzarella y jamón"],
          ["Especial con morrón", [15200, 27700], "Mozzarella, jamón y morrón"],
          ["Morrón", [13600, 24600], "Mozzarella y morrón", "v"],
          ["Huevo", [11600, 21000], "Mozzarella y huevo", "v"],
          ["Panceta", [13600, 24600], "Mozzarella y panceta"],
          ["Fugazzeta", [10200, 18500], "Mozzarella y cebolla", "v"],
          ["Palmito", [16600, 30200], "Mozzarella y palmito", "v"],
          ["Champiñón", [16900, 30800], "Mozzarella y champiñón", "v"],
          ["Salchicha", [10200, 18500], "Mozzarella y salchicha"],
          ["Ananá", [12800, 23300], "Mozzarella y ananá", "v"],
          ["Choclo", [9300, 16800], "Mozzarella y choclo", "v"],
          ["Crespón", [10200, 18500], "Mozzarella y salame crespón"],
          ["Bondiola", [10200, 18500], "Mozzarella y bondiola"],
          ["Napolitana", [10200, 18500], "Mozzarella, jamón y tomate"],
          ["Jamón crudo", [13900, 25200], "Mozzarella y jamón crudo"],
          ["Atún", [11500, 20900], "Mozzarella y atún"],
          ["Roquefort", [12300, 21000], "Mozzarella y roquefort", "v"],
          ["Roquefort y nuez", [12300, 22400], "Mozzarella, roquefort y nuez", "v"],
          ["Rúcula", [10700, 19400], "Mozzarella, rúcula, jamón crudo y queso parmesano"],
          ["Californiana", [13600, 24600], "Mozzarella, huevo a la plancha y panceta"],
          "Pizzas especiales",
          ["Venecia", [14500, 26300], "Mozzarella, salsa de champiñón, panceta ahumada y morrón"],
          ["Alemana", [13600, 24600], "Mozzarella, chucrut, salchicha y mostaza"],
          ["Cazuela de mariscos", ["consultar", 30800], "Mozzarella, calamar, langostino, pulpo y mejillón"],
          ["Anchoas sueltas", 3500, "Un sobre de 3 unidades"]
        ]
      },
      {
        id: "lomitos", nombre: "Lomitos y milanesas al pan", titulo: ["Lomitos", "y milanesas"], color: "negro", foto: "lomo",
        nota: "Los tostados y los sándwiches fríos están en Desayunos.",
        productos: [
          ["Lomito de carne completo", 15000],
          ["Lomito de pollo completo", 14200],
          ["Sándwich de milanesa de carne completo", 16000],
          ["Sándwich de milanesa de pollo completo", 14600]
        ]
      },
      {
        id: "hamburguesas", nombre: "Hamburguesas y panchos", titulo: ["Hamburguesas", "y panchos"], color: "negro", foto: "hamburguesa",
        nota: "",
        productos: [
          ["Hamburguesa de carne completa", 14600, "Grande"],
          ["Hamburguesa de pollo completa", 14200, "Grande"],
          ["Hamburguesa gigante Venecia", 56200, "Para 5 personas"],
          ["Super pancho", 6700],
          ["Super pancho con chucrut", 8100]
        ]
      },
      {
        id: "alplato", nombre: "Al plato", titulo: ["Al plato"], color: "negro", foto: "milanesa",
        nota: "",
        productos: [
          ["Milanesa de carne completa", 18100],
          ["Milanesa de pollo completa", 17000],
          ["Milanesa napolitana completa", 19400],
          ["Costeleta de carne completa", 21000],
          ["Costeleta de cerdo completa", 20500],
          ["Muslo con champiñón", 22700, "Con guarnición"],
          ["Patitas de pollo rebozadas", 13200, "Porción"],
          ["Lomito de carne completo", 19000],
          ["Lomito de pollo completo", 17000],
          ["Hamburguesa de carne completa", 17000],
          ["Hamburguesa de pollo completa", 16200]
        ]
      },
      {
        id: "pastas", nombre: "Pastas", titulo: ["Pastas"], color: "negro", foto: "pastas",
        nota: "Caseras y con la salsa incluida: bolognesa, tomate con pollo, tomate con champiñón, blanca primavera, blanca primavera con champiñón o crema de leche.",
        productos: [
          ["Ravioles de pollo", 16700, "Con salsa"],
          ["Ravioles de ricota", 16700, "Con salsa"],
          ["Ñoquis", 16700, "Con salsa"],
          ["Tallarines", 16700, "Con salsa"],
          ["Canelones", 16700, "Con salsa"]
        ]
      },
      {
        id: "picadas", nombre: "Picadas y empanadas", titulo: ["Picadas", "y empanadas"], color: "negro", foto: "picada",
        nota: "",
        productos: [
          ["Picada", 14600],
          ["Copetín", 4600, "Palitos, maní, papas y aceitunas"],
          ["Empanada de carne", 2000],
          ["Empanada de jamón y queso", 1800],
          ["Empanada de choclo", "consultar"]
        ]
      },
      {
        id: "guarniciones", nombre: "Papas y guarniciones", titulo: ["Papas", "y guarniciones"], color: "negro", foto: "papas",
        nota: "",
        productos: [
          ["Papas fritas", 9900, "Porción", "v"],
          ["Papas cheddar", 14600],
          ["Puré de papa", 5300, "", "v"],
          ["Ensalada", 4600, "Lechuga y tomate", "v"],
          ["Huevo frito", 2600, "", "v"]
        ]
      }
    ]
  },
  {
    id: "postres", nombre: "Postres", color: "amarillo", foto: "copa",
    texto: "Helados y flan",
    secciones: [
      {
        id: "helados", nombre: "Helados", titulo: ["Helados"], color: "amarillo", foto: "copa",
        nota: "",
        productos: [
          ["Capellina completa", 8100, "3 bochas de helado y frutas"],
          ["Helado de 1 bocha", 4000, "Chocolate, vainilla, dulce de leche o frutilla"]
        ]
      },
      {
        id: "dulces", nombre: "Flan y frutas", titulo: ["Flan", "y frutas"], color: "blanco", foto: "flan",
        nota: "",
        productos: [
          ["Flan", 5900, "Con dulce de leche, crema o mixto"],
          ["Frutilla con crema", 9800],
          ["Durazno", 6400, "Con dulce de leche, crema o mixto"],
          ["Cóctel de frutas", 6400, "Con dulce de leche"],
          ["Porción de crema o dulce de leche", 3500]
        ]
      }
    ]
  },
  {
    id: "bebidas", nombre: "Bebidas", color: "rojo", foto: "trago",
    texto: "Licuados y tragos",
    secciones: [
      {
        id: "licuados", nombre: "Licuados y jugos", titulo: ["Licuados", "y jugos"], color: "negro", foto: "licuado",
        nota: "",
        productos: [
          ["Licuado con leche", 6400, "Durazno, frutilla, ananá, banana o cóctel de frutas"],
          ["Licuado con agua", 5900, "Durazno, frutilla, ananá, banana o cóctel de frutas"],
          ["Jugo de naranja exprimido", 6400],
          ["Jugo de fruta", 4500, "Naranja, manzana, durazno o multifruta"],
          ["Refresco float sin alcohol", 8100, "Cola, naranja o lima limón, con helado y crema"],
          ["Refresco float con alcohol", 8400, "Cola, naranja o lima limón, con helado y crema"]
        ]
      },
      {
        id: "sinalcohol", nombre: "Limonada y gaseosas", titulo: ["Limonada", "y gaseosas"], color: "negro", foto: "limonada",
        nota: "",
        productos: [
          ["Limonada", 4600],
          ["Agua mineral", 3700, "Con o sin gas"],
          ["Agua saborizada", 4500, "Naranja, manzana, pera o pomelo"],
          ["H2O Citrus", 4500],
          ["Coca-Cola", 4500, "500 cc"],
          ["Coca-Cola 0", 4500, "500 cc"],
          ["Fanta", 4500, "500 cc"],
          ["Sprite", 4500, "500 cc"],
          ["Cerveza Corona sin alcohol", 5200, "330 ml"]
        ]
      },
      {
        id: "cervezas", nombre: "Cervezas", titulo: ["Cervezas"], color: "negro", foto: "cerveza", tamanos: ["Lata", "1 litro"],
        nota: "La lata es de 500 cc.",
        productos: [
          ["Córdoba", [6400, 8900]],
          ["Brahma", [6700, 9800]],
          ["Quilmes", [null, 9800]],
          ["Quilmes Negra", [7700, null]],
          ["Imperial Rubia", [null, 9900]],
          ["Negra", [null, 10700]]
        ]
      },
      {
        id: "vinos", nombre: "Vinos", titulo: ["Vinos"], color: "blanco", foto: "vino", tamanos: ["3/8", "3/4"],
        nota: "",
        productos: [
          ["Tinto de la casa", [11200, 12300]],
          ["Blanco de la casa", [11200, 12300]],
          ["Tinto Elemento", [null, 15000]],
          ["Tinto Dadá", [null, 15000]]
        ]
      },
      {
        id: "tragos", nombre: "Tragos y aperitivos", titulo: ["Tragos", "y aperitivos"], color: "rojo", foto: "trago",
        nota: "",
        productos: [
          "Tragos preparados",
          ["Caipirinha", 7500, "Vodka y fruta"],
          ["Daiquiri", 7500, "Vodka, fruta y jugo de limón"],
          ["Margarita", 7500, "Tequila, licor de naranja y jugo de limón"],
          ["Chi-chi", 7500, "Vodka, piña colada, granadina y jugo de limón"],
          ["Bandera Francesa", 7500, "Blue curaçao, piña colada y granadina"],
          ["La Máscara", 7500, "Licor de menta, Tía María y piña colada"],
          ["Orgasmo", 7500, "Vodka, piña colada, jugo de durazno y granadina"],
          ["Destornillador", 7500, "Vodka y jugo de naranja"],
          ["Kriptonita", 7500, "Vodka, piña colada y licor de menta"],
          "Bebidas simples",
          ["Fernet Branca", 7100],
          ["Gancia", 3700],
          ["Cinzano", 3700],
          ["Whisky Criadores", 4500],
          ["Whisky Blenders", 5700],
          ["Whisky Caballito Blanco", 6400],
          ["Tía María", 3700],
          ["Coñac reserva San Juan", 4500],
          ["Caña Legui", 3700],
          ["Licor de menta", 3700],
          ["Piña colada", 3700],
          ["Vodka", 3700],
          ["Ron", 3700]
        ]
      }
    ]
  }
];

/* Búsquedas sugeridas: son palabras que encuentran productos de la carta. */
const ANTOJOS = ["Dulce de leche", "Frutilla", "Medialuna", "Milanesa", "Jamón crudo", "Champiñón", "Helado", "Naranja"];

/* Otras maneras de buscar lo mismo: si el producto tiene la palabra de la izquierda, también aparece con las de la derecha. */
const TAMBIEN = { mozzarella: "muzzarella muza muzza mozza", cappuccino: "capuchino", medialuna: "media luna factura", lomito: "lomo", champinon: "hongos", yogur: "yogurt", "coca cola": "gaseosa", fanta: "gaseosa", sprite: "gaseosa", roquefort: "queso azul", costeleta: "chuleta", hamburguesa: "burger", bizcocho: "criollo" };
