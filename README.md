# Mi ruleta

PWA instalable para crear una ruleta de decisiones privada. Los espacios, porcentajes y colores se guardan en el almacenamiento local del navegador; no se envían a ningún servicio.

## Probar en una computadora

Con Python instalado, abre una terminal en esta carpeta y ejecuta:

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000` en un navegador moderno. El modo sin conexión y la instalación PWA requieren un contexto seguro: `localhost` sirve para probar en la computadora; en un teléfono, el sitio debe abrirse desde una dirección HTTPS para que el navegador permita instalarlo.

## Instalar en el teléfono

Publica estos archivos en un servidor HTTPS privado que controles y abre la dirección en el teléfono conectado. En Android/Samsung, usa el menú del navegador y elige **Instalar aplicación** o **Añadir a pantalla de inicio**. En iPhone, abre la página en Safari, toca **Compartir** y elige **Añadir a pantalla de inicio**. No hace falta publicar en una tienda.

La ruleta admite hasta 100 premios. Cada probabilidad es independiente y se configura como porcentaje, en incrementos de 0,01%. Las probabilidades pueden sumar menos de 100%: el resto es la posibilidad de que no salga premio. La suma no puede superar 100%; cuando sucede, el giro se desactiva hasta corregirla.

Puedes personalizar el aspecto con siete ambientes: nocturno, Navidad, Halloween, otoño, primavera, verano e invierno. Cada uno cambia la paleta, el fondo, el personaje de la ruleta y los efectos visuales; el campo **Personaje** permite escribir tu propio emoji, y al dejarlo vacío se usa el personaje de la estación. Puedes apagar los efectos y los sonidos por separado. Los sonidos se sintetizan en el dispositivo con Web Audio; no se descargan archivos.

La portada incluye plantillas de meses, colores, números, dado, piedra-papel-tijera, sí/no, gana-o-pierde y gachapón. Al crear una desde la galería se guarda como una ruleta separada: **Mi ruleta** original conserva sus espacios, colores, probabilidades y Pity. Cada ruleta nueva mantiene su propia configuración y contador; puedes volver a la colección y eliminar las copias que ya no uses.

El modo **Pity** viene activado y garantiza el premio elegido después del límite configurado (70 tiradas por defecto); puedes desactivarlo y el progreso se conserva entre aperturas. **Tirada x10** ejecuta hasta diez tiradas animadas; se detiene si aparece el objetivo Pity. Puedes usar **Saltar · siguiente tirada** para iniciar otra tirada después de un resultado. Los datos permanecen en el almacenamiento local de cada navegador; no se sincronizan entre dispositivos. Si borras los datos del sitio, también se borra la ruleta guardada.
