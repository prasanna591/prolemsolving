(() => {
    'use strict';

    /*
     * Título con línea bajo cada renglón — Componente compartido.
     *
     * Dibuja una línea fina debajo de cada renglón RENDERIZADO del título, que
     * se extiende hasta el ancho del elemento. Los saltos de línea no se
     * conocen de antemano: el título puede traer <br> explícitos y además se
     * parte solo al angostar la ventana, así que no alcanza con partir por <br>
     * en PHP. Hay que medir el wrap real en el navegador.
     *
     * El nodo de medición conserva los <br> del original, de modo que agrupar
     * las palabras por offsetTop captura las dos cosas a la vez.
     *
     * Uso desde el bloque anfitrión:
     *
     *   <h3 class="mi-bloque__titulo js-titulo-renglones"
     *       data-titulo-renglones="Un trabajo<br>en conjunto">Un trabajo<br>en conjunto</h3>
     *
     * El atributo data- es la fuente de verdad: el script reescribe el
     * contenido del elemento en cada medición y necesita el texto original
     * intacto para volver a partirlo.
     */

    const TITLE_SELECTOR = '.js-titulo-renglones';
    const LINE_CLASS = 'titulo-renglones__linea';
    const LINE_TEXT_CLASS = 'titulo-renglones__texto';
    const LINE_RULE_CLASS = 'titulo-renglones__puntos';
    const MEASURE_CLASS = 'titulo-renglones__measure';
    const WORD_CLASS = 'titulo-renglones__palabra';
    const TOP_EPSILON = 1;

    /* Colapsa espacios pero respeta los saltos de línea del original */
    const normalizeText = (text) => text.replace(/[^\S\n]+/g, ' ').trim();

    /* Segmentos separados por los <br> del título */
    const getSourceSegments = (titleElement) => {
        const source = titleElement.dataset.tituloRenglones || '';

        if (!source) {
            return [];
        }

        return source
            .split(/<br\s*\/?>/i)
            .map((segment) => normalizeText(segment))
            .filter((segment) => segment !== '');
    };

    /* Cada palabra en su propio span: así se puede leer su offsetTop */
    const createMeasureNode = (segments) => {
        const measureNode = document.createElement('span');
        measureNode.className = MEASURE_CLASS;
        measureNode.setAttribute('aria-hidden', 'true');

        segments.forEach((segment, segmentIndex) => {
            if (segmentIndex > 0) {
                measureNode.appendChild(document.createElement('br'));
            }

            segment.split(' ').forEach((word, wordIndex, words) => {
                const wordNode = document.createElement('span');
                wordNode.className = WORD_CLASS;
                wordNode.textContent = word;
                measureNode.appendChild(wordNode);

                if (wordIndex < words.length - 1) {
                    measureNode.appendChild(document.createTextNode(' '));
                }
            });
        });

        return measureNode;
    };

    /* Agrupa las palabras por su posición vertical: cada grupo es un renglón */
    const getWrappedLines = (measureNode) => {
        const wordNodes = Array.from(measureNode.querySelectorAll('.' + WORD_CLASS));

        if (!wordNodes.length) {
            return [];
        }

        const lines = [];
        let currentTop = null;
        let currentWords = [];

        wordNodes.forEach((wordNode) => {
            const wordTop = Math.round(wordNode.offsetTop);

            if (currentTop === null || Math.abs(wordTop - currentTop) <= TOP_EPSILON) {
                currentWords.push(wordNode.textContent || '');
                currentTop = currentTop === null ? wordTop : currentTop;
                return;
            }

            lines.push(currentWords.join(' '));
            currentWords = [wordNode.textContent || ''];
            currentTop = wordTop;
        });

        if (currentWords.length) {
            lines.push(currentWords.join(' '));
        }

        return lines;
    };

    const renderWrappedLines = (titleElement, lines) => {
        const fragment = document.createDocumentFragment();

        lines.forEach((lineText) => {
            const lineNode = document.createElement('span');
            lineNode.className = LINE_CLASS;

            const textNode = document.createElement('span');
            textNode.className = LINE_TEXT_CLASS;
            /* El espacio final separa el texto del arranque de la línea */
            textNode.textContent = lineText + ' ';

            const ruleNode = document.createElement('span');
            ruleNode.className = LINE_RULE_CLASS;
            ruleNode.setAttribute('aria-hidden', 'true');

            lineNode.append(textNode, ruleNode);
            fragment.appendChild(lineNode);
        });

        titleElement.replaceChildren(fragment);
    };

    const splitTitleIntoLines = (titleElement) => {
        const segments = getSourceSegments(titleElement);

        if (!segments.length) {
            return;
        }

        const measureNode = createMeasureNode(segments);
        titleElement.replaceChildren(measureNode);

        const lines = getWrappedLines(measureNode);

        if (!lines.length) {
            titleElement.textContent = segments.join(' ');
            return;
        }

        renderWrappedLines(titleElement, lines);
    };

    /* Una sola medición por frame: el ResizeObserver dispara en ráfaga */
    const scheduleSplit = (titleElement) => {
        if (titleElement.tituloRenglonesFrame) {
            cancelAnimationFrame(titleElement.tituloRenglonesFrame);
        }

        titleElement.tituloRenglonesFrame = requestAnimationFrame(() => {
            splitTitleIntoLines(titleElement);
            titleElement.tituloRenglonesFrame = null;
        });
    };

    /* Se observa al padre: el propio título cambia de alto al remedirse y
       observarlo a él realimentaría el observer */
    const observeWidthChanges = (titleElement) => {
        const observedElement = titleElement.parentElement || titleElement;

        if ('ResizeObserver' in window) {
            let lastWidth = Math.round(observedElement.getBoundingClientRect().width);
            const resizeObserver = new ResizeObserver((entries) => {
                const nextWidth = Math.round(entries[0].contentRect.width);

                if (!nextWidth || nextWidth === lastWidth) {
                    return;
                }

                lastWidth = nextWidth;
                scheduleSplit(titleElement);
            });

            resizeObserver.observe(observedElement);
            return;
        }

        const onResize = () => scheduleSplit(titleElement);
        window.addEventListener('resize', onResize, { passive: true });
    };

    const initTitle = (titleElement) => {
        scheduleSplit(titleElement);
        observeWidthChanges(titleElement);

        /* Con la fuente de fallback el wrap es otro: hay que remedir cuando
           carga la tipografía real */
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready
                .then(() => {
                    scheduleSplit(titleElement);
                })
                .catch(() => {});
        }
    };

    const init = () => {
        const titleElements = document.querySelectorAll(TITLE_SELECTOR);

        if (!titleElements.length) {
            return;
        }

        titleElements.forEach(initTitle);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }

    init();
})();
