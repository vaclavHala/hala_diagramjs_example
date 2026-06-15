//@ts-check

const fs = require("node:fs")
const path = require("node:path")

const esbuild = require('esbuild');

const srcPath = path.join(__dirname, "src")
const outPath = path.join(__dirname, "dist")

async function main() {
    fs.rmSync(path.join(outPath, "example.js"), { force: true })
    fs.rmSync(path.join(outPath, "example.html"), { force: true })

    await esbuild.build({
        tsconfig: path.join(srcPath, 'tsconfig.json'),
        entryPoints: [path.join(srcPath, 'example.ts')],
        outfile: path.join(outPath, 'example.js'),
        bundle: true,
        platform: 'browser',
        sourcemap: true,
        format: 'iife',
    });

    fs.cpSync(
        path.resolve(srcPath, 'example.html'),
        path.resolve(outPath, 'example.html'),
    )
}

main()