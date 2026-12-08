// Festejos de mi tienda — Catálogo de productos
// Para agregar un producto, copiá un bloque { ... } y cambiá los datos. Es el único archivo que necesitás editar.
// Separá cada producto con una coma. Cargá tus productos dentro de los corchetes [ ].
// Los whiskys de abajo son una lista inicial de ejemplo, SIN precio: borrá los que no vayas a vender y completá "precio" en los demás.
//
// Campos:
//   id              (obligatorio) Único para cada producto, sin espacios. Ej: "cerveza-lata-473"
//   nombre          (obligatorio) Nombre que ve el cliente.
//   marca           Marca o proveedor. Opcional.
//   categoria       (obligatorio) Debe coincidir EXACTO con una categoría de config.js:
//                   Cervezas, Vinos, Espumantes y Champagne, Whiskys, Rones, Fernet y Aperitivos,
//                   Otros Destilados y Licores, Gaseosas, Energizantes.
//   precio          Número, sin signo ni puntos. Ej: 1450. Si lo dejás en null (o no lo ponés), el producto se muestra
//                   como "Precio a confirmar" y todavía no se puede agregar al carrito. Cargá el precio cuando lo tengas.
//   precioAnterior  Precio antes del descuento. Si es mayor que "precio", se tacha y se muestra el -% automáticamente.
//   etiqueta        Texto del sello de oferta (ej: "2x1", "Oferta"). Si lo ponés, reemplaza al -% automático.
//   oferta          true si debe aparecer en la categoría "Ofertas".
//   combo           true para mostrarlo en la sección "Ofertas Relámpago y Combos" de la portada.
//   alcohol         true si es una bebida alcohólica: muestra el aviso de venta a mayores de 18 años.
//                   (Cervezas, vinos, espumantes, whiskys, rones, fernet y destilados. No va en gaseosas ni energizantes.)
//   disponible      false para mostrarlo como "Sin stock". Si no lo ponés, se considera disponible.
//   imagen          URL o ruta de la foto. Ej: "img/cerveza.jpg". Si falta o no carga, se muestra una imagen genérica.
//
// Ejemplo (borrá las dos barras // del comienzo de cada línea para activarlo):
//
//   {
//     id: "cerveza-lata-473",
//     nombre: "Cerveza Rubia Lata 473 ml",
//     marca: "Mi Marca",
//     categoria: "Cervezas",
//     alcohol: true,
//     precio: 120
//   },

