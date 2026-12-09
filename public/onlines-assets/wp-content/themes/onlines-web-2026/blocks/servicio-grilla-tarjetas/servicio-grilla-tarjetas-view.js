(() => {
    'use strict';

    /*
     * Dibuja una línea punteada debajo de cada renglón renderizado del título de
     * cada tarjeta, igual que hacen card-servicio-view.js y
     * servicio-seccion-destacada-view.js.
     *
     * Los títulos vienen de RichText, así que pueden traer saltos de línea
     * explícitos (<br>), pero además se parten solos al angostar la ventana. Por
     * eso no alcanza con partir por <br> en PHP: hay que medir el wrap real en
     * el navegador. El nodo de medición conserva los <br> del atributo, de modo
     * que agrupar las palabras por offsetTop captura las dos cosas a la vez.
     */

    const TITLE_SELECTOR = '.js-sgt-titulo';
    const LINE_CLASS = 'servicio-grilla-tarjetas__linea';
    const LINE_TEXT_CLASS = 'servicio-grilla-tarjetas__linea-texto';
    const LINE_RULE_CLASS = 'servicio-grilla-tarjetas__linea-puntos';
    const MEASURE_CLASS = 'servicio-grilla-tarjetas__measure';
    const WORD_CLASS = 'servicio-grilla-tarjetas__palabra';
    const TOP_EPSILON = 1;

    const normalizeText = (text) => text.replace(/[^\S\n]+/g, ' ').trim();

    /* Segmentos separados por los <br> del título */
    const getSourceSegments = (titleElement) => {
        const source = titleElement.dataset.sgtTitulo || '';

        if (!source) {
            return [];
        }

        return source
            .split(/<br\s*\/?>/i)
            .map((segment) => normalizeText(segment))
            .filter((segment) => segment !== '');
    };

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

    const scheduleSplit = (titleElement) => {
        if (titleElement.sgtFrame) {
            cancelAnimationFrame(titleElement.sgtFrame);
        }

        titleElement.sgtFrame = requestAnimationFrame(() => {
            splitTitleIntoLines(titleElement);
            titleElement.sgtFrame = null;
        });
    };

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
