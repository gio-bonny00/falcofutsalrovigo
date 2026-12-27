/**
 * Pure parsing, validation, and merge helpers for Tuttocampo standings and fixtures.
 */

const MIN_STANDINGS_ROWS = 8;

/**
 * Parses a non-negative integer from text or throws a descriptive error.
 */
function toNonNegInt(value, field, team) {
  const n = Number.parseInt(String(value).trim(), 10);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Invalid ${field} value "${value}" for team "${team}"`);
  }
  return n;
}

function normalizeTeam(name) {
  return String(name ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Normalizes and validates extracted standings table rows.
 */
export function parseStandingsRows(rawRows, falcoName) {
  if (!Array.isArray(rawRows) || rawRows.length < MIN_STANDINGS_ROWS) {
    throw new Error(`Standings validation failed: expected at least ${MIN_STANDINGS_ROWS} rows, got ${rawRows?.length ?? 0}`);
  }

  const normalizedFalco = normalizeTeam(falcoName);
  const rows = rawRows.map((raw, index) => {
    const team = String(raw.team ?? "").trim();
    if (!team) {
      throw new Error(`Standings validation failed: empty team name at row ${index + 1}`);
    }
    const row = {
      pos: raw.pos ? toNonNegInt(raw.pos, "pos", team) : index + 1,
      team,
      pts: toNonNegInt(raw.pts, "pts", team),
      g: toNonNegInt(raw.g, "g", team),
      v: toNonNegInt(raw.v, "v", team),
      n: toNonNegInt(raw.n, "n", team),
      p: toNonNegInt(raw.p, "p", team),
      gf: toNonNegInt(raw.gf, "gf", team),
      gs: toNonNegInt(raw.gs, "gs", team),
      isFalco: normalizeTeam(team) === normalizedFalco,
    };
    if (raw.promotion) {
      row.promotion = true;
    }
    return row;
  });

  if (!rows.some((r) => r.isFalco)) {
    throw new Error(`Standings validation failed: Falco team "${falcoName}" not found`);
  }

  return rows;
}

function matchKey(home, away) {
  return `${normalizeTeam(home)}__${normalizeTeam(away)}`;
}

/**
 * Merges freshly scraped standings and Falco matches into the existing season-2627.json structure.
 * Only bumps `standings.updated` and returns `changed: true` when actual data changed.
 */
export function mergeSeasonData(currentData, { standingsRows, parsedMatches = [], todayIso }) {
  const nextMatches = currentData.competition.matches.map((m) => ({ ...m }));
  const incomingByTeams = new Map(
    parsedMatches.map((pm) => [matchKey(pm.home, pm.away), pm])
  );

  let matchesChanged = false;

  for (let i = 0; i < nextMatches.length; i += 1) {
    const existing = nextMatches[i];
    const incoming = incomingByTeams.get(matchKey(existing.home, existing.away));
    if (!incoming) continue;

    if (incoming.status === "played" && incoming.score) {
      const sameScore =
        existing.status === "played" &&
        existing.score &&
        existing.score.home === incoming.score.home &&
        existing.score.away === incoming.score.away;

      if (!sameScore) {
        nextMatches[i] = {
          ...existing,
          status: "played",
          score: { home: incoming.score.home, away: incoming.score.away },
        };
        if (incoming.date && existing.status === "postponed") {
          nextMatches[i].date = incoming.date;
        }
        matchesChanged = true;
      }
    } else if (incoming.date && existing.status === "scheduled" && incoming.date !== existing.date) {
      nextMatches[i] = { ...existing, date: incoming.date };
      matchesChanged = true;
    }

    if (incoming.kickoff && !nextMatches[i].kickoff) {
      nextMatches[i] = { ...nextMatches[i], kickoff: incoming.kickoff };
      matchesChanged = true;
    }
  }

  const standingsChanged =
    JSON.stringify(currentData.standings.rows) !== JSON.stringify(standingsRows);

  const changed = standingsChanged || matchesChanged;
  const nextData = {
    competition: {
      ...currentData.competition,
      matches: nextMatches,
    },
    standings: {
      ...currentData.standings,
      updated: changed ? todayIso : currentData.standings.updated,
      rows: standingsChanged ? standingsRows : currentData.standings.rows,
    },
  };

  return { nextData, changed };
}
