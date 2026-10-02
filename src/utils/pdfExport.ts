import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Converts OKLCH color parameters into standard sRGB color strings.
 */
function oklchToRgbFallback(l: number, c: number, h: number, a = 1): string {
  const hRad = (h * Math.PI) / 180;
  const a_ = c * Math.cos(hRad);
  const b_ = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a_ + 0.2158037573 * b_;
  const m_ = l - 0.1055613458 * a_ - 0.0638541728 * b_;
  const s_ = l - 0.0894841775 * a_ - 1.2914855480 * b_;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const b = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;

  const toSRGB = (x: number) => {
    const clamped = Math.max(0, Math.min(1, x));
    return clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  };

  const r255 = Math.round(toSRGB(r) * 255);
  const g255 = Math.round(toSRGB(g) * 255);
  const b255 = Math.round(toSRGB(b) * 255);

  if (a < 1) {
    return `rgba(${r255}, ${g255}, ${b255}, ${a})`;
  }
  return `rgb(${r255}, ${g255}, ${b255})`;
}

/**
 * Replaces any oklch(...) color syntax in a string with a standard rgb/rgba or hex string.
 */
export function sanitizeOklchColors(str: string): string {
  if (!str || typeof str !== 'string' || !str.includes('oklch')) return str;

  return str.replace(/oklch\(([^)]+)\)/gi, (match) => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#000000';
        ctx.fillStyle = match;
        if (ctx.fillStyle && ctx.fillStyle !== '#000000') {
          return ctx.fillStyle;
        }
      }
    } catch {
      // Fallback to calculation
    }

    try {
      const inner = match.replace(/oklch\(|\)/gi, '').trim();
      const [lchPart, alphaPart] = inner.split('/');
      const parts = lchPart.trim().split(/\s+/);
      if (parts.length >= 3) {
        let l = parseFloat(parts[0]);
        if (parts[0].includes('%')) l = l / 100;
        const c = parseFloat(parts[1]);
        const h = parseFloat(parts[2]);
        let a = 1;
        if (alphaPart) {
          a = parseFloat(alphaPart.trim());
          if (alphaPart.includes('%')) a = a / 100;
        }
        return oklchToRgbFallback(l, c, h, a);
      }
    } catch {
      // Return safe neutral fallback
    }

    return 'rgb(75, 85, 99)';
  });
}

/**
 * Prepares and exports an HTML element as an A4 PDF, safely converting any modern OKLCH colors.
 */
export async function exportElementToPDF(
  element: HTMLElement,
  filename: string
): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#F6F8F5',
    logging: false,
    windowWidth: 1280,
    onclone: (clonedDoc) => {
      // 1. Sanitize all stylesheet text inside clonedDoc
      const styleTags = clonedDoc.querySelectorAll('style');
      styleTags.forEach((styleTag) => {
        if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
          styleTag.textContent = sanitizeOklchColors(styleTag.textContent);
        }
      });

      // 2. Ensure root and body have safe background and text colors
      clonedDoc.documentElement.style.backgroundColor = '#F6F8F5';
      clonedDoc.documentElement.style.color = '#1e293b';
      clonedDoc.body.style.backgroundColor = '#F6F8F5';
      clonedDoc.body.style.color = '#1e293b';

      // 3. Properties that can have color or shadow values in computed styles
      const colorProperties = [
        'color',
        'background-color',
        'border-color',
        'border-top-color',
        'border-bottom-color',
        'border-left-color',
        'border-right-color',
        'outline-color',
        'box-shadow',
        'text-decoration-color',
        'fill',
        'stroke',
      ];

      const clonedElements = clonedDoc.querySelectorAll('*');
      clonedElements.forEach((node) => {
        const el = node as HTMLElement;
        if (!el || !el.style) return;

        const defaultView = clonedDoc.defaultView || window;
        const computed = defaultView.getComputedStyle(el);

        colorProperties.forEach((prop) => {
          const val = computed.getPropertyValue(prop);
          if (val && val.includes('oklch')) {
            const cleanVal = sanitizeOklchColors(val);
            el.style.setProperty(prop, cleanVal, 'important');
          }
        });
      });
    },
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth(); // 210mm
  const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm

  const margin = 10;
  const printWidth = pageWidth - margin * 2;
  const printHeight = (canvas.height * printWidth) / canvas.width;

  let position = margin;
  let heightLeft = printHeight;

  // First page
  pdf.addImage(imgData, 'JPEG', margin, position, printWidth, printHeight);
  heightLeft -= pageHeight - margin * 2;

  // Extra pages if needed
  while (heightLeft > 0) {
    position = margin - (printHeight - heightLeft);
    pdf.addPage();
    pdf.addImage(imgData, 'JPEG', margin, position, printWidth, printHeight);
    heightLeft -= pageHeight - margin * 2;
  }

  pdf.save(filename);
}
