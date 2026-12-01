export interface BlogInlineSegment {
  text: string;
  bold: boolean;
}

export interface BlogFormattedBlock {
  kind: 'subheading' | 'body';
  lines: BlogInlineSegment[][];
}

const SUBHEADING_HASH_RE = /^\s*#{1,6}\s+(.+?)\s*$/;
const SUBHEADING_EMOJI_RE = /^\s*(?:🌙|📌|😓|💡|🎁)\s+.+$/;

function stripLeftoverMarkdown(text: string): string {
  return text.replace(/#{2,6}\s?/g, '').replace(/\*\*/g, '');
}

function parseInlineSegments(
  rawLine: string,
  forceBold = false
): BlogInlineSegment[] {
  const cleanedLine = rawLine.replace(/#{2,6}\s?/g, '');
  if (forceBold) {
    return [{ text: cleanedLine.replace(/\*\*/g, ''), bold: true }];
  }

  const segments: BlogInlineSegment[] = [];
  const boldRe = /\*\*(.+?)\*\*/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = boldRe.exec(cleanedLine)) !== null) {
    if (match.index > lastIdx) {
      const plainPart = stripLeftoverMarkdown(
        cleanedLine.slice(lastIdx, match.index)
      );
      if (plainPart) {
        segments.push({ text: plainPart, bold: false });
      }
    }
    const boldPart = stripLeftoverMarkdown(match[1]);
    if (boldPart) {
      segments.push({ text: boldPart, bold: true });
    }
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < cleanedLine.length) {
    const rest = stripLeftoverMarkdown(cleanedLine.slice(lastIdx));
    if (rest) {
      segments.push({ text: rest, bold: false });
    }
  }

  if (segments.length === 0) {
    return [{ text: '', bold: false }];
  }
  return segments;
}

export function parseBlogBlocks(rawText: string): BlogFormattedBlock[] {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const blocks: BlogFormattedBlock[] = [];
  let currentBodyLines: BlogInlineSegment[][] = [];

  const flushBody = () => {
    if (currentBodyLines.length > 0) {
      blocks.push({ kind: 'body', lines: currentBodyLines });
      currentBodyLines = [];
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBody();
      continue;
    }

    const hashMatch = SUBHEADING_HASH_RE.exec(rawLine);
    if (hashMatch) {
      flushBody();
      blocks.push({
        kind: 'subheading',
        lines: [parseInlineSegments(hashMatch[1], true)],
      });
      continue;
    }

    if (SUBHEADING_EMOJI_RE.test(rawLine)) {
      flushBody();
      blocks.push({
        kind: 'subheading',
        lines: [parseInlineSegments(trimmed, true)],
      });
      continue;
    }

    currentBodyLines.push(parseInlineSegments(rawLine, false));
  }

  flushBody();
  return blocks;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderSegmentsHtml(
  segments: BlogInlineSegment[],
  fontSizePx = 16
): string {
  return segments
    .map((seg) => {
      const safe = escapeHtml(seg.text);
      if (seg.bold) {
        return `<strong style="font-weight: bold;"><span style="font-size: ${fontSizePx}px;">${safe}</span></strong>`;
      }
      return `<span style="font-size: ${fontSizePx}px;">${safe}</span>`;
    })
    .join('');
}

function renderSegmentsPlain(segments: BlogInlineSegment[]): string {
  return segments.map((seg) => seg.text).join('');
}

export function buildBlogClipboardPayload(rawText: string): {
  html: string;
  fragmentHtml: string;
  plainText: string;
  blocks: BlogFormattedBlock[];
} {
  const blocks = parseBlogBlocks(rawText);
  const htmlParts: string[] = [];
  const plainParts: string[] = [];

  const blankHtmlLine = '<p><br /></p>';

  blocks.forEach((block, idx) => {
    const isLast = idx === blocks.length - 1;

    if (block.kind === 'subheading') {
      const subText = block.lines
        .map((line) => escapeHtml(renderSegmentsPlain(line)))
        .join('<br />');
      htmlParts.push(
        `<p><strong style="font-weight: bold;"><span style="font-size: 19px;">${subText}</span></strong></p>`
      );
      plainParts.push(
        block.lines.map((line) => renderSegmentsPlain(line)).join('\n')
      );

      if (!isLast) {
        // Subheading -> Body: 1 line gap
        htmlParts.push(blankHtmlLine);
        plainParts.push('');
      }
    } else {
      const bodyHtml = block.lines
        .map((line) => renderSegmentsHtml(line, 16))
        .join('<br />');
      htmlParts.push(`<p>${bodyHtml}</p>`);
      plainParts.push(
        block.lines.map((line) => renderSegmentsPlain(line)).join('\n')
      );

      if (!isLast) {
        // Paragraph -> Paragraph: 2 line gap
        htmlParts.push(blankHtmlLine, blankHtmlLine);
        plainParts.push('', '');
      }
    }
  });

  const fragmentHtml = htmlParts.join('');
  const html = `<html><body><!--StartFragment-->${fragmentHtml}<!--EndFragment--></body></html>`;
  const plainText = plainParts.join('\n');

  return { html, fragmentHtml, plainText, blocks };
}

export async function copyFormattedBlogToClipboard(rawText: string): Promise<void> {
  const { html, fragmentHtml, plainText } = buildBlogClipboardPayload(rawText);

  if (
    typeof ClipboardItem !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.write
  ) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([plainText], { type: 'text/plain' }),
        }),
      ]);
      return;
    } catch {
      // Fallback to execCommand rich copy below
    }
  }

  try {
    const container = document.createElement('div');
    container.setAttribute('contenteditable', 'true');
    container.innerHTML = fragmentHtml;
    container.style.position = 'fixed';
    container.style.left = '-99999px';
    container.style.top = '0';
    container.style.opacity = '0';
    document.body.appendChild(container);

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(container);
    selection?.removeAllRanges();
    selection?.addRange(range);
    const copied = document.execCommand('copy');
    selection?.removeAllRanges();
    document.body.removeChild(container);
    if (copied) return;
  } catch {
    // Fallback to plain text copy
  }

  await navigator.clipboard.writeText(plainText);
}
