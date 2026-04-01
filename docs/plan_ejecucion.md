# Plan de Ejecución: Ecosistema de Monitoreo Bio-Afectivo Pediátrico

## 1. Antecedentes y Motivación
El proyecto tiene como objetivo construir una aplicación móvil y para relojes inteligentes que permita a los padres monitorear el bienestar emocional de sus hijos (específicamente episodios de miedo o tristeza) a través del análisis de la Frecuencia Cardíaca (HR) y la Variabilidad de la Frecuencia Cardíaca (HRV), enfocándose en la métrica RMSSD.

## 2. Alcance e Impacto
- **Alcance:** 
  - Watch App (iOS/Android) para la recolección pasiva e inteligente de datos biométricos.
  - Aplicación Parental multiplataforma (Flutter) para visualización de alertas y estado (Semáforo de Bienestar).
  - Backend seguro y encriptado para el procesamiento de datos y algoritmos de Machine Learning (ML).
- **Impacto:** Proveer una herramienta temprana y no invasiva de apoyo a la crianza, alineada con las normativas legales colombianas (Ley 1581).

## 3. Solución Propuesta y Arquitectura
Siguiendo los estándares del ecosistema definido en `AGENTS.md`:
- **Arquitectura Backend:** Hexagonal + DDD (Domain-Driven Design). Backend desarrollado en Node.js/TypeScript, base de datos PostgreSQL, Drizzle ORM.
- **Frontend (Padres):** Flutter para asegurar paridad entre iOS y Android. Diseño siguiendo heurísticas de UX y WCAG 2.2.
- **Watch App:** Swift (Apple Watch) y Kotlin (Wear OS) nativo para optimización de batería y acceso a sensores (HealthKit / Health Services).
- **Machine Learning:** Procesamiento híbrido (TensorFlow Lite en el reloj para anomalías básicas y procesamiento profundo en la nube para modelos personalizados).

## 4. Alternativas Consideradas
- **Clasificación INVIMA:** Se evaluó el registro como Dispositivo Médico (SaMD), pero se descartó para la primera fase (MVP). Se catalogará estrictamente como App de **"Bienestar y Comunicación"** para evitar cuellos de botella regulatorios.
- **Modelos de ML:** Se priorizará la creación de un modelo ML **Personalizado** que incluye un período de calibración de 48 horas por niño, sobre un modelo General, dado el aumento en la precisión (del 70% al 95%).

## 5. Plan de Implementación por Fases

### Fase 1: Arquitectura Legal y Ética (Mes 1)
- Redacción de Políticas de Privacidad y Términos de Uso adaptados a la Ley 1581 (Autorización Reforzada).
- Definición de la estrategia de marketing y legal de cara al INVIMA (Bienestar vs Médico).
- Configuración inicial de repositorios y monorepo.

### Fase 2: Investigación de Datos y Modelado Bio-Afectivo (Meses 2-3)
- Adquisición de Datasets públicos (ej. DEAP) para entrenamiento inicial de modelos.
- Desarrollo del algoritmo de calibración base para establecer los umbrales personalizados.
- Diseño y desarrollo del Backend (PostgreSQL + Drizzle + Arquitectura Hexagonal).

### Fase 3: Desarrollo de la Watch App (Meses 4-6)
- Integración con APIs de salud (HealthKit / Health Services) para lectura de intervalos R-R.
- Implementación de la lógica de "muestreo inteligente" basada en el acelerómetro (reducción del muestreo en actividad física intensa).
- Diseño de UI infantil mínima.

### Fase 4: Desarrollo de la App Parental (Flutter) (Meses 5-8)
- Implementación del "Semáforo de Bienestar Emocional".
- Desarrollo del sistema de notificaciones push en tiempo real (latencia < 30s).
- Visualización de históricos y tendencias semanales.

### Fase 5: Pruebas de Usuario y Validación (Meses 9-10)
- Ajustes de los algoritmos para reducir "Falsos Positivos".
- Pruebas unitarias de Backend usando Vitest con Strategic Coverage (100/80/0) y TDD.
- Optimización de latencia en la transmisión de alertas.

### Fase 6: Lanzamiento y Evolución (Mes 11+)
- Lanzamiento del MVP enfocado en el rango de 6 a 12 años.
- Mecanismos de retroalimentación de los padres para la mejora continua del modelo de ML.

## 6. Verificación y Testing
- **Backend:** Test-Driven Development (TDD) en los módulos de dominio.
- **UI/UX:** Evaluaciones heurísticas (Nielsen) y validación de accesibilidad WCAG 2.2 para la app parental.
- **Rendimiento:** Validación de consumo de batería en los dispositivos Wearables bajo el modo de muestreo inteligente.

## 7. Estrategias de Migración y Rollback
- **Base de Datos:** Uso de migraciones versionadas y seguras con Drizzle ORM.
- **Despliegues:** Lanzamientos escalonados (Phased Rollouts) en las tiendas de aplicaciones para monitorear anomalías iniciales y permitir un Rollback rápido a versiones estables si los sensores fallan.