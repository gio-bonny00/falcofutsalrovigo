import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { parseStandingsRows, mergeSeasonData } from "./tuttocampo-parser.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, "../src/data/season-2627.json");
const BASE_URL = "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeUnicoCalcioa5Rovigo";

function todayInRomeIso() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome" }).format(new Date());
}

/**
 * Extracts standings rows from `table.table_ranking` on the rendered Tuttocampo girone page.
 */
async function scrapeStandings(page) {
  return page.evaluate(() => {
    const table = document.querySelector("table.table_ranking");
    if (!table) return [];

    const headers = Array.from(table.querySelectorAll("thead th")).map((th) =>
      th.innerText.trim().toUpperCase()
    );
    const idx = (name, fallback) => {
      const i = headers.indexOf(name);
      return i !== -1 ? i : fallback;
    };

    // Note: tbody rows have 2 leading icon/logo cells (`last_match`, `team_logo`) before `td.team`,
    // while thead has 1 empty th before `PT`. So we locate `td.team` and `td.points` directly.
    const rows = Array.from(table.querySelectorAll("tbody tr"));
    return rows
      .map((tr, rowIndex) => {
        const cells = Array.from(tr.querySelectorAll("td"));
        const teamIdx = cells.findIndex((td) => td.classList.contains("team"));
        const ptsIdx = cells.findIndex((td) => td.classList.contains("points"));
        if (teamIdx === -1 || ptsIdx === -1 || cells.length < ptsIdx + 6) return null;

        const text = (i) => (cells[i]?.innerText ?? "").replace(/\s+/g, " ").trim();
        const teamLink = cells[teamIdx].querySelector("a");
        const team = (teamLink ? teamLink.innerText : text(teamIdx)).replace(/\s+/g, " ").trim();
        if (!team) return null;

        // Column order after points: G, V, N, P, F (GF), S (GS), DR
        const promotion = tr.classList.contains("promotion");

        return {
          pos: String(rowIndex + 1),
          team,
          pts: text(ptsIdx),
          g: text(ptsIdx + 1),
          v: text(ptsIdx + 2),
          n: text(ptsIdx + 3),
          p: text(ptsIdx + 4),
          gf: text(ptsIdx + 5),
          gs: text(ptsIdx + 6),
          promotion,
        };
      })
      .filter(Boolean);
  });
}

/**
 * Extracts Falco matches from `table.table-results` on the rendered Tuttocampo girone page.
 */
async function scrapeMatches(page, falcoName) {
  return page.evaluate((falco) => {
    const normalize = (s) =>
      String(s ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

    const normalizedFalco = normalize(falco);
    const results = [];

    function extractTeamAndScore(td) {
      if (!td) return { team: "", score: null };
      const teamEl =
        td.querySelector(".team-name") ||
        Array.from(td.querySelectorAll("a")).find((a) => !/^\d+$/.test(a.innerText.trim()));
      const team = (teamEl ? teamEl.innerText : "").replace(/\s+/g, " ").trim();
      const goalEl =
        td.querySelector(".goal, .score") ||
        Array.from(td.querySelectorAll("span, div")).find((el) => /^\d+$/.test(el.innerText.trim()));
      let scoreText = goalEl ? goalEl.innerText.trim() : "";
      if (!scoreText && team) {
        scoreText = td.innerText.replace(team, "").replace(/\s+/g, " ").trim();
      }
      const m = scoreText.match(/^\d+$/);
      return { team, score: m ? Number(m[0]) : null };
    }

    const rows = Array.from(document.querySelectorAll("table.table-results tbody tr.match"));
    for (const tr of rows) {
      const homeTd = tr.querySelector("td.team.home");
      const awayTd = tr.querySelector("td.team.away");
      const timeTd = tr.querySelector("td.match-time");

      const homeInfo = extractTeamAndScore(homeTd);
      const awayInfo = extractTeamAndScore(awayTd);
      if (!homeInfo.team || !awayInfo.team) continue;

      const involvesFalco =
        normalize(homeInfo.team) === normalizedFalco ||
        normalize(awayInfo.team) === normalizedFalco;
      if (!involvesFalco) continue;

      const hasScore = homeInfo.score !== null && awayInfo.score !== null;
      const kickoffText = timeTd?.innerText?.trim() ?? "";
      const kickoff = /^\d{2}:\d{2}$/.test(kickoffText) ? kickoffText : undefined;

      results.push({
        home: homeInfo.team,
        away: awayInfo.team,
        status: hasScore ? "played" : "scheduled",
        score: hasScore ? { home: homeInfo.score, away: awayInfo.score } : undefined,
        kickoff,
      });
    }

    return results;
  }, falcoName);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const currentData = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const falcoName = currentData.competition.falcoName;

  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      locale: "it-IT",
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();

    await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector("table.table_ranking tbody tr", { timeout: 30000 });

    const rawStandings = await scrapeStandings(page);
    const standingsRows = parseStandingsRows(rawStandings, falcoName);
    const parsedMatches = await scrapeMatches(page, falcoName);

    const { nextData, changed } = mergeSeasonData(currentData, {
      standingsRows,
      parsedMatches,
      todayIso: todayInRomeIso(),
    });

    console.log(
      `Extracted ${standingsRows.length} standings rows and ${parsedMatches.length} Falco matches. Changed: ${changed}`
    );
    if (parsedMatches.length > 0) {
      console.log("Falco matches found:", JSON.stringify(parsedMatches));
    }

    if (changed && !dryRun) {
      fs.writeFileSync(DATA_PATH, `${JSON.stringify(nextData, null, 2)}\n`, "utf8");
      console.log(`Updated ${DATA_PATH}`);
    } else if (dryRun) {
      console.log("Dry-run mode: no files modified.");
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
