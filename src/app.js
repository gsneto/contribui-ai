import { projects } from "./projects.js";
import {
  filterProjects,
  formatIssueCountBadge,
  githubIssueSearchUrl,
  githubRepoUrl,
  sortProjects,
  uniqueValues,
} from "./filter.js";

const listEl = document.querySelector("#project-list");
const emptyEl = document.querySelector("#empty-state");
const countEl = document.querySelector("#result-count");
const queryEl = document.querySelector("#query");
const languageEl = document.querySelector("#language");
const levelEl = document.querySelector("#level");
const areaEl = document.querySelector("#area");
const sortEl = document.querySelector("#sort");
const countsUpdatedEl = document.querySelector("#counts-updated");

let issueCounts = {};

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

function tag(text, className = "tag") {
  const item = document.createElement("li");
  item.className = className;
  item.textContent = text;
  return item;
}

function linkButton(text, href, className) {
  const link = document.createElement("a");
  link.className = `button button-small ${className}`;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = text;
  return link;
}

function projectCard(project) {
  const article = document.createElement("article");
  article.className = "card";

  const title = document.createElement("h3");
  title.textContent = project.name;

  const repo = document.createElement("p");
  repo.className = "repo";
  repo.textContent = project.repo;

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = project.description;

  const tags = document.createElement("ul");
  tags.className = "tags";
  tags.setAttribute("aria-label", "Características do projeto");
  tags.append(tag(project.level, "tag tag-level"));
  project.languages.forEach((language) => tags.append(tag(language)));
  project.areas.forEach((area) => tags.append(tag(area)));

  const badgeText = formatIssueCountBadge(issueCounts[project.id]);
  let badge = null;
  if (badgeText) {
    badge = document.createElement("p");
    const total = issueCounts[project.id]?.total;
    badge.className = total > 0 ? "issue-count issue-count-open" : "issue-count issue-count-empty";
    badge.textContent = badgeText;
  }

  const types = document.createElement("p");
  types.className = "note";
  types.textContent = `Tipos de contribuição: ${project.contributionTypes.join(", ")}.`;

  const note = document.createElement("p");
  note.className = "note";
  note.textContent = project.note;

  const actions = document.createElement("div");
  actions.className = "card-actions";
  actions.append(
    linkButton(
      "Good first issues",
      githubIssueSearchUrl(project.repo, "good first issue"),
      "button-primary",
    ),
    linkButton(
      "Help wanted",
      githubIssueSearchUrl(project.repo, "help wanted"),
      "button-outline",
    ),
    linkButton("Ver repositório", githubRepoUrl(project.repo), "button-outline"),
  );

  article.append(
    title,
    repo,
    description,
    tags,
    ...(badge ? [badge] : []),
    types,
    note,
    actions,
  );
  return article;
}

function currentFilters() {
  return {
    query: queryEl.value,
    language: languageEl.value,
    level: levelEl.value,
    area: areaEl.value,
  };
}

function render() {
  const filtered = filterProjects(projects, currentFilters());
  const sorted = sortProjects(filtered, sortEl.value, issueCounts);

  listEl.replaceChildren(...sorted.map(projectCard));
  emptyEl.hidden = sorted.length !== 0;
  listEl.hidden = sorted.length === 0;

  countEl.textContent =
    sorted.length === 1
      ? "1 projeto encontrado."
      : `${sorted.length} projetos encontrados.`;
}

function clearFilters() {
  queryEl.value = "";
  languageEl.value = "todos";
  levelEl.value = "todos";
  areaEl.value = "todos";
  sortEl.value = "recomendado";
  render();
  queryEl.focus();
}

fillSelect(languageEl, uniqueValues(projects, "languages"));
fillSelect(areaEl, uniqueValues(projects, "areas"));

for (const element of [queryEl, languageEl, levelEl, areaEl, sortEl]) {
  element.addEventListener("input", render);
  element.addEventListener("change", render);
}

document.querySelector("#clear").addEventListener("click", clearFilters);
document.querySelector("#empty-clear").addEventListener("click", clearFilters);

render();

async function loadIssueCounts() {
  try {
    const response = await fetch(new URL("./issue-counts.json", import.meta.url));
    if (!response.ok) return;
    const data = await response.json();
    if (!data || typeof data.counts !== "object" || data.counts === null) return;
    issueCounts = data.counts;
    if (countsUpdatedEl && data.generatedAt) {
      const date = new Date(data.generatedAt);
      if (!Number.isNaN(date.getTime())) {
        countsUpdatedEl.textContent =
          `Contagem de issues atualizada em ${date.toLocaleDateString("pt-BR")}. ` +
          "Projeto sem issue aberta agora aparece no fim da lista recomendada.";
      }
    }
    render();
  } catch {
    // Sem contagem o site continua funcionando, só sem os selos.
  }
}

loadIssueCounts();
