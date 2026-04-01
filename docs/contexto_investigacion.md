# Aplicación Monitoreo Cardíaco Infantil Emocional

## Análisis Integral y Hoja de Ruta para el Desarrollo de un Ecosistema de Monitoreo Bio-Afectivo Pediátrico: Integración de Varianza Cardíaca, Computación Afectiva y Marco Regulatorio en Colombia

La evolución de la computación afectiva y las tecnologías ponibles o wearables ha abierto una frontera sin precedentes en la supervisión parental y el cuidado de la salud mental infantil. La posibilidad de decodificar el estado emocional de un niño a través de bioseñales cardiovasculares no es solo un avance técnico, sino una herramienta de mediación que permite a los cuidadores interpretar respuestas fisiológicas que el infante, debido a su etapa de desarrollo cognitivo, a menudo no puede expresar verbalmente. El núcleo de esta propuesta radica en la utilización de la frecuencia cardíaca (HR) y su variabilidad (HRV) como biomarcadores objetivos de estados de distrés, específicamente el miedo y la tristeza.

Este informe detalla el estado actual de la investigación científica en la materia, establece los parámetros normativos para la población pediátrica, analiza las limitaciones tecnológicas de los dispositivos actuales y propone un plan de ejecución meticuloso para la implementación de una solución de software integrada para dispositivos móviles y relojes inteligentes dentro del marco legal colombiano.

### Fundamentos Científicos de la Interacción entre Emoción y Dinámica Cardíaca

La relación entre los estados afectivos y la función cardíaca está mediada por el sistema nervioso autónomo (SNA), el cual actúa como el brazo ejecutor de las respuestas emocionales procesadas en el sistema límbico. En la infancia, la maduración del SNA es un proceso dinámico que influye directamente en la capacidad de autorregulación emocional. El miedo, como respuesta adaptativa ante una amenaza percibida, activa de manera predominante el sistema nervioso simpático (SNS), provocando la liberación de catecolaminas como la adrenalina y la noradrenalina. Esta cascada bioquímica resulta en una taquicardia inmediata, un estrechamiento de los vasos sanguíneos y un aumento de la presión arterial, preparando al organismo para la acción.

Por el contrario, la tristeza y los estados depresivos en niños se asocian a menudo con una disfunción en el tono parasimpático, reflejada en una disminución de la variabilidad de la frecuencia cardíaca. La teoría polivagal sugiere que el nervio vago es el principal modulador de la interacción social y la calma; por lo tanto, una reducción en la variabilidad cardíaca de alta frecuencia (HF−HRV) se interpreta como un indicador de vulnerabilidad emocional y dificultades en la regulación del afecto negativo. En estudios con niños de 9 a 14 años, se ha demostrado que métricas específicas como el pNN20 (el porcentaje de intervalos latido a latido que difieren en más de 20 ms) tienen una correlación positiva con sentimientos autoinformados de soledad, especialmente en varones.

### La Variabilidad de la Frecuencia Cardíaca (HRV) como Biomarcador

A diferencia de la frecuencia cardíaca simple, que solo mide el número de latidos por minuto, la HRV analiza las fluctuaciones temporales entre latidos sucesivos, conocidos como intervalos R-R. Un sistema cardiovascular sano y resiliente presenta una alta variabilidad, lo que indica un equilibrio dinámico entre el acelerador (simpático) y el freno (parasimpático) del organismo. La cuantificación de estos intervalos permite extraer métricas en los dominios del tiempo, la frecuencia y no lineales.

Para el desarrollo de la aplicación, la métrica RMSSD es crítica, ya que su reducción aguda es un signo precursor de estrés emocional intenso, permitiendo la generación de alertas antes de que el niño manifieste una crisis conductual externa.

### Parámetros Normativos y Variaciones Pediátricas por Edad

Uno de los mayores retos en la monitorización pediátrica es la variabilidad de los signos vitales según el desarrollo fisiológico. Un ritmo cardíaco de 140 latidos por minuto es normal en un recién nacido, pero indicaría una taquicardia severa en un adolescente. La aplicación debe integrar tablas de referencia precisas para evitar falsos positivos que generen ansiedad innecesaria en los padres.

| Etapa del Desarrollo | Frecuencia Cardíaca en Reposo (lpm) |
| -------------------- | ----------------------------------- |
| Recién nacido (0-3 meses) | 110 – 160 |
| Lactante (6-12 meses) | 90 – 130 |
| Niño pequeño (1-3 años)| 80 – 125 |
| Preescolar (3-6 años) | 70 – 115 |
| Escolar (6-12 años) | 60 – 100 |
| Adolescente (12-18 años)| 60 – 100 |

### Identificación de Firmas Biométricas de Miedo y Tristeza

| Emoción | Respuesta de Frecuencia Cardíaca (HR) | Respuesta de Variabilidad Cardíaca (HRV) |
| ------- | ------------------------------------- | ---------------------------------------- |
| Miedo / Pánico | Incremento significativo y rápido | Disminución drástica del RMSSD y HF |
| Tristeza / Soledad | Elevación leve o normalidad | Reducción de la variabilidad total y pNN20 |
| Estrés Crónico | Elevación persistente en reposo | Reducción sostenida del SDNN |

### Estado del Arte en Tecnologías de Sensado y Limitaciones de Wearables

La mayoría de los relojes inteligentes modernos utilizan la fotopletismografía (PPG) para medir la frecuencia cardíaca. Aunque es altamente efectiva en condiciones estáticas, presenta desafíos críticos en entornos pediátricos debido a los artefactos de movimiento.

**Comparativa: Apple Watch vs. Wear OS**
- **Apple Watch:** Precisión superior, pero el monitoreo en background está restringido a sesiones de salud/ejercicio (HealthKit/SensorKit).
- **Wear OS:** Permite mayor libertad con Foreground Services, pero tiene un impacto severo en la batería.
- **Solución:** Muestreo inteligente basado en el acelerómetro (reducción de muestreo en alta actividad física).

### Inteligencia Artificial y Algoritmos de Clasificación Emocional

Los modelos personalizados (que aprenden del usuario individual) logran una precisión del 95.59%, comparada con el 69.92% de los modelos generalizados. Se recomienda una fase de calibración. Algoritmos como Random Forest y Redes Neuronales son ideales.

### Marco Legal y Regulatorio en Colombia

- **Ley 1581 de 2012:** Protección de datos sensibles de menores. Requiere "Autorización Reforzada" de los padres y encriptación.
- **INVIMA:** Para un time-to-market más corto, la app debe posicionarse como una herramienta de "Bienestar General" y no como un "Dispositivo Médico de Diagnóstico".

### Diseño UX/UI

Uso del "Semáforo de Bienestar Emocional":
- Verde: Calma
- Azul: Posible Tristeza (Variabilidad baja)
- Naranja: Estrés Agudo / Miedo (Pico de HR, caída de RMSSD)
- Rojo: Alerta Crítica (Taquicardia extrema)