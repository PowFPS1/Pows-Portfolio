import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ChevronDown } from "lucide-react";

export function getExamples() {
  const folder = join(process.cwd(), "examples");
  return readdirSync(folder, { withFileTypes: true })
    .filter(file => file.isFile() && /\.public\.lua[u]?$/.test(file.name))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(file => ({
      title: file.name.replace(/\.public\.luau?$/, "").replaceAll("-", " "),
      source: readFileSync(join(folder, file.name), "utf8").trim(),
    }))
    .filter(example => example.source);
}

export default async function CodeExamples({ examples }: { examples: ReturnType<typeof getExamples> }) {
  if (!examples.length) return null;

  const { createHighlighterCore } = await import("shiki/core");
  const { createJavaScriptRegexEngine } = await import("shiki/engine/javascript");
  const highlighter = await createHighlighterCore({
    themes: [import("@shikijs/themes/github-dark-default")],
    langs: [import("@shikijs/langs/luau")],
    engine: createJavaScriptRegexEngine(),
  });

  try {
    return (
      <section className="split" id="code">
        <h2>Code examples</h2>
        <div className="examples">
          {examples.map(({ title, source }, index) => (
            <details key={title} open={index === 0}>
              <summary>{title} <ChevronDown size={18} /></summary>
              <div className="source" dangerouslySetInnerHTML={{
                __html: highlighter.codeToHtml(source, { lang: "luau", theme: "github-dark-default" }),
              }} />
            </details>
          ))}
        </div>
      </section>
    );
  } finally {
    highlighter.dispose();
  }
}
