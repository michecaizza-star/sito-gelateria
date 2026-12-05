import { Fragment, type ReactNode } from "react";

/**
 * Parser minimale per **grassetto** e *corsivo* dentro un paragrafo di testo,
 * usato per i racconti dei prodotti (story/process) senza dover passare a
 * dangerouslySetInnerHTML.
 */
export function renderInlineMarkdown(text: string): ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);

  return tokens.map((token, i) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-notte">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return <em key={i}>{token.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{token}</Fragment>;
  });
}

/**
 * Sostituisce token tipo {{NOME}} dentro una stringa tradotta con un nodo
 * React (tipicamente un link) — usato nelle pagine legali, dove ogni lingua
 * colloca il link in un punto diverso della frase.
 */
export function renderWithPlaceholders(
  text: string,
  replacements: Record<string, ReactNode>
): ReactNode {
  const keys = Object.keys(replacements);
  if (keys.length === 0) return text;
  const pattern = new RegExp(`(${keys.map((k) => `\\{\\{${k}\\}\\}`).join("|")})`, "g");
  const tokens = text.split(pattern).filter((t) => t !== "" && t !== undefined);

  return tokens.map((token, i) => {
    const match = /^\{\{(\w+)\}\}$/.exec(token);
    if (match && replacements[match[1]] !== undefined) {
      return <Fragment key={i}>{replacements[match[1]]}</Fragment>;
    }
    return <Fragment key={i}>{token}</Fragment>;
  });
}
