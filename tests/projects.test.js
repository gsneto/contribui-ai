import test from "node:test";
import assert from "node:assert/strict";

import { projects } from "../src/projects.js";

const LEVELS = ["iniciante", "intermediário", "avançado"];

test("ids são únicos e em kebab-case", () => {
  const ids = projects.map((project) => project.id);
  assert.equal(new Set(ids).size, ids.length, "id duplicado na lista");
  for (const id of ids) {
    assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `id fora do padrão: ${id}`);
  }
});

test("cada projeto segue o schema da lista", () => {
  for (const project of projects) {
    assert.ok(project.name?.trim(), `${project.id}: name obrigatório`);
    assert.match(
      project.repo ?? "",
      /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/,
      `${project.id}: repo deve ser dono/repositorio`,
    );
    assert.ok(
      project.description?.trim().length >= 30,
      `${project.id}: description curta demais`,
    );
    assert.ok(
      LEVELS.includes(project.level),
      `${project.id}: level inválido (${project.level})`,
    );
    for (const key of ["languages", "areas", "contributionTypes", "labels"]) {
      assert.ok(
        Array.isArray(project[key]) && project[key].length > 0,
        `${project.id}: ${key} precisa ser lista não vazia`,
      );
      for (const value of project[key]) {
        assert.ok(
          typeof value === "string" && value.trim().length > 0,
          `${project.id}: item vazio em ${key}`,
        );
      }
    }
    assert.ok(project.note?.trim(), `${project.id}: note obrigatória`);
  }
});

test("nenhum repositório aparece duas vezes", () => {
  const repos = projects.map((project) => project.repo.toLowerCase());
  assert.equal(new Set(repos).size, repos.length);
});
