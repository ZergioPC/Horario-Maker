# HORARIO MAKER

App que facilite la creación de horarios para estudiantes

> Se podría usar un mcp para obtener los horarios?

## Importar materias desde JSON

Desde **Ajustes → Materias → Importar materias…** puedes cargar un archivo JSON
o pegar su contenido. Las materias válidas se agregan a la lista global y luego
las puedes pasar al tablero como cualquier otra.

La guía completa está en [`docs/importar-materias.html`](docs/importar-materias.html)
y también se abre desde el propio panel con el enlace **Ver instrucciones**.

Formato esperado:

```json
{
  "version": 1,
  "materias": [
    {
      "nombre": "Cálculo Diferencial",
      "grupo": "A",
      "colorId": "azul",
      "horas": [
        { "dia": "LU", "hora": 7 },
        { "dia": "MI", "hora": 9 }
      ]
    }
  ]
}
```

Reglas:

- `nombre` y `grupo` son obligatorios.
- `horas` debe tener al menos una entrada con `dia` y `hora`.
- Días aceptados: `LU`, `MA`, `MI`, `JU`, `VI`, `SA` (también `lunes`, `1`, etc.).
- Horas aceptadas: enteros de 7 a 21, o textos como `"7:00"` / `"07:00"`.
- `colorId` es opcional; si falta o no existe se asigna uno automáticamente.
- También se acepta un array en la raíz (`[{ ... }]`) sin el objeto contenedor.
- Las materias duplicadas (mismo nombre, grupo y horas) se omiten.

Hay un ejemplo descargable en [`public/ejemplo-materias.json`](public/ejemplo-materias.json).