// ---------- Whiskys (lista inicial, precios a completar) ----------
window.PRODUCTOS = [
  { id: "whisky-johnnie-walker-red-label-750-ml", nombre: "Johnnie Walker Red Label 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-red-label-1-l", nombre: "Johnnie Walker Red Label 1 L", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-black-label-12-anos-750-ml", nombre: "Johnnie Walker Black Label 12 años 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-black-label-12-anos-1-l", nombre: "Johnnie Walker Black Label 12 años 1 L", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-double-black-750-ml", nombre: "Johnnie Walker Double Black 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-green-label-750-ml", nombre: "Johnnie Walker Green Label 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-gold-label-reserve-750-ml", nombre: "Johnnie Walker Gold Label Reserve 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-johnnie-walker-blue-label-750-ml", nombre: "Johnnie Walker Blue Label 750 ml", marca: "Johnnie Walker", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-chivas-regal-12-anos-750-ml", nombre: "Chivas Regal 12 años 750 ml", marca: "Chivas Regal", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-chivas-regal-12-anos-1-l", nombre: "Chivas Regal 12 años 1 L", marca: "Chivas Regal", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-chivas-regal-18-anos-750-ml", nombre: "Chivas Regal 18 años 750 ml", marca: "Chivas Regal", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jack-daniel-s-old-no-7-750-ml", nombre: "Jack Daniel's Old No. 7 750 ml", marca: "Jack Daniel's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jack-daniel-s-old-no-7-1-l", nombre: "Jack Daniel's Old No. 7 1 L", marca: "Jack Daniel's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jack-daniel-s-gentleman-jack-750-ml", nombre: "Jack Daniel's Gentleman Jack 750 ml", marca: "Jack Daniel's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jack-daniel-s-tennessee-honey-750-ml", nombre: "Jack Daniel's Tennessee Honey 750 ml", marca: "Jack Daniel's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jack-daniel-s-tennessee-fire-750-ml", nombre: "Jack Daniel's Tennessee Fire 750 ml", marca: "Jack Daniel's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jim-beam-white-750-ml", nombre: "Jim Beam White 750 ml", marca: "Jim Beam", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-maker-s-mark-bourbon-750-ml", nombre: "Maker's Mark Bourbon 750 ml", marca: "Maker's Mark", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-canadian-club-classic-750-ml", nombre: "Canadian Club Classic 750 ml", marca: "Canadian Club", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-j-b-rare-750-ml", nombre: "J&B Rare 750 ml", marca: "J&B", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-j-b-rare-1-l", nombre: "J&B Rare 1 L", marca: "J&B", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-ballantine-s-finest-750-ml", nombre: "Ballantine's Finest 750 ml", marca: "Ballantine's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-ballantine-s-finest-1-l", nombre: "Ballantine's Finest 1 L", marca: "Ballantine's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-dewar-s-white-label-750-ml", nombre: "Dewar's White Label 750 ml", marca: "Dewar's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-dewar-s-white-label-1-l", nombre: "Dewar's White Label 1 L", marca: "Dewar's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-dewar-s-12-anos-750-ml", nombre: "Dewar's 12 años 750 ml", marca: "Dewar's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-old-parr-12-anos-750-ml", nombre: "Old Parr 12 años 750 ml", marca: "Old Parr", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-buchanan-s-12-anos-750-ml", nombre: "Buchanan's 12 años 750 ml", marca: "Buchanan's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-grant-s-triple-wood-750-ml", nombre: "Grant's Triple Wood 750 ml", marca: "Grant's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-black-white-blended-scotch-750-ml", nombre: "Black & White Blended Scotch 750 ml", marca: "Black & White", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-cutty-sark-blended-scotch-750-ml", nombre: "Cutty Sark Blended Scotch 750 ml", marca: "Cutty Sark", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-the-famous-grouse-blended-scotch-1-l", nombre: "The Famous Grouse Blended Scotch 1 L", marca: "The Famous Grouse", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-white-horse-blended-scotch-1-l", nombre: "White Horse Blended Scotch 1 L", marca: "White Horse", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-teacher-s-highland-cream-750-ml", nombre: "Teacher's Highland Cream 750 ml", marca: "Teacher's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-passport-scotch-750-ml", nombre: "Passport Scotch 750 ml", marca: "Passport", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-william-lawson-s-blended-scotch-750-ml", nombre: "William Lawson's Blended Scotch 750 ml", marca: "William Lawson's", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-glenfiddich-12-anos-750-ml", nombre: "Glenfiddich 12 años 750 ml", marca: "Glenfiddich", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-the-glenlivet-12-anos-700-ml", nombre: "The Glenlivet 12 años 700 ml", marca: "The Glenlivet", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-the-macallan-12-anos-double-cask-700-ml", nombre: "The Macallan 12 años Double Cask 700 ml", marca: "The Macallan", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jameson-irish-whiskey-750-ml", nombre: "Jameson Irish Whiskey 750 ml", marca: "Jameson", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-jameson-irish-whiskey-1-l", nombre: "Jameson Irish Whiskey 1 L", marca: "Jameson", categoria: "Whiskys", alcohol: true, precio: null },
  { id: "whisky-bushmills-original-700-ml", nombre: "Bushmills Original 700 ml", marca: "Bushmills", categoria: "Whiskys", alcohol: true, precio: null }
];
