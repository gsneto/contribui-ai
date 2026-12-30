// Lógica pura de busca, filtro e ordenação.
// Sem DOM aqui: assim dá para testar com o test runner do Node.

export const LEVEL_ORDER = {
  iniciante: 0,
  "intermediário": 1,
  "avançado": 2,
};

export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function projectSearchText(project) {
  return normalizeText(
    [
      project.name,
      project.repo,
      project.description,
      project.level,
      ...(project.languages ?? []),
      ...(project.areas ?? []),
      ...(project.contributionTypes ?? []),
      project.note ?? "",
    ].join(" "),
  );
}

function matchesExactList(values, selected) {
  if (!selected || selected === "todos") return true;
  const wanted = normalizeText(selected);
  return (values ?? []).some((value) => normalizeText(value) === wanted);
}

export function filterProjects(projects, filters = {}) {
  const query = normalizeText(filters.query ?? "");
  const terms = query.split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (terms.length > 0) {
      const haystack = projectSearchText(project);
      if (!terms.every((term) => haystack.includes(term))) return false;
    }

    if (!matchesExactList(project.languages, filters.language)) return false;
    if (!matchesExactList(project.areas, filters.area)) return false;

    if (filters.level && filters.level !== "todos") {
      if (normalizeText(project.level) !== normalizeText(filters.level)) {
        return false;
      }
    }

    return true;
  });
}

export function formatIssueCountBadge(count) {
  if (!count || count.total === null || count.total === undefined) return null;
  if (count.total === 0) return "Nenhuma issue aberta agora";
  const parts = [];
  if (count.goodFirstIssue > 0) {
    parts.push(
      count.goodFirstIssue === 1
        ? "1 good first issue aberta"
        : `${count.goodFirstIssue} good first issues abertas`,
    );
  }
  if (count.helpWanted > 0) {
    parts.push(
      count.helpWanted === 1
        ? "1 help wanted aberta"
        : `${count.helpWanted} help wanted abertas`,
    );
  }
  return parts.length > 0
    ? parts.join(" · ")
    : `${count.total} ${count.total === 1 ? "issue aberta" : "issues abertas"}`;
}

function countGroup(count) {
  if (!count || count.total === null || count.total === undefined) return 1;
  return count.total > 0 ? 0 : 2;
}

export function sortProjects(projects, sortBy = "recomendado", counts = {}) {
  const copy = [...projects];

  if (sortBy === "nome") {
    return copy.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  if (sortBy === "nivel") {
    return copy.sort((a, b) => {
      const byLevel =
        (LEVEL_ORDER[normalizeText(a.level)] ?? 99) -
        (LEVEL_ORDER[normalizeText(b.level)] ?? 99);
      return byLevel || a.name.localeCompare(b.name, "pt-BR");
    });
  }

  // "recomendado": quem tem issue aberta agora vem antes; projeto com
  // contagem zero vai para o fim para ninguém cair em busca vazia.
  // Sem contagem conhecida fica no meio. Depois: nível, mais issues, nome.
  return copy.sort((a, b) => {
    const byGroup = countGroup(counts[a.id]) - countGroup(counts[b.id]);
    if (byGroup) return byGroup;
    const byLevel =
      (LEVEL_ORDER[normalizeText(a.level)] ?? 99) -
      (LEVEL_ORDER[normalizeText(b.level)] ?? 99);
    if (byLevel) return byLevel;
    const byTotal = (counts[b.id]?.total ?? 0) - (counts[a.id]?.total ?? 0);
    return byTotal || a.name.localeCompare(b.name, "pt-BR");
  });
}

export function uniqueValues(projects, key) {
  const values = new Set();
  for (const project of projects) {
    const raw = project[key];
    if (Array.isArray(raw)) {
      raw.forEach((value) => values.add(value));
    } else if (raw) {
      values.add(raw);
    }
  }
  return [...values].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function githubIssueSearchUrl(repo, label) {
  const query = `is:issue is:open label:"${label}"`;
  return `https://github.com/${repo}/issues?q=${encodeURIComponent(query)}`;
}

export function githubRepoUrl(repo) {
  return `https://github.com/${repo}`;
}
