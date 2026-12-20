import {BEAUFORT_KNOTS, BeaufortTranslations} from "../i18n/BeaufortTranslations";
import {ColorUtil} from "../util/ColorUtil";

/**
 * Popup with the full description of a Beaufort number: speed, sea state and effects on land.
 * Opened when a Beaufort segment of the wind bar is clicked, closed by clicking it or pressing Escape.
 */
export class BeaufortPopup {

    private static readonly className = 'windrose-beaufort-popup';

    static show(anchor: Node, beaufort: number, color: string, language: string, speedText: string): void {
        const texts = BeaufortTranslations.get(language);
        const root = anchor.getRootNode();
        const container: Node = root === document ? document.body : root;

        (container as ParentNode).querySelector?.('.' + BeaufortPopup.className)?.remove();

        const overlay = document.createElement('div');
        overlay.className = BeaufortPopup.className;
        overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;display:flex;'
            + 'align-items:center;justify-content:center;background:rgba(0,0,0,.5);font-family:Arial,sans-serif';

        const box = document.createElement('div');
        box.style.cssText = 'max-width:420px;width:85%;border-radius:12px;overflow:hidden;'
            + 'box-shadow:0 8px 32px rgba(0,0,0,.4);background:var(--card-background-color,#fff);'
            + 'color:var(--primary-text-color,#212121)';

        const header = document.createElement('div');
        header.style.cssText = 'padding:12px 16px;font-size:18px;font-weight:bold;background:' + color
            + ';color:' + ColorUtil.getTextColorBasedOnBackground(color);
        header.textContent = 'Beaufort ' + beaufort + ' · ' + texts.names[beaufort];

        const body = document.createElement('div');
        body.style.cssText = 'padding:12px 16px;font-size:14px;line-height:1.4';
        const addLine = (title: string, text: string) => {
            const line = document.createElement('div');
            line.style.marginBottom = '8px';
            const bold = document.createElement('b');
            bold.textContent = title + ': ';
            line.appendChild(bold);
            line.appendChild(document.createTextNode(text));
            body.appendChild(line);
        };
        const knots = BEAUFORT_KNOTS[beaufort] + ' ' + texts.ui.knots;
        addLine(texts.ui.speed, speedText ? speedText + ' · ' + knots : knots);
        addLine(texts.ui.sea, texts.sea[beaufort]);
        addLine(texts.ui.land, texts.land[beaufort]);

        const hint = document.createElement('div');
        hint.style.cssText = 'padding:0 16px 12px;font-size:12px;opacity:.6;text-align:right';
        hint.textContent = texts.ui.hint;

        box.append(header, body, hint);
        overlay.appendChild(box);

        const close = () => {
            overlay.remove();
            document.removeEventListener('keydown', onKey);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
            }
        };
        overlay.addEventListener('click', close);
        document.addEventListener('keydown', onKey);
        container.appendChild(overlay);
    }
}
