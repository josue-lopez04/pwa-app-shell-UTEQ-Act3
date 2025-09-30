# Mi PWA — App Shell (Actividad 3)

**Alumno:** Josué López Hernández  
**Materia/Grupo:** 2022371020 IDGS10
**Fecha:** 30 DE SEP 2025

## 1) ¿Qué es?
Aplicación web progresiva con **App Shell** (encabezado, menú y pie) y una vista con **contenido dinámico** (lista de tareas). Funciona **sin conexión** porque guarda en caché lo necesario.

## 2) ¿Qué incluye?
- Encabezado, menú, pie de página y vista de contenido.
- **Service Worker** para guardar el App Shell y los datos.
- **Manifest** con íconos, nombre y colores.
- **Datos dinámicos** cargados desde `data/tareas.json`.

## 3) Cómo abrir y probar
1. Abrir la carpeta del proyecto en VS Code.  
2. Usar “Live Server” (Go Live) para abrir en el navegador.  
3. Cargar una vez con internet.  
4. Apagar internet (o marcar “Offline” en DevTools).  
5. Recargar: la app sigue funcionando y se ven las tareas.

## 4) Estructura
/ (index.html, styles.css, app.js, sw.js, manifest.json)
data/tareas.json
img/icon-192.png, icon-512.png


## 5) Notas de arquitectura (simple)
- El **App Shell** (HTML/CSS/JS básicos) se guarda en caché para que cargue rápido y funcione offline.  
- Los **datos** (tareas) se piden a un JSON. Si no hay internet, se muestran los que quedaron guardados.

## 6) Checklist de la rúbrica
- [x] App Shell completo y responsivo.  
- [x] Service Worker con caché (shell y contenido).  
- [x] Manifest con íconos, nombre y colores.  
- [x] Contenido dinámico integrado (lista desde JSON).  
- [x] README claro y corto.
