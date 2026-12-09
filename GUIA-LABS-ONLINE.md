# Guía paso a paso — Laboratorios ONLINE
### Capacitación de ciberseguridad · Sector ANDESCO (evento online)

Todo el taller vive en **un solo enlace**. Compártelo por chat al iniciar el evento:

> ## 🔗 Portal del taller
> **https://luisalbertopaezduran-maker.github.io/simulacro-cib/taller/**

Desde ahí se ve el video y se entra a cada laboratorio. Enlaces directos por si los necesitas:

| Recurso | Enlace |
|---|---|
| 🎬 Video de arranque (2:47) | https://www.youtube.com/watch?v=F7pYHN9iC9I |
| 🧪 Lab 1 · Phishing por QR | https://luisalbertopaezduran-maker.github.io/simulacro-cib/ |
| 🧪 Lab 2 · WhatsApp falso | https://luisalbertopaezduran-maker.github.io/simulacro-cib/whatsapp/ |
| 📱 QR del portal | `ayudas de guia/qr-taller.png` |
| 📱 QR del Lab 1 | `ayudas de guia/qr-simulacro.png` |

---

## Antes del evento (5 min de prueba)
1. Abre el **portal** en tu navegador y confirma que carga el video.
2. Abre el **Lab 1** desde el celular con **datos móviles** (no wifi) → debe salir la pantalla roja.
3. Abre el **Lab 2** y crea un chat de prueba.
4. Ten tu Kali lista para las demos en vivo (Lab 3–5) y la pantalla compartida.
5. Prepara el chat del evento para pegar el enlace del portal.

---

## Parte A · Laboratorios que hacen los asistentes (autoservicio)

### 🧪 Lab 1 — Phishing por QR ("el regalo")
**Objetivo:** sentir en carne propia cuánto entrega el dispositivo sin tocar nada.
1. Pega el enlace del portal o proyecta el **QR del portal**.
2. Pide que abran **Lab 1** (o escaneen el QR del Lab 1).
3. Aparece "Acceso remoto detectado" + temporizador. Deja 10 segundos de tensión.
4. Que pulsen **"Ver qué pasó"**.
5. Que lean **"Lo que vimos de ti"** (dispositivo, navegador, batería, IP).
6. **Debrief (2 min):** ¿qué los hizo abrirlo? → urgencia + curiosidad. Repasa los 4 consejos.

### 🧪 Lab 2 — Capturas de WhatsApp falsas
**Objetivo:** entender que una captura no es prueba.
1. Que abran **Lab 2** desde el portal.
2. Nombre del contacto: "Banco" o "Gerencia".
3. Agregar mensajes alternando "contacto" y "yo"; incluir uno urgente (pago/bloqueo).
4. Señalar la marca de agua **SIMULACRO**: sin ella, nadie notaría que es falso.
5. **Debrief:** ante pedidos por chat (dinero/datos) → **verificar por otro canal**.

---

## Parte B · Demos del facilitador (en vivo, por compartir pantalla)

> Estas corren en Kali Linux. Los asistentes las **ven**; para reproducirlas ellos
> mismos necesitan su propia Kali (local o en la nube). Repo del taller:
> `git clone https://github.com/luisalbertopaezduran-maker/simulacro-cib.git`
> (los scripts de las demos están en la carpeta local del facilitador, en `demos/`).

### 🧪 Lab 3 — Robo de credenciales (SET)
1. En tu Kali: `sudo setoolkit`
2. Sigue `demos/03-credential-harvest.md` (clona un login de laboratorio).
3. Escribe un usuario/clave **de prueba** → aparece `PARAM: clave=...`
4. **Mensaje:** tener login = "existe"; solo el **2FA** lo vuelve "efectivo".

### 🧪 Lab 4 — Reconocimiento
1. `./demos/02-recon.sh scanme.nmap.org`
2. Muestra puertos, versiones y tecnologías.
3. **Mensaje:** la exposición se gestiona (inventario, superficie mínima, parches).

### 🧪 Lab 5 — Captura de tráfico
1. `sudo ./demos/04-captura-trafico.sh`
2. Abre el login HTTP de laboratorio y escribe una clave de prueba.
3. La contraseña aparece en texto plano en la captura.
4. **Mensaje:** HTTPS siempre; cuidado con wifi públicas; 2FA de red de seguridad.

---

## Si algo falla (plan B)
| Problema | Solución |
|---|---|
| El video no carga en la sala | Abre el enlace directo de YouTube en otra pestaña. |
| Un asistente no abre el Lab | Que pruebe con datos móviles; reenvía el enlace directo. |
| No puedes compartir Kali | Ten grabada (o capturada) una demo de respaldo de Lab 3–5. |
| Pages tarda tras un cambio | Espera 1–2 min; la URL no cambia. |

## ¿Cómo actualizar los labs online?
Edita los archivos en `site/` y publica:
```bash
cd /home/kali/capacitacion-andesco/site
git add -A && git commit -m "ajuste" && git push
```
En ~1 minuto se refleja en las mismas URLs.
