# Proyecto Museos | Visitas a Museos

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=flat-square&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![2025](https://img.shields.io/badge/Proyecto_académico-2025-lightgrey?style=flat-square)

## Descripción

Aplicación web desarrollada como proyecto académico de la **Universidad Panamericana (UP)**, orientada a la consulta, exploración y visualización de información estadística sobre visitas a museos.

La plataforma integra una interfaz interactiva con un backend en PHP y una base de datos relacional MySQL, permitiendo consultar registros de visitas, aplicar filtros y presentar indicadores y resúmenes por país.

## Funcionalidades

- Consulta de registros de visitantes mediante tablas dinámicas.
- Filtrado por fechas, nacionalidad, país de residencia, lenguas, motivo de visita, frecuencia y escolaridad.
- Selección múltiple de nacionalidades y lenguas.
- Visualización y eliminación individual de filtros activos.
- Panel de indicadores de visitas totales, nacionales y extranjeras, lengua principal y motivo de visita más frecuentes.
- Resumen por país con conteos por residencia y nacionalidad y lenguas principales más frecuentes.
- Comunicación asíncrona entre frontend y backend mediante AJAX y JSON.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| HTML5 y CSS3 | Interfaz y presentación visual. |
| JavaScript y jQuery 3.6.0 | Interactividad, filtros y solicitudes AJAX. |
| PHP y MySQLi | Procesamiento de solicitudes y acceso a datos. |
| MySQL | Almacenamiento relacional, consultas y agregaciones estadísticas. |

## Estructura del proyecto

```text
Proyecto-Museos/
├── Museos/
│   ├── index.html       # Interfaz principal
│   ├── styles.css       # Estilos visuales
│   ├── filtros.js       # Interactividad y comunicación con el backend
│   ├── loadData.php     # Consultas y procesamiento de datos
│   └── INEGI-logo.jpg   # Recurso gráfico de terceros
├── config.example.php
├── .gitignore
└── README.md
```

## Ejecución local

Se requiere PHP con la extensión MySQLi (y soporte para `get_result`), un servidor MySQL y acceso al esquema y datos originales o a una base compatible. Puede utilizarse un entorno local como XAMPP.

1. Clonar o descargar el repositorio.
2. Preparar una base de datos compatible con el esquema utilizado por `loadData.php`. El nombre configurado originalmente es `panteras`.
3. Copiar `config.example.php` como `config.local.php` en la raíz del repositorio y configurar un usuario de MySQL con contraseña y permisos de lectura sobre la base de datos. El archivo local está excluido de Git. También se pueden definir `DB_HOST`, `DB_USER`, `DB_PASS` y `DB_NAME` como variables de entorno (tienen prioridad). No publicar credenciales reales. Mantener `Museos/` como raíz pública del servidor.
4. Desde la raíz del repositorio, ejecutar:

   ```bash
   php -S localhost:8000 -t Museos
   ```

5. Abrir `http://localhost:8000` en el navegador. Se requiere acceso al CDN de jQuery salvo que se configure una copia local.

## Contexto académico

Este proyecto fue desarrollado con fines educativos como parte de la formación universitaria en la Universidad Panamericana. Se publica como referencia del trabajo académico y del aprendizaje sobre la integración de interfaces web, consultas SQL parametrizadas, relaciones entre tablas, agregaciones y comunicación cliente-servidor.

No constituye una plataforma oficial del Instituto Nacional de Estadística y Geografía (INEGI), ni implica afiliación, aprobación o respaldo por parte de dicha institución. El logotipo y otros recursos de terceros conservan los derechos y condiciones de uso correspondientes. No se certifica la procedencia de los datos originales.

## Licencia

El código del proyecto se distribuye bajo la **GNU General Public License v3.0 (GPL-3.0)**. Consulta el archivo [LICENSE](LICENSE) con el texto completo de la licencia para conocer los términos y condiciones aplicables.

Los recursos de terceros, en su caso (logotipos, datos y demás materiales) no quedan automáticamente cubiertos por esta licencia.

---

**Universidad Panamericana · Proyecto académico · 2025**
