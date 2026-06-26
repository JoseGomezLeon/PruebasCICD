# PruebasCICD

Repositorio de prueba para validar un circuito CI/CD con GitHub Actions.

## Flujo CI/CD

El workflow esta en `.github/workflows/manual-aff-cicd.yml`.

### CI

Se ejecuta en:

- Cada `push` a la rama `Inicial_CICD`.
- Cada `pull_request` hacia `Inicial_CICD` o `main`.
- Ejecucion manual desde `Actions -> Manual AFF CI/CD -> Run workflow`.

Validaciones:

- `README.md` existe y no esta vacio.
- `MANUAL-AFF.html` existe y no esta vacio.
- El HTML contiene estructura minima: `doctype`, `html`, `head`, `title`, `body` y cierre `html`.

### CD

Se ejecuta solo cuando hay `push` directo a `Inicial_CICD`.

Pasos:

1. Prepara una carpeta `dist`.
2. Copia `MANUAL-AFF.html` como `dist/index.html`.
3. Sube `dist` como artefacto de GitHub Pages.
4. Publica el artefacto en GitHub Pages.

## Activar GitHub Pages

En GitHub, entrar al repositorio y configurar:

```text
Settings -> Pages -> Build and deployment -> Source -> GitHub Actions
```

Luego subir la rama:

```bash
git push -u origin Inicial_CICD
```
