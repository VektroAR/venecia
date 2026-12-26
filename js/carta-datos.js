/*
  LA CARTA DE VENECIA
  Es el único archivo que hay que tocar para cambiar platos, precios o datos del local.

  ATENCIÓN: es una carta de muestra. Productos y precios son de ejemplo, hasta tener la carta real.
  Cuando esté cargada la verdadera: cambiar "deMuestra" a false y desaparecen los avisos.

  Cada producto:   ["Nombre", precio, "descripción", "marcas"]
  Con dos tamaños: la sección lleva  tamanos: ["Chica", "Grande"]  y el precio es [chico, grande].
  Marcas:          v = sin carne ni pescado     c = para compartir
  Colores:         blanco, amarillo, negro o rojo. La foto está preparada para ese color.
*/

const LOCAL = {
  deMuestra: true,
  mostrarPrecios: true,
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
    id: "desayunos", nombre: "Desayunos y meriendas", corto: "Desayunos", color: "blanco", foto: "medialuna",
    texto: "Café, panadería y tostados",
    secciones: [
      {
        id: "completos", nombre: "Desayunos completos", titulo: ["Desayunos", "completos"], color: "blanco", foto: "medialuna",
        nota: "Se sirven también a la tarde. Incluyen una infusión a elección.",
        productos: [
          ["Clásico", 7800, "Infusión con dos medialunas o dos criollos", "v"],
          ["Venecia", 14900, "Infusión, exprimido de naranja, tostadas de pan casero, huevos revueltos, jamón y queso, y una porción de torta"],
          ["De campo", 11900, "Infusión, tostadas de pan casero, manteca, dulce de leche, mermelada y queso crema, con exprimido de naranja", "v"],
          ["Americano", 15500, "Infusión, huevos revueltos, panceta, tostadas, queso crema y exprimido de naranja"],
          ["Liviano", 11500, "Infusión, yogur natural con granola, frutas de estación y miel", "v"],
          ["De palta", 13500, "Infusión, tostada de pan de masa madre con palta, huevo poché y semillas", "v"],
          ["Infantil", 7900, "Chocolatada, tostado de jamón y queso, y una fruta"],
          ["Bandeja para dos", 26900, "Dos infusiones, dos exprimidos, tostado, medialunas, tostadas con dulces y torta a elección", "c"]
        ]
      },
      {
        id: "cafeteria", nombre: "Cafetería", titulo: ["Cafetería"], color: "amarillo", foto: "taza-m",
        nota: "Todos los cafés pueden pedirse descafeinados.",
        productos: [
          ["Café", 3200, "Expreso, en pocillo", "v"],
          ["Cortado", 3400, "Expreso con un toque de leche", "v"],
          ["Café doble", 4400, "", "v"],
          ["Café con leche", 4600, "En taza grande", "v"],
          ["Lágrima", 3400, "Leche con un toque de café", "v"],
          ["Capuchino", 5600, "Café, leche espumada, cacao y canela", "v"],
          ["Capuchino Venecia", 6900, "Con crema, chocolate rallado y dulce de leche", "v"],
          ["Mocaccino", 6400, "Expreso, chocolate y leche espumada", "v"],
          ["Submarino", 6200, "Leche caliente con barra de chocolate", "v"],
          ["Chocolate caliente", 6900, "Espeso, con crema batida", "v"],
          ["Té en hebras", 3900, "Negro, verde, manzanilla, boldo o frutos rojos", "v"],
          ["Mate cocido", 3200, "Solo o con leche", "v"],
          ["Café frío", 5900, "Expreso, leche y hielo", "v"]
        ]
      },
      {
        id: "tostados", nombre: "Tostados y panadería", titulo: ["Tostados", "y panadería"], color: "blanco", foto: "tostado",
        nota: "",
        productos: [
          ["Tostado de miga", 9200, "Jamón cocido y queso, en pan de miga. Cuatro triángulos"],
          ["Tostado en pan casero", 9900, "Jamón cocido, queso y tomate"],
          ["Tostado de crudo y rúcula", 11900, "Jamón crudo, queso, rúcula y aceite de oliva"],
          ["Tostado vegetariano", 9900, "Queso, tomate, berenjenas asadas y albahaca", "v"],
          ["Tostadas de pan casero", 4900, "Con manteca, dulce de leche o mermelada", "v"],
          ["Medialuna", 1900, "De manteca, dulce", "v"],
          ["Medialuna con jamón y queso", 3900, ""],
          ["Criollo", 1500, "Hojaldrado", "v"],
          ["Scon de queso", 3200, "Tibio", "v"],
          ["Alfajor de maicena", 3300, "Con dulce de leche y coco", "v"],
          ["Budín de limón", 3900, "Porción, glaseado", "v"]
        ]
      }
    ]
  },
  {
    id: "comidas", nombre: "Comidas", corto: "Comidas", color: "negro", foto: "hamburguesa",
    texto: "Pizzas, lomos y picadas",
    secciones: [
      {
        id: "picar", nombre: "Picadas y entradas", titulo: ["Picadas", "y entradas"], color: "negro", foto: "picada",
        nota: "Las picadas salen con pan casero.",
        productos: [
          ["Picada Venecia para dos", 32900, "Jamón crudo, salame serrano, bondiola, quesos de la zona, aceitunas, tomates secos y escabeche", "c"],
          ["Picada Venecia para cuatro", 54900, "La misma selección, con papas fritas y dos dips", "c"],
          ["Tabla de quesos", 28900, "Cuatro quesos, nueces, miel y frutas", "vc"],
          ["Cicchetti", 14900, "Seis bocados sobre pan tostado, como en los bares de Venecia: crudo y oliva, queso azul y nuez, tomate y albahaca", "c"],
          ["Papas fritas", 9500, "Porción para dos", "vc"],
          ["Papas con cheddar y panceta", 14500, "Con verdeo", "c"],
          ["Papas Venecia", 15500, "Con cuatro quesos gratinados y ciboulette", "vc"],
          ["Bastones de muzzarella", 11900, "Ocho unidades, con salsa de tomate", "vc"],
          ["Rabas", 21900, "Con limón y alioli", "c"],
          ["Provoleta", 12900, "Con orégano, tomate y aceite de oliva", "vc"],
          ["Empanada", 2900, "De carne cortada a cuchillo, jamón y queso, o verdura"]
        ]
      },
      {
        id: "pizzas", nombre: "Pizzas", titulo: ["Pizzas"], color: "negro", foto: "pizza", tamanos: ["Media", "Entera"],
        nota: "A la piedra. La entera tiene ocho porciones y se puede pedir de dos gustos.",
        productos: [
          ["Muzzarella", [12500, 20900], "Salsa de tomate, muzzarella, orégano y aceitunas", "vc"],
          ["Especial", [14200, 23900], "Muzzarella, jamón cocido y morrones", "c"],
          ["Napolitana", [14200, 23900], "Muzzarella, tomate en rodajas, ajo y albahaca", "vc"],
          ["Fugazzeta", [14200, 23900], "Muzzarella y cebolla dorada", "vc"],
          ["Calabresa", [15500, 25900], "Muzzarella y longaniza calabresa", "c"],
          ["Cuatro quesos", [16900, 28500], "Muzzarella, provolone, azul y parmesano", "vc"],
          ["Rúcula y crudo", [17900, 30500], "Muzzarella, jamón crudo, rúcula y parmesano", "c"],
          ["Palmitos", [17500, 29500], "Muzzarella, jamón, palmitos y salsa golf", "c"],
          ["Capresse", [16500, 27900], "Muzzarella fresca, tomates asados y pesto", "vc"],
          ["Venecia", [18900, 32500], "Muzzarella, tomates secos, aceitunas negras, crudo y queso de cabra", "c"]
        ]
      },
      {
        id: "lomos", nombre: "Lomos", titulo: ["Lomos"], color: "negro", foto: "lomo",
        nota: "Todos salen con papas fritas.",
        productos: [
          ["Lomo simple", 17900, "Bife de lomo, lechuga, tomate y mayonesa casera"],
          ["Lomo completo", 21500, "Bife de lomo, jamón, queso, huevo, lechuga, tomate y mayonesa casera"],
          ["Lomo Venecia", 24900, "Bife de lomo, provolone, cebolla caramelizada, rúcula y tomates secos"],
          ["Lomo al queso azul", 23900, "Bife de lomo, queso azul, nueces y rúcula"],
          ["Lomo de pollo", 18900, "Pechuga grillada, queso, lechuga, tomate y mayonesa de hierbas"],
          ["Lomo vegetariano", 17900, "Berenjena y zucchini grillados, queso, huevo y pesto", "v"],
          ["Lomo para compartir", 38900, "El completo en pan de 40 centímetros, con papas dobles", "c"]
        ]
      },
      {
        id: "hamburguesas", nombre: "Hamburguesas", titulo: ["Hamburguesas"], color: "negro", foto: "hamburguesa",
        nota: "Medallón casero de 150 gramos. Salen con papas fritas.",
        productos: [
          ["Simple", 14900, "Medallón, queso, lechuga y tomate"],
          ["Doble cheddar", 18900, "Dos medallones, doble cheddar y salsa de la casa"],
          ["Completa", 17900, "Medallón, jamón, queso, huevo, lechuga y tomate"],
          ["De panceta", 18500, "Medallón, cheddar, panceta crocante y barbacoa"],
          ["Azul", 18900, "Medallón, queso azul, cebolla caramelizada y rúcula"],
          ["Venecia", 20900, "Dos medallones, provolone, tomates secos, rúcula y alioli"],
          ["De pollo crispy", 16900, "Pechuga rebozada, lechuga, pepinillos y mayonesa de lima"],
          ["De lentejas", 15500, "Medallón de lentejas, queso, palta y tomate", "v"]
        ]
      },
      {
        id: "milanesas", nombre: "Milanesas", titulo: ["Milanesas"], color: "negro", foto: "milanesa",
        nota: "De ternera o de pollo. Con papas fritas, puré o ensalada.",
        productos: [
          ["Milanesa clásica", 17900, "Con limón"],
          ["Napolitana", 20900, "Salsa de tomate, jamón, muzzarella y orégano"],
          ["A caballo", 20500, "Con dos huevos fritos"],
          ["Fugazzeta", 20900, "Muzzarella y cebolla dorada"],
          ["Cuatro quesos", 22900, "Gratinada con muzzarella, provolone, azul y parmesano"],
          ["Venecia", 23900, "Crudo, rúcula, parmesano y tomates secos"],
          ["De berenjena", 15900, "Napolitana, con salsa de tomate y muzzarella", "v"],
          ["Para compartir", 39900, "Napolitana de 600 gramos con papas fritas dobles", "c"]
        ]
      },
      {
        id: "ensaladas", nombre: "Ensaladas", titulo: ["Ensaladas"], color: "negro", foto: "ensalada",
        nota: "El aderezo se sirve aparte.",
        productos: [
          ["César", 15900, "Pollo grillado, lechuga, parmesano, pan tostado y aderezo césar"],
          ["Capresse", 13900, "Tomate, muzzarella fresca, albahaca y oliva", "v"],
          ["Venecia", 16900, "Rúcula, jamón crudo, pera, nueces y queso azul"],
          ["Mediterránea", 14500, "Hojas verdes, aceitunas negras, tomate, pepino y queso de cabra", "v"],
          ["De la huerta", 11900, "Cinco vegetales de estación y huevo", "v"]
        ]
      },
      {
        id: "chicos", nombre: "Para los chicos", titulo: ["Para", "los chicos"], color: "blanco", foto: "frutilla",
        nota: "Hasta 12 años. Incluyen jugo o agua, y una bocha de helado.",
        productos: [
          ["Milanesa con puré", 12900, "De ternera o de pollo, en porción chica"],
          ["Hamburguesa con papas", 11900, "Medallón, queso y papas fritas"],
          ["Nuggets de pollo", 11900, "Seis unidades, con papas fritas o puré"],
          ["Pizzeta de muzzarella", 9900, "Individual", "v"],
          ["Fideos con manteca", 9500, "O con salsa de tomate", "v"]
        ]
      }
    ]
  },
  {
    id: "postres", nombre: "Postres", corto: "Postres", color: "amarillo", foto: "copa",
    texto: "Tortas, copas y helados",
    secciones: [
      {
        id: "tortas", nombre: "Tortas", titulo: ["Tortas"], color: "blanco", foto: "cheesecake",
        nota: "Por porción. Consultá cuáles hay hoy.",
        productos: [
          ["Cheesecake de frutos rojos", 8900, "Horneado, con salsa casera", "v"],
          ["Tarta de limón y merengue", 8500, "Masa dulce, crema de limón y merengue italiano", "v"],
          ["Chocotorta", 7900, "Galletitas de chocolate, dulce de leche y queso crema", "v"],
          ["Torta de chocolate", 8900, "Húmeda, con relleno de dulce de leche", "v"],
          ["Selva negra", 9200, "Bizcochuelo de cacao, crema y cerezas", "v"],
          ["Torta de manzana", 7500, "Tibia, con canela", "v"],
          ["Pionono de dulce de leche", 6900, "Con coco y nueces", "v"],
          ["Torta de ricota", 7500, "Con un toque de naranja", "v"]
        ]
      },
      {
        id: "dulces", nombre: "Postres de la casa", titulo: ["Postres", "de la casa"], color: "blanco", foto: "tiramisu",
        nota: "",
        productos: [
          ["Tiramisú", 8900, "Vainillas embebidas en café, mascarpone y cacao", "v"],
          ["Flan casero", 6900, "Con dulce de leche y crema", "v"],
          ["Panqueques de dulce de leche", 8500, "Dos unidades, flameados al azúcar", "v"],
          ["Volcán de chocolate", 9900, "Tibio, con helado de crema", "v"],
          ["Panna cotta", 7900, "Con salsa de frutos rojos"],
          ["Peras al vino tinto", 7900, "Con crema apenas batida", "v"],
          ["Queso y dulce", 6900, "De batata, de membrillo o de cayote con nueces", "v"],
          ["Ensalada de frutas", 5900, "De estación", "v"]
        ]
      },
      {
        id: "copas", nombre: "Copas heladas", titulo: ["Copas", "heladas"], color: "amarillo", foto: "copa",
        nota: "Tres bochas de helado, a elección.",
        productos: [
          ["Copa Venecia", 10900, "Crema, frutos rojos, merengue y crema batida", "v"],
          ["Copa de chocolate", 10500, "Chocolate, brownie, salsa tibia y nueces", "v"],
          ["Dulce de leche con banana", 9900, "Con salsa de caramelo y almendras", "v"],
          ["Affogato", 7900, "Helado de crema con un expreso caliente encima", "v"],
          ["Don Pedro", 9500, "Helado de crema, whisky y nueces", "v"],
          ["Bochas de helado", 6900, "Dos gustos, en copa", "v"]
        ]
      }
    ]
  },
  {
    id: "bebidas", nombre: "Bebidas", corto: "Bebidas", color: "rojo", foto: "trago",
    texto: "Licuados, tragos y cervezas",
    secciones: [
      {
        id: "licuados", nombre: "Licuados y jugos", titulo: ["Licuados", "y jugos"], color: "negro", foto: "licuado",
        nota: "Los licuados pueden ser con agua, leche o leche vegetal.",
        productos: [
          ["Licuado de una fruta", 7200, "Banana, frutilla, durazno, ananá o melón", "v"],
          ["Licuado de dos frutas", 7900, "Combinación a elección", "v"],
          ["Batido de frutilla y crema", 8900, "Helado de frutilla, leche y crema batida", "v"],
          ["Batido de dulce de leche", 8900, "Helado de dulce de leche, leche y crema batida", "v"],
          ["Batido de chocolate", 8900, "Helado de chocolate, leche y galletitas", "v"],
          ["Exprimido de naranja", 6500, "Hecho en el momento", "v"],
          ["Jugo verde", 7500, "Manzana, pepino, limón, menta y jengibre", "v"]
        ]
      },
      {
        id: "sinalcohol", nombre: "Limonadas y sin alcohol", titulo: ["Limonadas", "y sin alcohol"], color: "negro", foto: "limonada",
        nota: "",
        productos: [
          ["Limonada con menta y jengibre", 6500, "Vaso", "v"],
          ["Jarra de limonada", 13500, "Un litro. Clásica, con menta y jengibre o de frutos rojos", "vc"],
          ["Té frío de durazno", 5900, "Casero", "v"],
          ["Agua mineral", 3500, "Con o sin gas", "v"],
          ["Agua saborizada", 3900, "Pomelo, naranja o manzana", "v"],
          ["Gaseosa", 3900, "Línea completa", "v"],
          ["Tónica con pomelo", 4900, "Con hielo y romero", "v"],
          ["Cerveza sin alcohol", 5900, "Porrón", "v"]
        ]
      },
      {
        id: "tragos", nombre: "Tragos", titulo: ["Tragos"], color: "rojo", foto: "trago",
        nota: "También hay versiones sin alcohol del mojito y del daiquiri.",
        productos: [
          ["Spritz veneciano", 10500, "Aperitivo de naranja, espumante, soda y rodaja de naranja"],
          ["Bellini", 9900, "Espumante y durazno, el clásico nacido en Venecia"],
          ["Vermut con soda", 7900, "Rosso, con naranja y aceitunas"],
          ["Fernet con cola", 8500, ""],
          ["Gin tonic", 10500, "Clásico, de frutos rojos o de pepino"],
          ["Campari con naranja", 8900, "Con jugo exprimido"],
          ["Negroni", 10900, "Gin, Campari y vermut rosso"],
          ["Mojito", 9900, "Ron, lima, menta y soda"],
          ["Daiquiri de frutilla", 9900, "Ron y frutillas frescas"],
          ["Caipiriña", 9500, "Cachaza, lima y azúcar"],
          ["Café irlandés", 9900, "Whisky, café y crema"]
        ]
      },
      {
        id: "cervezas", nombre: "Cervezas", titulo: ["Cervezas"], color: "negro", foto: "cerveza", tamanos: ["Pinta", "Jarra"],
        nota: "La pinta es de medio litro y la jarra, de un litro y medio.",
        productos: [
          ["Rubia", [6500, 17500], "Suave y refrescante"],
          ["Roja", [6900, 18500], "Maltosa, de amargor medio"],
          ["Negra", [6900, 18500], "Con notas de café y cacao"],
          ["IPA", [7500, 19900], "Cítrica, de amargor marcado"],
          ["De trigo", [6900, 18500], "Turbia, con un toque de naranja"],
          ["Radler", [6900, 18500], "Rubia con limonada"]
        ]
      },
      {
        id: "vinos", nombre: "Vinos", titulo: ["Vinos"], color: "blanco", foto: "vino", tamanos: ["Copa", "Botella"],
        nota: "Consultá las etiquetas disponibles.",
        productos: [
          ["Malbec", [6500, 24900], "Mendoza"],
          ["Cabernet sauvignon", [6500, 24900], "Mendoza"],
          ["Tinto de Calamuchita", [7500, 28900], "Bodega de la zona"],
          ["Torrontés", [6200, 22900], "Salta"],
          ["Rosado de malbec", [6200, 22900], "Servido bien frío"],
          ["Espumante extra brut", [6900, 26900], ""]
        ]
      }
    ]
  }
];

/* Búsquedas sugeridas: son palabras que encuentran productos de la carta. */
const ANTOJOS = ["Dulce de leche", "Chocolate", "Frutilla", "Tostado", "Cheddar", "Jamón crudo", "Palta", "Helado"];
