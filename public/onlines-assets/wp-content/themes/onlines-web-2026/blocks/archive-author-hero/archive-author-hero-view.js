/**
 * Archivo de autor - Hero — View Script
 *
 * Revela el collage cuando entra en pantalla:
 *   1. Fondo de puntos: lo resuelve el componente compartido blocks/patron-puntos/.
 *   2. Letras decorativas: fade + desplazamiento.
 *   3. Foto de perfil: fade + escala.
 *   4. Apps flotantes: zoom escalonado con el data-delay de cada burbuja.
 *      Quedan quietas: el collage no las anima despues del reveal.
 *   5. Cursor decorativo: fade al final y despues arranca su recorrido en loop.
 *
 * Mismo contrato que home-contacto: cada nodo recibe la clase `is-visible` y el
 * CSS resuelve la transicion. Sin IntersectionObserver se revela todo de una.
 *
 * El recorrido del cursor es la variante de waypoints relativos de
 * home-contacto-view.js (fracciones del contenedor, no px), que es la que sirve
 * para un collage que cambia de tamano entre desktop y mobile.
 */
(function () {
    'use strict';

    var BLOCK_SELECTOR   = '.archive-author-hero';
    var COLLAGE_SELECTOR = '.archive-author-hero__collage';
    var DOTS_SELECTOR    = '.js-archive-author-hero-dots';
    var AA_SELECTOR      = '.js-archive-author-hero-aa';
    var FOTO_SELECTOR    = '.js-archive-author-hero-foto';
    var APP_SELECTOR     = '.js-archive-author-hero-app';
    var CURSOR_SELECTOR  = '.js-archive-author-hero-cursor';

    var CURSOR_DELAY      = 560; /* ms — el cursor cierra la secuencia de reveal */
    var CURSOR_LOOP_DELAY = 380; /* ms — respiro entre mostrar el cursor y arrancar */

    /* Mismo breakpoint que el @media del CSS: el collage de mobile no es un
       recorte proporcional del de escritorio, va corrido 55px a la izquierda. */
    var MOBILE_MQ = '(max-width: 1023px)';

    /* Fracciones del collage de escritorio (460 x 594). El primero es la
       posicion de reposo del Figma; el resto pasa por las cuatro burbujas. El
       punto sensible del cursor es su vertice superior izquierdo, por eso los
       waypoints con click quedan levemente arriba y a la izquierda del centro
       de cada app. */
    var CURSOR_WAYPOINTS = [
        { x: 0.18, y: 0.36, pause: 520 },
        { x: 0.22, y: 0.22, pause: 720, click: true }, /* Notion  */
        { x: 0.50, y: 0.15, pause: 480 },
        { x: 0.78, y: 0.24, pause: 720, click: true }, /* Cursor  */
        { x: 0.83, y: 0.44, pause: 700, click: true }, /* Figma   */
        { x: 0.55, y: 0.60, pause: 460 },
        { x: 0.34, y: 0.52, pause: 720, click: true }, /* VS Code */
        { x: 0.16, y: 0.66, pause: 520 }
    ];

    /* El mismo recorrido sobre el collage de mobile (340 x 340). Los dos arrays
       tienen que mantener la misma cantidad de puntos: el indice del recorrido
       se conserva al cruzar el breakpoint. */
    var CURSOR_WAYPOINTS_MOBILE = [
        { x: 0.07, y: 0.59, pause: 520 },
        { x: 0.13, y: 0.37, pause: 720, click: true }, /* Notion  */
        { x: 0.45, y: 0.28, pause: 480 },
        { x: 0.83, y: 0.40, pause: 720, click: true }, /* Cursor  */
        { x: 0.88, y: 0.74, pause: 700, click: true }, /* Figma   */
        { x: 0.60, y: 0.90, pause: 460 },
        { x: 0.28, y: 0.87, pause: 720, click: true }, /* VS Code */
        { x: 0.10, y: 0.75, pause: 520 }
    ];

    function lerp(inicio, fin, progreso) {
        return inicio + ((fin - inicio) * progreso);
    }

    function easeInOutSine(progreso) {
        return -(Math.cos(Math.PI * progreso) - 1) / 2;
    }

    function revelar(nodo) {
        if (nodo) {
            nodo.classList.add('is-visible');
        }
    }

    /* Ejecuta onEnter una sola vez cuando el nodo entra en pantalla */
    function observarUno(nodo, onEnter) {
        if (!nodo) {
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                observer.disconnect();
                onEnter(nodo);
            });
        }, { threshold: 0.25 });

        observer.observe(nodo);
    }

    /* Revela cada nodo de la lista con su propio retardo al entrar en pantalla */
    function observarLista(nodos) {
        if (!nodos || !nodos.length) {
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                var nodo = entry.target;
                observer.unobserve(nodo);

                window.setTimeout(function () {
                    revelar(nodo);
                }, parseInt(nodo.getAttribute('data-delay'), 10) || 0);
            });
        }, { threshold: 0.25 });

        Array.prototype.forEach.call(nodos, function (nodo) {
            observer.observe(nodo);
        });
    }

    /* Recorrido en loop del cursor sobre el collage */
    function iniciarRecorridoCursor(cursor, area) {
        if (!cursor || !area) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        /* Se consulta en cada lectura, sin cachear: al rotar el telefono o cruzar
           el breakpoint el recorrido se reacomoda solo, igual que ya pasa con
           area.offsetWidth, que se vuelve a leer en cada frame. */
        var mql = window.matchMedia(MOBILE_MQ);

        function puntos() {
            return mql.matches ? CURSOR_WAYPOINTS_MOBILE : CURSOR_WAYPOINTS;
        }

        var indiceActual   = 0;
        var fase           = 'pausa';
        var faseInicio     = null;
        var clickDisparado = false;
        var desde          = null;
        var hasta          = null;

        function aPixeles(waypoint) {
            return {
                x: area.offsetWidth * waypoint.x,
                y: area.offsetHeight * waypoint.y
            };
        }

        function posicionar(punto) {
            cursor.style.left = punto.x + 'px';
            cursor.style.top  = punto.y + 'px';
        }

        function pulsoClick() {
            cursor.classList.add('is-clicking');
            window.setTimeout(function () {
                if (cursor.isConnected) {
                    cursor.classList.remove('is-clicking');
                }
            }, 220);
        }

        function empezarMovimiento(timestamp) {
            var siguiente = (indiceActual + 1) % puntos().length;
            desde          = aPixeles(puntos()[indiceActual]);
            hasta          = aPixeles(puntos()[siguiente]);
            fase           = 'movimiento';
            faseInicio     = timestamp;
            clickDisparado = false;
        }

        function empezarPausa(timestamp) {
            fase           = 'pausa';
            faseInicio     = timestamp;
            clickDisparado = false;
        }

        function tick(timestamp) {
            if (!cursor.isConnected || !area.isConnected) {
                return;
            }

            if (faseInicio === null) {
                faseInicio = timestamp;
                posicionar(aPixeles(puntos()[indiceActual]));
            }

            if (fase === 'pausa') {
                var waypoint      = puntos()[indiceActual];
                var pausaTranscurrida = timestamp - faseInicio;

                if (waypoint.click && !clickDisparado && pausaTranscurrida >= 90) {
                    clickDisparado = true;
                    pulsoClick();
                }

                if (pausaTranscurrida >= waypoint.pause) {
                    empezarMovimiento(timestamp);
                }
            } else {
                var siguiente = (indiceActual + 1) % puntos().length;
                var duracion  = puntos()[siguiente].click ? 1380 : 1100;
                var progreso  = Math.min((timestamp - faseInicio) / duracion, 1);

                posicionar({
                    x: lerp(desde.x, hasta.x, easeInOutSine(progreso)),
                    y: lerp(desde.y, hasta.y, easeInOutSine(progreso))
                });

                if (progreso >= 1) {
                    indiceActual = siguiente;
                    empezarPausa(timestamp);
                }
            }

            window.requestAnimationFrame(tick);
        }

        posicionar(aPixeles(puntos()[0]));
        window.requestAnimationFrame(tick);
    }

    function mostrarCursor(cursor, area) {
        revelar(cursor);
        window.setTimeout(function () {
            iniciarRecorridoCursor(cursor, area);
        }, CURSOR_LOOP_DELAY);
    }

    function iniciar() {
        var bloque = document.querySelector(BLOCK_SELECTOR);

        if (!bloque) {
            return;
        }

        var collage = bloque.querySelector(COLLAGE_SELECTOR);
        var dots    = bloque.querySelector(DOTS_SELECTOR);
        var aa      = bloque.querySelector(AA_SELECTOR);
        var foto    = bloque.querySelector(FOTO_SELECTOR);
        var apps    = bloque.querySelectorAll(APP_SELECTOR);
        var cursor  = bloque.querySelector(CURSOR_SELECTOR);

        /* El componente escucha el mouse sobre el padre del contenedor, que es
           el collage: el mismo sistema de coordenadas del recorrido del cursor. */
        if (dots && window.onlinesPatronPuntos) {
            window.onlinesPatronPuntos.init({ contenedor: dots });
        }

        if (!('IntersectionObserver' in window)) {
            revelar(aa);
            revelar(foto);
            Array.prototype.forEach.call(apps, revelar);
            mostrarCursor(cursor, collage);
            return;
        }

        observarUno(aa, revelar);
        observarUno(foto, revelar);
        observarLista(apps);
        observarUno(cursor, function (nodo) {
            window.setTimeout(function () {
                mostrarCursor(nodo, collage);
            }, CURSOR_DELAY);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();
