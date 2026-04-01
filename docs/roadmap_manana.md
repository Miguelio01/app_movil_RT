# Roadmap de Continuación: Ecosistema de Monitoreo Bio-Afectivo

Este documento resume el progreso alcanzado hoy y establece la hoja de ruta detallada para continuar con el desarrollo mañana.

## 🏁 Progreso Alcanzado (Hoy)

### 1. Arquitectura Legal y Técnica (Fase 1)
- [x] **Configuración del Workspace:** Monorepo con Turborepo + pnpm inicializado.
- [x] **Estructura de Carpetas:** `apps/backend`, `apps/parent-app`, `apps/watch-app-*` creados.
- [x] **Marco Legal:** Redacción de la Política de Privacidad bajo la Ley 1581 (Colombia) en `docs/politica_privacidad.md`.

### 2. Núcleo Inteligente y Dominio (Fase 2)
- [x] **Modelado de Dominio:** Definición de modelos `Child`, `BiometricData` y `EmotionalAlert`.
- [x] **Reglas de Detección:** Algoritmos para identificar Miedo (Pico BPM + Caída RMSSD) y Tristeza (Baja HRV persistente).
- [x] **Validación (TDD):** Configuración de Vitest y ejecución exitosa de pruebas unitarias de detección emocional.
- [x] **Caso de Uso:** Implementación de `AnalyzeBiometricData` para orquestar el análisis de datos.
- [x] **Persistencia Local:** Configuración de SQLite + Drizzle ORM para almacenamiento local (Local-First).

---

## 🚀 Plan de Trabajo para Mañana

### Tarea 1: Activar la Base de Datos (Infraestructura)
1.  **Generar Migraciones:** Usar `drizzle-kit` para crear las tablas físicas en el archivo `app_local.db`.
2.  **Implementar Repositorio SQLite:** Crear el adaptador `SQLiteChildRepository` que implemente la interfaz `ChildRepository` para persistir datos reales.
3.  **Prueba de Integración:** Realizar un test que guarde un log de un niño y verifique que se escribe físicamente en la base de datos local.

### Tarea 2: Comunicación y Notificaciones
1.  **Servidor API:** Implementar un servidor ligero (Fastify o Express) en `apps/backend` para recibir los datos del reloj inteligente.
2.  **Notificador de Alertas:** Crear el adaptador `FirebaseAlertNotifier` (o un mock inicial por consola) para enviar las alertas al celular del padre.
3.  **Endpoint de Recepción:** Crear el endpoint `POST /biometrics` que llame a nuestro Caso de Uso de análisis.

### Tarea 3: Inicio de la Interfaz de Usuario (Frontend)
1.  **Configuración de Flutter:** Inicializar el proyecto en `apps/parent-app`.
2.  **Semáforo de Bienestar:** Diseñar el componente visual que muestra el estado emocional del niño (Verde, Azul, Naranja, Rojo).
3.  **Conexión Local:** Preparar la conexión del celular con el backend local (SQLite).

---

## 📝 Notas de J.A.R.V.I.S. para Miguel
- **Prioridad 1:** Asegurar que las migraciones de SQLite funcionen correctamente. Esto nos permitirá tener un prototipo funcional sin depender de servidores externos.
- **Enfoque IA:** Los cálculos actuales son precisos, pero mañana podríamos empezar a recolectar datos para el "Modelo de Calibración de 48 horas" que hará la detección personalizada.

**¿Deseas que preparemos algo más antes de cerrar por hoy, Miguel?**
