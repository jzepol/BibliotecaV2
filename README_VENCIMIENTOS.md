# Sistema de Recordatorios de Vencimiento de Préstamos

Este sistema permite enviar recordatorios automáticos por email a los asociados cuando sus préstamos están próximos a vencer o ya han vencido.

## Características

- ✅ Envía recordatorios 2 días antes del vencimiento
- ✅ Envía recordatorios urgentes a préstamos ya vencidos
- ✅ Email con diseño profesional y responsive
- ✅ Diferentes estilos para préstamos vencidos vs próximos a vencer
- ✅ Incluye detalles del préstamo (libro, autor, fecha de vencimiento, estado)
- ✅ Manejo de errores y logging
- ✅ Interfaz web para ejecución manual
- ✅ Script independiente para automatización

## Archivos Creados

1. **`lib/checkVencimientos.ts`** - Función principal de verificación
2. **`src/app/api/prestamos/check-vencimientos/route.ts`** - Endpoint API
3. **`scripts/checkVencimientos.js`** - Script independiente para automatización
4. **Botón en el dashboard** - Interfaz web para ejecución manual

## Cómo Usar

### 1. Ejecución Manual desde el Dashboard

1. Ve a la sección "Préstamos" en el dashboard
2. Haz clic en el botón verde "📧 Enviar Recordatorios (Vencidos + Próximos)"
3. Confirma la acción
4. El sistema enviará emails a:
   - Préstamos que vencen en los próximos 2 días
   - Préstamos que ya están vencidos

### 2. Ejecución via API

```bash
# GET request
curl http://localhost:3000/api/prestamos/check-vencimientos

# POST request
curl -X POST http://localhost:3000/api/prestamos/check-vencimientos
```

### 3. Automatización con Cron (Linux/Mac)

Agrega esta línea a tu crontab para ejecutar diariamente a las 9:00 AM:

```bash
0 9 * * * cd /ruta/a/tu/proyecto && node scripts/checkVencimientos.js
```

### 4. Automatización con Task Scheduler (Windows)

1. Abre "Programador de tareas"
2. Crea una nueva tarea
3. Programa para ejecutar diariamente: `node scripts/checkVencimientos.js`
4. Establece el directorio de trabajo en tu proyecto

## Configuración de Email

Asegúrate de tener estas variables de entorno configuradas:

```env
EMAIL_FROM=tu-email@gmail.com
EMAIL_PASS=tu-contraseña-de-aplicacion
```

**Nota:** Para Gmail, usa una "Contraseña de aplicación" en lugar de tu contraseña normal.

## Lógica de Verificación

El sistema busca préstamos que cumplan cualquiera de estas condiciones:

### Préstamos próximos a vencer:
- Están en estado "ACTIVO"
- Vencen en los próximos 2 días
- Aún no han vencido (fecha actual < fecha de vencimiento)

### Préstamos vencidos:
- Están en estado "VENCIDO" 
- O están en estado "ACTIVO" pero la fecha de vencimiento ya pasó

## Tipos de Email

### Email de Recordatorio (Próximo a vencer):
- **Asunto:** "Recordatorio de devolución de libro"
- **Diseño:** Verde, informativo
- **Mensaje:** Recordatorio amigable

### Email Urgente (Vencido):
- **Asunto:** "URGENTE: Libro vencido - Devolución requerida"
- **Diseño:** Rojo, con advertencias
- **Mensaje:** Urgente, requiere devolución inmediata

## Personalización

### Cambiar el período de anticipación

En `lib/checkVencimientos.ts`, modifica esta línea:

```typescript
const diaLimite = new Date(hoy.getTime() + 2 * 24 * 60 * 60 * 1000) // Cambia el 2 por los días que desees
```

### Personalizar el email

Modifica el HTML en la función `sendEmail` para cambiar el diseño del email.

## Logs y Monitoreo

El sistema registra:
- Cantidad de préstamos encontrados (próximos a vencer + vencidos)
- Emails enviados exitosamente con su tipo (VENCIDO o PRÓXIMO A VENCER)
- Errores en el envío de emails
- Resumen final del proceso

## Troubleshooting

### Error: "Could not find a declaration file for module 'nodemailer'"

Ejecuta:
```bash
npm install --save-dev @types/nodemailer
```

### Error de autenticación de Gmail

1. Verifica que `EMAIL_FROM` y `EMAIL_PASS` estén correctos
2. Asegúrate de usar una contraseña de aplicación de Gmail
3. Habilita la verificación en dos pasos en tu cuenta de Google

### No se envían emails

1. Verifica la conexión a internet
2. Revisa los logs en la consola
3. Confirma que hay préstamos que cumplan los criterios
4. Verifica la configuración de email

## Seguridad

- Los emails se envían solo a asociados con préstamos activos o vencidos
- Se incluye manejo de errores para evitar interrupciones
- Los logs no incluyen información sensible
- El sistema es idempotente (puede ejecutarse múltiples veces sin duplicar emails)
- Diferentes niveles de urgencia según el estado del préstamo 