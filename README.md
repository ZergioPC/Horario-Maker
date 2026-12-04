<p align="center">
  <img src="public/Logo.png" alt="Logo de Horario Maker" width="180" />
</p>

<h1 align="center">Horario Maker</h1>
<p align="center"><strong>Hecho por <a href="https://www.instagram.com/zergiopalacios/">Sergio Palacios</a></strong></p>

## Descripción

Horario Maker es una aplicación web para organizar tus materias universitarias de forma rápida y visual porque a las universidades les importa un carajo la estabilidad emocional de sus alumnos _* se enoja*_. 

## Prueba la app

**[Abrir Horario Maker](https://zergiopc.github.io/Horario-Maker/)**

## Instrucciones de uso

1. En la pantalla de inicio puedes elegir el tema, importar materias previamente o directamente comenzar.
2. En el panel lateral _(O en la parte inferior si estas en movil)_ Está el panel para agregar el listado de materias. 
3. Una vez creada, puedes activarla para tu horario, para quitarla de tu horario lo haces directamente en el tablero.
4. En el encabezado se encuentra el botón **↓** para descargar tu horario como imagen.
5. Puedes tener más de un horario en construcción. En la parte superior del tablero puedes agregarlos y gestionarlos.

### Importar materias desde JSON

Puedes importar materias usando el formato `JSON`, tienes una guía de como usar un chat de IA para obtener las materias desde el programa que den las universidades. 

Link de la guía [aquí](https://zergiopc.github.io/Horario-Maker/docs/importar-materias.html).

> También hay un ejemplo descargable para importar materias [`public/ejemplo-materias.json`](public/ejemplo-materias.json).

## Desarrollo

Requiere `pnpm@11.3.0`.

```bash
pnpm install
pnpm dev      # servidor de desarrollo
pnpm lint     # verificar con ESLint
pnpm build    # generar dist/
```

## Apoya el proyecto

Si Horario Maker te fue útil, puedes invitarme a un café:

<a href="https://ko-fi.com/zergiopc" target="_blank" rel="noopener noreferrer">
  <img src="docs/support_me_on_kofi_badge_red.png" alt="Support me on Ko-fi" width="200" />
</a>
