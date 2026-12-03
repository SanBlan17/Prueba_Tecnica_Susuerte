# Brief — Página "Servicios y puntos de venta" de Susuerte S.A.

> Caso de práctica. Los datos de puntos de venta, direcciones y teléfonos son **ficticios**.

## Contexto

Susuerte S.A. es una empresa de juegos de suerte y azar y servicios que atiende a sus clientes a través de una amplia red de puntos de venta. Además del chance y las loterías, en un punto Susuerte se pueden hacer giros, recargas, pagos de servicios públicos, comprar el SOAT y más.

Muchos clientes **no saben todo lo que pueden hacer en un punto Susuerte** ni **cuál es el punto más cercano**. Mercadeo quiere una página nueva que resuelva esas dos preguntas y que permita a las personas interesadas **postularse para ser asesor o aliado comercial**.

## Objetivos de la página

1. Mostrar de forma clara el **portafolio de servicios**.
2. Permitir **buscar puntos de venta por municipio**.
3. Recibir **solicitudes de personas interesadas en ser aliados** (formulario).

## Público

Clientes de todas las edades, muchos de municipios pequeños. **La mayoría entra desde el celular**, a veces con conexión lenta. La página debe ser liviana, con textos claros y botones grandes.

## Secciones (una sola página con menú)

| Sección | Contenido |
|---|---|
| Encabezado | Logo de Susuerte (puede ser texto), menú: Servicios · Puntos de venta · Sé nuestro aliado. En celular, menú tipo hamburguesa. |
| Hero | Título: *"Todo lo que necesitas, en un punto Susuerte"*. Subtítulo: *"Juega, paga, recarga y envía dinero cerca de ti."* Botón: *"Encuentra tu punto"* que lleve al buscador. |
| Servicios | Tarjetas generadas **desde `servicios.json`**: nombre, descripción corta y categoría. Filtro por categoría. Etiqueta "Nuevo" si aplica. |
| Puntos de venta | Lista generada **desde `puntos-de-venta.json`**, con un **buscador o selector por municipio**: nombre del punto, dirección, horario y servicios disponibles. |
| Sé nuestro aliado | Formulario: nombre completo, cédula, municipio (lista), correo, celular y si tiene local comercial (sí/no). |
| Pie de página | Redes sociales (pueden ser enlaces a `#`), aviso **"Juega con responsabilidad. Prohibida la venta a menores de 18 años."** y "© 2026 Susuerte S.A." |

## Reglas del formulario

- Todos los campos son obligatorios.
- La cédula debe tener solo números, entre 6 y 10 dígitos.
- El correo debe tener un formato válido.
- El celular debe tener 10 dígitos y empezar por 3.
- Debe incluir una casilla obligatoria de **autorización de tratamiento de datos personales** (Ley 1581 de 2012).
- Si hay errores, se muestran **junto a cada campo**, sin recargar la página.
- Si todo está bien, se muestra un mensaje de confirmación y se limpia el formulario. **No hace falta enviar los datos a un servidor.**

## Identidad visual

| Uso | Color |
|---|---|
| Azul Susuerte (principal) | `#1D3A8F` |
| Amarillo Susuerte (acento) | `#F5C400` |
| Fondo | `#FFFFFF` / `#F4F6FB` |
| Texto | `#222222` |

- **Tipografía:** cualquier fuente de Google Fonts legible (por ejemplo, Poppins o Nunito).
- **Imágenes:** puedes usar íconos libres o bloques de color. Si usas el logo o a Lucky (el conejo de Susuerte), tómalos de susuerte.com.
