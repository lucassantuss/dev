// Gera index.html, css/styles.css e js/main.js a partir de src/
// Uso: npm run build   |   npm run watch
import { readFile, writeFile } from "node:fs/promises";
import { watch } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

const targets = ["es2020", "chrome100", "safari15", "firefox100"];

async function build() {
    await esbuild.build({
        entryPoints: ["src/styles/main.css"], outfile: "css/styles.css",
        bundle: true, minify: true, external: ["*.woff2"], target: targets,
    });
    await esbuild.build({
        entryPoints: ["src/scripts/main.js"], outfile: "js/main.js",
        bundle: true, minify: true, format: "iife", target: targets, charset: "utf8",
    });

    let html = (await readFile("src/index.html", "utf8")).replace(/\r\n/g, "\n");
    const includes = [...html.matchAll(/<!-- include: (.+?) -->\n/g)];
    for (const [tag, file] of includes) {
        const part = (await readFile(`src/${file}`, "utf8")).replace(/\r\n/g, "\n");
        html = html.replace(tag, () => `${part}\n`);
    }
    // versão nos arquivos para o navegador não usar cache antigo após um deploy
    for (const file of ["css/styles.css", "js/main.js"]) {
        const hash = createHash("sha1").update(await readFile(file)).digest("hex").slice(0, 8);
        html = html.replace(`./${file}"`, `./${file}?v=${hash}"`);
    }
    await writeFile("index.html", html);
    console.log("Build concluído.");
}

await build();

if (process.argv.includes("--watch")) {
    let timer;
    watch("src", { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => build().catch((error) => console.error(error.message)), 120);
    });
    console.log("Observando src/ ...");
}
