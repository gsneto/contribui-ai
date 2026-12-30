// Conta issues abertas (sem PRs) com as labels "good first issue" e
// "help wanted" em cada projeto listado, usando a API pública do GitHub.
// Sem dependências. Se GITHUB_TOKEN existir no ambiente, usa para ter
// limite maior; sem token também funciona (limite público menor).
//
// Uso: node scripts/update-issue-counts.mjs

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { projects } from "../src/projects.js";

const LABELS = [
  ["good first issue", "goodFirstIssue"],
  ["help wanted", "helpWanted"],
];

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "contribui-ai-issue-counts",
  "X-GitHub-Api-Version": "2022-11-28",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchIssueNumbers(repo, label) {
  const numbers = new Set();
  let url =
    `https://api.github.com/repos/${repo}/issues` +
    `?state=open&per_page=100&labels=${encodeURIComponent(label)}`;

  while (url) {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`GitHub respondeu ${response.status} para ${repo} (${label})`);
    }
    const items = await response.json();
    for (const item of items) {
      // A API de issues também devolve PRs; PR não é issue para pegar.
      if (!item.pull_request) numbers.add(item.number);
    }
    const link = response.headers.get("link") ?? "";
    const next = link.match(/<([^>]+)>;\s*rel="next"/);
    url = next ? next[1] : null;
  }
  return numbers;
}

async function countProject(project) {
  const perLabel = {};
  const all = new Set();
  for (const [label, key] of LABELS) {
    const numbers = await fetchIssueNumbers(project.repo, label);
    perLabel[key] = numbers.size;
    numbers.forEach((number) => all.add(number));
  }
  return { ...perLabel, total: all.size };
}

const counts = {};
for (const project of projects) {
  try {
    counts[project.id] = await countProject(project);
    console.log(
      `${project.id}: ${counts[project.id].goodFirstIssue} good first issue, ` +
        `${counts[project.id].helpWanted} help wanted, total ${counts[project.id].total}`,
    );
  } catch (error) {
    // Erro em um projeto não derruba os outros: registra e segue.
    counts[project.id] = {
      goodFirstIssue: null,
      helpWanted: null,
      total: null,
      error: String(error?.message ?? error),
    };
    console.warn(`${project.id}: erro ao contar (${counts[project.id].error})`);
  }
}

const output = {
  generatedAt: new Date().toISOString(),
  counts,
};

const here = dirname(fileURLToPath(import.meta.url));
const target = join(here, "..", "src", "issue-counts.json");
await writeFile(target, `${JSON.stringify(output, null, 2)}\n`, "utf8");
console.log(`Gravado em ${target}`);
