// Festejos de mi tienda — Catálogo de productos
// Para agregar un producto, copiá un bloque { ... } y cambiá los datos. Es el único archivo que necesitás editar.
// Separá cada producto con una coma. El catálogo está vacío: cargá tus productos dentro de los corchetes [ ].
//
// Campos:
//   id              (obligatorio) Único para cada producto, sin espacios. Ej: "cerveza-lata-473"
//   nombre          (obligatorio) Nombre que ve el cliente.
//   marca           Marca o proveedor. Opcional.
//   categoria       (obligatorio) Debe coincidir EXACTO con una categoría de config.js:
//                   Cervezas, Vinos, Espumantes y Champagne, Whiskys, Rones, Fernet y Aperitivos,
//                   Otros Destilados y Licores, Gaseosas, Energizantes.
//   precio          (obligatorio) Número, sin signo ni puntos. Ej: 1450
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

window.PRODUCTOS = [
    {    
    id: "cerveza-lata-473",
    nombre: "Cerveza Rubia Lata 473 ml",
    marca: "Mi Marca",
    categoria: "Cervezas",
    alcohol: true,
    precio: 120
  },
];
