<p align="center"><img src="https://raw.githubusercontent.com/AECODE-ConstruThon/correo-assets/main/encabezado-construthon.jpg" alt="ConstruThon: un edificio dibujado con letras y símbolos de código" width="100%"></p>

# Nombre de tu proyecto

> **ConstruThon 2026** · Equipo **CT-041** · do it
> prevencion y seguimiento evolutivo de trabajadores y familias en postas o hospitales del peru.
## Antes de entregar

- [ ] La solución abre y completa su caso de uso principal **sin errores** (bases, art. 6.5).
- [ ] Hay un enlace o canal para probarla (enlace, bot de Telegram o WhatsApp, formulario u otro) y **seguirá disponible hasta el final del Demo Day** (6.2 y 6.4).
- [ ] Agregué como miembro de este repositorio la cuenta de AECODE que indica el correo de habilitación (6.3).
- [ ] No hay claves, contraseñas ni datos personales en el repositorio **ni en su historial** (7.5).
- [ ] Usé solo datos de prueba o públicos (2.7).
- [ ] Declaré la IA que usé y los componentes reutilizados (secciones 3 y 5).
- [ ] Envié el formulario de entrega con el enlace de este repositorio.

## 1. Problema e impacto — criterio A (25 puntos)
 
- **El problema real:** Muchas emergencias cardíacas se detectan tarde porque el electrocardiograma (ECG) no está al alcance de todos: los equipos son caros y, cuando se usan equipos sencillos, la señal sale con ruido eléctrico y de movimiento que dificulta la lectura. Además, los datos de salud son sensibles (Ley 29733 de Protección de Datos Personales, Perú) y las plataformas que los manejan suelen publicarse sin controles básicos de seguridad.
- **Para quién es:** Personal de salud de centros con pocos recursos (postas, consultorios, brigadas) que necesita tomar un ECG y leerlo con confianza, y los pacientes cuyos datos pasan por la plataforma.
- **Qué cambia con ella:** Antes, sin un equipo de ECG accesible, el paciente se derivaba o se quedaba sin control, y una señal con ruido podía llevar a lecturas dudosas. Con Vita-Pulse se toma el ECG con hardware de bajo costo, la señal se limpia con filtrado de Fourier y el profesional la revisa en una plataforma web auditada en seguridad.
 
## 2. Cómo probar la solución — criterio B (25 puntos)
 
- **Enlace o canal de prueba:** https://vita-pulse.replit.app/
- **Acceso:** Público, no requiere usuario ni clave.
- **Caso de uso principal, paso a paso:**
  1. Abrir https://vita-pulse.replit.app/ y revisar las secciones *Salud cardiovascular*, *Evaluación preventiva* y *Nuestra misión*.
  2. [Describir la demo del ECG: por ejemplo, cargar una señal de prueba, aplicar el filtrado de Fourier y comparar la señal original con la filtrada.]
  3. [Resultado que debe ver quien prueba: por ejemplo, la señal limpia junto a la original y un aviso para que un profesional la revise.]
- **Qué hace la solución con la información:** Guía una decisión preventiva: orienta al usuario a una evaluación profesional y [entrega al profesional una señal de ECG filtrada para su lectura]. No reemplaza la consulta médica.
- **Seguridad verificada:** Se hizo una auditoría ética de caja negra sobre el enlace público con OWASP ZAP 2.17 (escaneo automatizado, política Dev Standard) y SecurityHeaders.com:
  - Resultado inicial: nota **D** y 11 alertas en ZAP (0 altas, 3 medias, 5 bajas, 3 informativas).
  - Parche: cabeceras de seguridad en `.replit` (Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) y fuentes servidas desde el propio sitio en lugar de un CDN externo.
  - Resultado después del parche: nota **[__]** y **[__]** alertas en ZAP.
  - Riesgo aceptado: la cookie `GAESA` pertenece a la infraestructura de Google/Replit y el hosting no permite modificar `Set-Cookie`.

## 3. Uso de IA — criterio C (15 puntos)
 
| Herramienta o modelo | Para qué se usa | Dónde corre |
|---|---|---|
| Replit Agent | Generar y ajustar la estructura de la web y los retratos ilustrativos del equipo | Apoyo para construirla |
| Claude (Anthropic) | Revisar el código, interpretar la auditoría de seguridad y redactar el parche de cabeceras | Apoyo para construirla |

 
- **Flujos de automatización o agentes:** No aplica: la solución no ejecuta agentes ni flujos automatizados. El filtrado de la señal usa la transformada de Fourier, un método matemático que no es IA.
- **Cómo se verifica el resultado:** La señal filtrada se muestra junto a la original para que el profesional compare. Los hallazgos de seguridad salen de herramientas estándar (OWASP ZAP y SecurityHeaders.com), cuyos reportes cualquiera puede repetir con el mismo enlace.
- **Quién decide al final:** El profesional de salud. Vita-Pulse entrega una señal más legible y orienta a la evaluación preventiva, pero el diagnóstico y la decisión clínica quedan siempre en la persona. La web lo indica: «Esta página no sustituye una consulta médica».
 
## 4. Viabilidad — criterio D (10 puntos)
 
- **Costo de operación:** Hosting web en Replit: [S/ __ al mes]. Hardware de ECG por unidad: [S/ __]. La seguridad no agrega costo: son cabeceras de configuración.
- **Límites:** Es un prototipo universitario. No es un dispositivo médico certificado ni tiene validación clínica. [La web aún no muestra la señal del hardware en tiempo real.] No guarda datos reales de pacientes.
- **Datos necesarios:** Señales de ECG de prueba o de bases públicas (por ejemplo, PhysioNet) para validar el filtro. En un piloto real, señales tomadas con el consentimiento del paciente.
- **Qué falta para un piloto:**
  1. Conectar el hardware a la web y mostrar la señal original y la filtrada.
  2. Validar el filtro con señales públicas y la revisión de un profesional de salud.
  3. Probarlo en un centro de salud aliado, con consentimiento informado y protección de datos según la Ley 29733.
 
## 5. Componentes reutilizados y licencias
 
La solución se construye durante el hackathon (6.6). Se pueden reutilizar librerías abiertas y componentes propios previos, **declarados aquí**. El equipo responde por las licencias de lo que use (7.4).
 
| Componente | Origen y licencia | ¿Existía antes del 5 de diciembre? |
|---|---|---|
| React y Vite | https://react.dev · https://vitejs.dev · MIT | Sí |
| Tailwind CSS | https://tailwindcss.com · MIT | Sí |
| Radix UI y componentes shadcn/ui | https://www.radix-ui.com · https://ui.shadcn.com · MIT | Sí |
| lucide-react (íconos) | https://lucide.dev · ISC | Sí |
| framer-motion | https://www.framer.com/motion · MIT | Sí |
| Express | https://expressjs.com · MIT | Sí |
| Fuentes DM Sans y Fraunces (@fontsource) | https://fontsource.org · SIL Open Font License 1.1 | Sí |
| Plantilla de proyecto de Replit (pnpm workspace) | https://replit.com · [revisar términos de Replit] | Sí |
| Imágenes de fondo y consulta médica | [Origen y licencia de cada imagen] | [ No] |
| Retratos ilustrativos del equipo | Generados con IA (Replit Agent), no representan personas reales | No |
 
## 6. Equipo

| Nombre | Rol |
|---|---|
| _Nombre y apellido_ | _Qué hizo_ |

## 7. Demo (opcional)

_Enlace a un video de hasta 3 minutos._
