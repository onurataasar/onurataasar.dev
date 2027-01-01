import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";

const marked = new Marked(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight: (code, lang) =>
      lang && hljs.getLanguage(lang)
        ? hljs.highlight(code, { language: lang }).value
        : code,
  })
);

/** Renders post markdown. The leading H1 is dropped: the page header already shows the title. */
export function renderMarkdown(source: string): string {
  return marked.parse(source.replace(/^\s*# .*\n/, ""), { async: false });
}
