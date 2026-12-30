import test from "node:test";
import assert from "node:assert/strict";

import { projects } from "../src/projects.js";
import {
  filterProjects,
  formatIssueCountBadge,
  githubIssueSearchUrl,
  normalizeText,
  sortProjects,
  uniqueValues,
} from "../src/filter.js";

test("normalizeText remove acentos e baixa caixa", () => {
  assert.equal(normalizeText(" Documentação Ágil "), "documentacao agil");
});

test("busca textual encontra por descrição sem acento", () => {
  const result = filterProjects(projects, { query: "documentacao" });
  assert.ok(result.length > 0);
  assert.ok(result.some((project) => project.id === "he4rt-4noobs"));
});

test("busca com vários termos exige todos os termos", () => {
  const result = filterProjects(projects, { query: "python dados" });
  assert.ok(result.some((project) => project.id === "brutils-python"));
  assert.ok(!result.some((project) => project.id === "he4rt-4noobs"));
});

test("filtra por linguagem, nível e área", () => {
  const result = filterProjects(projects, {
    language: "Python",
    level: "iniciante",
    area: "dados",
  });

  assert.deepEqual(
    result.map((project) => project.id).sort(),
    ["brutils-python", "municipios-brasileiros"],
  );
});

test("filtro sem resultado retorna lista vazia", () => {
  const result = filterProjects(projects, { query: "termo-que-nao-existe" });
  assert.deepEqual(result, []);
});

test("ordenação por nível coloca iniciante antes de avançado", () => {
  const sorted = sortProjects(projects, "nivel");
  const firstAdvanced = sorted.findIndex((project) => project.level === "avançado");
  const lastBeginner = sorted
    .map((project) => project.level)
    .lastIndexOf("iniciante");

  assert.ok(lastBeginner < firstAdvanced);
});

test("uniqueValues coleta linguagens sem duplicar", () => {
  const languages = uniqueValues(projects, "languages");
  assert.ok(languages.includes("Python"));
  assert.equal(languages.filter((language) => language === "Python").length, 1);
});

test("URL de busca de issues do GitHub é codificada", () => {
  const url = githubIssueSearchUrl("scanapi/scanapi", "good first issue");
  assert.equal(
    url,
    "https://github.com/scanapi/scanapi/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22",
  );
});

test("todos os projetos têm campos mínimos", () => {
  for (const project of projects) {
    assert.ok(project.id, "id obrigatório");
    assert.ok(project.name, "nome obrigatório");
    assert.match(project.repo, /^[^/]+\/[^/]+$/);
    assert.ok(project.description.length > 30);
    assert.ok(project.languages.length > 0);
    assert.ok(project.areas.length > 0);
  }
});

test("badge de contagem é honesto", () => {
  assert.equal(
    formatIssueCountBadge({ goodFirstIssue: 3, helpWanted: 1, total: 4 }),
    "3 good first issues abertas · 1 help wanted aberta",
  );
  assert.equal(
    formatIssueCountBadge({ goodFirstIssue: 1, helpWanted: 0, total: 1 }),
    "1 good first issue aberta",
  );
  assert.equal(
    formatIssueCountBadge({ goodFirstIssue: 0, helpWanted: 0, total: 0 }),
    "Nenhuma issue aberta agora",
  );
  assert.equal(formatIssueCountBadge(null), null);
  assert.equal(
    formatIssueCountBadge({ goodFirstIssue: null, helpWanted: null, total: null }),
    null,
  );
});

test("recomendado joga projeto sem issue aberta para o fim", () => {
  const sample = [
    { id: "zerado", name: "Zerado", level: "iniciante" },
    { id: "com-issue", name: "Com Issue", level: "avançado" },
    { id: "sem-dado", name: "Sem Dado", level: "iniciante" },
  ];
  const counts = {
    zerado: { goodFirstIssue: 0, helpWanted: 0, total: 0 },
    "com-issue": { goodFirstIssue: 2, helpWanted: 0, total: 2 },
  };
  const sorted = sortProjects(sample, "recomendado", counts);
  assert.deepEqual(
    sorted.map((project) => project.id),
    ["com-issue", "sem-dado", "zerado"],
  );
});
