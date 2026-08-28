# Cursor

Este repositorio incluye el plugin de **Canva** a nivel de proyecto: el servidor MCP oficial y las skills de diseño.

## Canva

Configuración en `.cursor/`:

- **MCP:** `.cursor/mcp.json` apunta a `https://mcp.canva.com/mcp`
- **Skills:** `.cursor/skills/canva/` (Apache License 2.0, procedentes de [canva-sdks/canva-skills](https://github.com/canva-sdks/canva-skills))

### Autenticación

El MCP de Canva usa OAuth. En Cursor Desktop:

1. Abre **Customize** o **Settings → MCP**
2. Conecta el servidor `canva`
3. Inicia sesión en Canva cuando el navegador lo pida

En Cloud Agents, autentica Canva en el IDE de escritorio; la autenticación interactiva no está disponible en el agente remoto.

También puedes instalar el plugin desde el marketplace con `/add-plugin canva`.

### Skills incluidas

| Skill | Uso |
| --- | --- |
| `canva-edit-design` | Editar texto, medios, formato y título de un diseño |
| `canva-design-feedback` | Revisión de jerarquía, copy, layout y accesibilidad |
| `canva-implement-feedback` | Aplicar comentarios de revisión al diseño |
| `canva-brand-check` | Comparar un diseño con un brand kit |
| `canva-bulk-create` | Generar un diseño por fila desde CSV/tabla (Enterprise) |
| `canva-resize-for-social-media` | Redimensionar a formatos de Facebook, Instagram y LinkedIn |

### Ejemplos

```
Revisa este diseño de Canva y dime qué mejorar
Cambia el titular de este diseño de Canva y ponlo en negrita
Comprueba si este diseño está alineado con el brand kit
Redimensiona el diseño DABcd1234ef para todas las redes sociales
Implementa el feedback de los comentarios en mi presentación
```
