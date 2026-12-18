import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");

describe("Anteprima social (WhatsApp / Open Graph) e stemmi", () => {
  it("index.html usa l'immagine OG aggiornata (non social-og.webp) presente in public/ sotto i 300 KB", () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const ogMatch = html.match(/<meta\s+property="og:image"\s+content="https:\/\/falcofutsalrovigo\.vercel\.app\/([^"]+)"/i);
    const twitterMatch = html.match(/<meta\s+name="twitter:image"\s+content="https:\/\/falcofutsalrovigo\.vercel\.app\/([^"]+)"/i);

    expect(ogMatch?.[1]).toBeTruthy();
    expect(twitterMatch?.[1]).toBe(ogMatch?.[1]);
    expect(ogMatch?.[1]).not.toBe("social-og.webp");
    expect(html).toMatch(/<meta\s+property="og:image:width"\s+content="1200"/i);
    expect(html).toMatch(/<meta\s+property="og:image:height"\s+content="630"/i);

    const imagePath = path.join(ROOT, "public", ogMatch![1]);
    expect(fs.existsSync(imagePath)).toBe(true);
    const bytes = fs.readFileSync(imagePath);
    expect(bytes.length).toBeLessThan(300 * 1024);
    expect(bytes.readUInt32BE(16)).toBe(1200);
    expect(bytes.readUInt32BE(20)).toBe(630);
  });

  it("gli asset obsoleti del falco sono stati rimossi e lo stemma Atletico Roverdicré è presente", () => {
    expect(fs.existsSync(path.join(ROOT, "src/assets/falco-crest.png"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "src/assets/falco-logo.png"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "public/social-og.webp"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "src/assets/atletico-roverdicre-logo.png"))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, "public/atletico-roverdicre-logo.png"))).toBe(true);
  });
});
