const unitMeta = {
  "1": {
    id: "1",
    title: "Unidade 1",
    name: "Integrais Múltiplas",
  },
  "2": {
    id: "2",
    title: "Unidade 2",
    name: "Integral de Linha",
  },
  "3": {
    id: "3",
    title: "Unidade 3",
    name: "Integral de Superfície",
  },
};

const planSource = document.getElementById("plan-source");
const unitNav = document.getElementById("unit-nav");
const topicTitle = document.getElementById("topic-title");
const topicUnit = document.getElementById("topic-unit");
const topicJump = document.getElementById("topic-jump");
const topicContent = document.getElementById("topic-content");
const formulasContent = document.getElementById("formulas-content");
const viewButtons = Array.from(document.querySelectorAll("[data-view-button]"));
const viewPanels = Array.from(document.querySelectorAll("[data-view]"));
const collapseAllButton = document.querySelector("[data-collapse-all]");
const practiceTitle = document.getElementById("practice-title");
const practicePrompt = document.getElementById("practice-prompt");
const practiceMeta = document.getElementById("practice-meta");
const practiceOptions = document.getElementById("practice-options");
const practiceFeedback = document.getElementById("practice-feedback");
const practiceNewButton = document.getElementById("practice-new");

let topics = [];
let activeTopicId = "";
let activeView = "topic";

function isMobileLayout() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getUnitFromTopic(title) {
  const match = title.match(/^(\d)\./);
  return match ? match[1] : "1";
}

function parsePlan(raw) {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const parsedTopics = [];
  let currentTopic = null;
  let currentSection = null;

  lines.forEach((line) => {
    if (line.startsWith("## ")) {
      if (currentTopic) {
        if (currentSection) {
          currentTopic.sections.push(currentSection);
        }
        parsedTopics.push(currentTopic);
      }

      currentTopic = {
        id: "",
        title: line.replace(/^##\s+/, "").trim(),
        unitId: "",
        sections: [],
      };
      currentTopic.unitId = getUnitFromTopic(currentTopic.title);
      currentTopic.id = slugify(currentTopic.title);
      currentSection = null;
      return;
    }

    if (!currentTopic) {
      return;
    }

    if (line.startsWith("### ")) {
      if (currentSection) {
        currentTopic.sections.push(currentSection);
      }
      currentSection = {
        title: line.replace(/^###\s+/, "").trim(),
        lines: [],
      };
      return;
    }

    if (currentSection) {
      currentSection.lines.push(line);
    }
  });

  if (currentTopic) {
    if (currentSection) {
      currentTopic.sections.push(currentSection);
    }
    parsedTopics.push(currentTopic);
  }

  return parsedTopics.map((topic) => {
    const sectionMap = {};
    topic.sections.forEach((section) => {
      sectionMap[section.title] = section.lines.join("\n").trim();
    });

    return {
      ...topic,
      sectionMap,
      formulas: extractFormulaItems(sectionMap["Fórmulas"] || ""),
      steps: extractOrderedItems(sectionMap["Passo a passo"] || ""),
      errors: extractBullets(sectionMap["Erros comuns"] || ""),
      exercises: extractBullets(sectionMap["Exercícios recomendados"] || ""),
      studyRefs: extractBullets(sectionMap["Onde estudar"] || ""),
    };
  });
}

function decodeEntities(text) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

function extractBullets(block) {
  return block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.replace(/^- /, "").trim());
}

function extractOrderedItems(block) {
  return block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^\d+\.\s+/.test(line))
    .map((line) => line.replace(/^\d+\.\s+/, "").trim());
}

function extractFormulaItems(block) {
  const lines = block
    .split("\n")
    .map((line) => line.trim());
  const items = [];
  let inVariables = false;

  lines.forEach((line) => {
    if (line === "Variáveis:") {
      inVariables = true;
      return;
    }

    if (inVariables) {
      return;
    }

    if (!line.startsWith("- ")) {
      return;
    }

    const content = line.replace(/^- /, "").trim();
    const codeMatches = [...content.matchAll(/`([^`]+)`/g)].map((match) => match[1].trim());
    const labelSource = content.includes("`") ? content.split("`")[0] : content;
    const label = labelSource
      .replace(/[,:;.\-–\s]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!codeMatches.length) {
      return;
    }

    items.push({
      label,
      formulas: codeMatches,
    });
  });

  return items;
}

function renderUnitNavigation() {
  const fragments = Object.values(unitMeta)
    .map((unit) => {
      const unitTopics = topics.filter((topic) => topic.unitId === unit.id);
      const topicButtons = unitTopics
        .map((topic) => `
          <button
            class="topic-button${topic.id === activeTopicId ? " is-active" : ""}"
            type="button"
            data-topic-button="${topic.id}"
          >
            ${escapeHtml(topic.title)}
          </button>
        `)
        .join("");

      return `
        <section class="unit-group" data-unit-group="${unit.id}">
          <button class="unit-button" type="button" data-unit-button="${unit.id}">
            <span>${escapeHtml(`${unit.title} · ${unit.name}`)}</span>
          </button>
          <div class="topic-list">
            ${topicButtons}
          </div>
        </section>
      `;
    })
    .join("");

  unitNav.innerHTML = fragments;

  unitNav.querySelectorAll("[data-topic-button]").forEach((button) => {
    button.addEventListener("click", () => {
      activeTopicId = button.dataset.topicButton;
      activeView = "topic";
      renderViewState();
      renderUnitNavigation();
      renderTopicView();
    });
  });

  unitNav.querySelectorAll("[data-unit-button]").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.closest(".unit-group");
      group.classList.toggle("is-collapsed");
    });
  });

  applyResponsiveNavState();
}

function applyResponsiveNavState() {
  if (!isMobileLayout()) {
    return;
  }

  const activeTopic = topics.find((item) => item.id === activeTopicId) || topics[0];
  const activeUnitId = activeTopic?.unitId;

  unitNav.querySelectorAll(".unit-group").forEach((group) => {
    group.classList.toggle("is-collapsed", group.dataset.unitGroup !== activeUnitId);
  });
}

function renderViewState() {
  viewButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewButton === activeView);
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle("is-hidden", panel.dataset.view !== activeView);
  });
}

function renderTopicView() {
  const topic = topics.find((item) => item.id === activeTopicId) || topics[0];
  if (!topic) {
    return;
  }

  activeTopicId = topic.id;
  topicTitle.textContent = topic.title;
  topicUnit.textContent = `${unitMeta[topic.unitId].title} · ${unitMeta[topic.unitId].name}`;

  topicJump.innerHTML = topic.sections
    .map((section) => `
      <a class="jump-link" href="#${topic.id}-${slugify(section.title)}">${escapeHtml(section.title)}</a>
    `)
    .join("");

  topicContent.innerHTML = topic.sections
    .map((section) => renderSection(topic, section))
    .join("");

  queueMath();
}

function renderSection(topic, section) {
  const sectionId = `${topic.id}-${slugify(section.title)}`;
  let contentHtml = "";

  if (section.title === "Onde estudar") {
    contentHtml = `<ul class="book-list">${topic.studyRefs.map((item) => `<li>${renderInlineText(item)}</li>`).join("")}</ul>`;
  } else if (section.title === "Fórmulas") {
    contentHtml = renderFormulasSection(section.lines.join("\n"));
  } else if (section.title === "Passo a passo") {
    contentHtml = `<ol>${topic.steps.map((item) => `<li>${renderInlineText(item)}</li>`).join("")}</ol>`;
  } else if (section.title === "Erros comuns") {
    contentHtml = `<ul>${topic.errors.map((item) => `<li>${renderInlineText(item)}</li>`).join("")}</ul>`;
  } else if (section.title === "Exercícios recomendados") {
    contentHtml = `<ul>${topic.exercises.map((item) => `<li>${renderInlineText(item)}</li>`).join("")}</ul>`;
  } else {
    contentHtml = renderMarkdownLike(section.lines.join("\n"));
  }

  return `
    <section id="${sectionId}">
      <h4>${escapeHtml(section.title)}</h4>
      ${contentHtml}
    </section>
  `;
}

function renderMarkdownLike(block) {
  const lines = block.split("\n");
  const chunks = [];
  let paragraph = [];
  let listType = "";
  let listItems = [];

  const flushParagraph = () => {
    if (!paragraph.length) {
      return;
    }
    chunks.push(`<p>${renderInlineText(paragraph.join(" ").trim())}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!listItems.length) {
      return;
    }
    const tag = listType === "ol" ? "ol" : "ul";
    chunks.push(`<${tag}>${listItems.map((item) => `<li>${renderInlineText(item)}</li>`).join("")}</${tag}>`);
    listItems = [];
    listType = "";
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      if (listType && listType !== "ul") {
        flushList();
      }
      listType = "ul";
      listItems.push(line.replace(/^- /, "").trim());
      return;
    }

    if (/^\d+\.\s+/.test(line)) {
      flushParagraph();
      if (listType && listType !== "ol") {
        flushList();
      }
      listType = "ol";
      listItems.push(line.replace(/^\d+\.\s+/, "").trim());
      return;
    }

    if (/^[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][^:]{0,35}:$/.test(line)) {
      flushParagraph();
      flushList();
      chunks.push(`<p class="muted-block"><strong>${escapeHtml(line.slice(0, -1))}:</strong></p>`);
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();

  return chunks.join("");
}

function renderFormulasSection(block) {
  const formulaItems = extractFormulaItems(block);
  const extraBlocks = [];
  let afterVariables = false;
  const variableLines = [];

  block.split("\n").forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      return;
    }
    if (line === "Variáveis:") {
      afterVariables = true;
      return;
    }
    if (afterVariables) {
      variableLines.push(line);
    }
  });

  const formulasHtml = formulaItems.length
    ? `<div class="formula-list">
        ${formulaItems.map((item) => `
          <article class="formula-item">
            ${item.label ? `<p class="formula-label">${renderInlineText(item.label)}</p>` : ""}
            ${item.formulas.length
              ? item.formulas.map((formula) => `<div class="math-block">\\[${plainToLatex(formula)}\\]</div>`).join("")
              : ""}
          </article>
        `).join("")}
      </div>`
    : "";

  if (variableLines.length) {
    extraBlocks.push(`
      <div class="muted-block">
        <strong>Variáveis:</strong>
        <ul>${variableLines.map((line) => `<li>${renderInlineText(line.replace(/^- /, "").trim())}</li>`).join("")}</ul>
      </div>
    `);
  }

  return `${formulasHtml}${extraBlocks.join("")}`;
}

function renderFormulaOverview() {
  formulasContent.innerHTML = Object.values(unitMeta)
    .map((unit) => {
      const unitTopics = topics.filter((topic) => topic.unitId === unit.id);
      return `
        <section class="formula-unit-group">
          <div class="formula-unit-head">
            <p class="eyebrow">Unidade</p>
            <h3>${escapeHtml(`${unit.title} · ${unit.name}`)}</h3>
          </div>
          ${unitTopics.map((topic) => `
            <article class="formula-topic-card">
              <h4>${escapeHtml(topic.title)}</h4>
              <p>${escapeHtml((topic.sectionMap["Conceito"] || "").split("\n")[0] || "")}</p>
              <div class="formula-list">
                ${topic.formulas.map((item) => `
                  <div class="formula-item">
                    ${item.label ? `<p class="formula-label">${renderInlineText(item.label)}</p>` : ""}
                    ${item.formulas.map((formula) => `<div class="math-block">\\[${plainToLatex(formula)}\\]</div>`).join("")}
                  </div>
                `).join("")}
              </div>
            </article>
          `).join("")}
        </section>
      `;
    })
    .join("");

  queueMath();
}

function buildPracticeQuestion() {
  const eligible = topics.filter((topic) => topic.steps.length || topic.formulas.some((item) => item.formulas.length));
  const topic = eligible[Math.floor(Math.random() * eligible.length)];
  const askFormula = topic.formulas.some((item) => item.formulas.length) && Math.random() > 0.45;

  if (askFormula) {
    const correct = topic.formulas.find((item) => item.formulas.length) || topic.formulas[0];
    const pool = eligible
      .flatMap((item) => item.formulas.filter((formula) => formula.label && formula.formulas.length).map((formula) => ({ topic: item.title, label: formula.label })))
      .filter((item) => item.label !== correct.label);

    const options = shuffleArray([
      correct.label,
      ...pickRandom(pool.map((item) => item.label), 3),
    ]).slice(0, 4);

    return {
      topic,
      tags: [unitMeta[topic.unitId].name, "Fórmula"],
      title: topic.title,
      prompt: `No tópico “${topic.title}”, qual fórmula ou bloco de fórmula aparece no quadro de fórmulas?`,
      answer: correct.label,
      options,
      explanation: `Resposta certa: ${correct.label}. Revise a seção “Fórmulas” desse tópico.`,
    };
  }

  const correctStep = topic.steps[0];
  const pool = eligible
    .flatMap((item) => item.steps.slice(0, 1))
    .filter((step) => step !== correctStep);
  const options = shuffleArray([correctStep, ...pickRandom(pool, 3)]).slice(0, 4);

  return {
    topic,
    tags: [unitMeta[topic.unitId].name, "Passo a passo"],
    title: topic.title,
    prompt: `No tópico “${topic.title}”, qual é o primeiro passo do procedimento recomendado?`,
    answer: correctStep,
    options,
    explanation: `Resposta certa: ${correctStep}. Revise a seção “Passo a passo” desse tópico.`,
  };
}

function renderPracticeQuestion() {
  const question = buildPracticeQuestion();
  practiceTitle.textContent = question.title;
  practicePrompt.textContent = question.prompt;
  practiceMeta.innerHTML = question.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  practiceFeedback.className = "practice-feedback";
  practiceFeedback.textContent = "Escolha uma alternativa.";

  practiceOptions.innerHTML = question.options
    .map((option) => `
      <button class="practice-option" type="button" data-practice-option="${escapeAttribute(option)}">
        ${renderInlineText(option)}
      </button>
    `)
    .join("");

  practiceOptions.querySelectorAll("[data-practice-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const chosen = button.dataset.practiceOption;
      const isCorrect = chosen === question.answer;

      practiceOptions.querySelectorAll("[data-practice-option]").forEach((candidate) => {
        candidate.disabled = true;
        if (candidate.dataset.practiceOption === question.answer) {
          candidate.classList.add("is-correct");
        } else if (candidate.dataset.practiceOption === chosen && !isCorrect) {
          candidate.classList.add("is-wrong");
        }
      });

      practiceFeedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
      practiceFeedback.innerHTML = `
        <strong>${isCorrect ? "Certo." : "Errado."}</strong>
        ${renderInlineText(question.explanation)}
      `;
    });
  });
}

function renderInlineText(text) {
  const parts = [];
  let lastIndex = 0;
  const regex = /`([^`]+)`/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    parts.push(escapeHtml(text.slice(lastIndex, match.index)));
    parts.push(`<span class="inline-code">${escapeHtml(match[1])}</span>`);
    lastIndex = regex.lastIndex;
  }

  parts.push(escapeHtml(text.slice(lastIndex)));
  return parts.join("");
}

function plainToLatex(input) {
  let latex = input.trim();

  latex = latex.replace(/\\/g, "\\\\");
  latex = latex.replace(/∬/g, "\\iint ");
  latex = latex.replace(/∭/g, "\\iiint ");
  latex = latex.replace(/∮/g, "\\oint ");
  latex = latex.replace(/∫/g, "\\int ");
  latex = latex.replace(/Σ/g, "\\sum ");
  latex = latex.replace(/Δ/g, "\\Delta ");
  latex = latex.replace(/θ/g, "\\theta ");
  latex = latex.replace(/ρ/g, "\\rho ");
  latex = latex.replace(/φ/g, "\\phi ");
  latex = latex.replace(/μ/g, "\\mu ");
  latex = latex.replace(/σ/g, "\\sigma ");
  latex = latex.replace(/α/g, "\\alpha ");
  latex = latex.replace(/ν/g, "\\nu ");
  latex = latex.replace(/∞/g, "\\infty ");
  latex = latex.replace(/√/g, "\\sqrt");
  latex = latex.replace(/>=/g, "\\ge ");
  latex = latex.replace(/<=/g, "\\le ");
  latex = latex.replace(/!=/g, "\\ne ");
  latex = latex.replace(/->/g, "\\to ");
  latex = latex.replace(/×/g, "\\times ");
  latex = latex.replace(/\bsen\b/g, "\\sin");
  latex = latex.replace(/\btg\b/g, "\\tan");
  latex = latex.replace(/\bdiv\b/g, "\\operatorname{div}");
  latex = latex.replace(/\bcurl\b/g, "\\operatorname{curl}");
  latex = latex.replace(/\bmed\b/g, "\\operatorname{med}");
  latex = latex.replace(/\bR\^2\b/g, "\\mathbb{R}^{2}");
  latex = latex.replace(/\bR\^3\b/g, "\\mathbb{R}^{3}");
  latex = latex.replace(/\bx \[/g, "\\times [");
  latex = latex.replace(/\] x \[/g, "] \\times [");
  latex = latex.replace(/\|J\|/g, "\\lvert J \\rvert");

  while (/sqrt\(([^()]+)\)/.test(latex)) {
    latex = latex.replace(/sqrt\(([^()]+)\)/g, "\\sqrt{$1}");
  }

  latex = latex.replace(/([a-zA-Z0-9])\*/g, "$1^{*}");
  latex = latex.replace(/\s+/g, " ").trim();

  return latex;
}

function pickRandom(array, count) {
  const shuffled = shuffleArray([...new Set(array)]);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function shuffleArray(array) {
  for (let index = array.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[swapIndex]] = [array[swapIndex], array[index]];
  }
  return array;
}

function queueMath() {
  if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise();
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttribute(text) {
  return escapeHtml(text);
}

function init() {
  const raw = decodeEntities(planSource.textContent).trim();
  topics = parsePlan(raw);

  if (!topics.length) {
    topicTitle.textContent = "Erro ao carregar o conteúdo";
    topicUnit.textContent = "O plano embutido não foi lido corretamente.";
    topicContent.innerHTML = "<section><p>O conteúdo do plano não pôde ser processado.</p></section>";
    return;
  }

  activeTopicId = topics[0]?.id || "";

  renderViewState();
  renderUnitNavigation();
  renderTopicView();
  renderFormulaOverview();
  renderPracticeQuestion();

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeView = button.dataset.viewButton;
      renderViewState();
      if (activeView === "formulas") {
        queueMath();
      }
    });
  });

  collapseAllButton.addEventListener("click", () => {
    unitNav.querySelectorAll(".unit-group").forEach((group) => {
      group.classList.toggle("is-collapsed");
    });
  });

  practiceNewButton.addEventListener("click", () => {
    renderPracticeQuestion();
  });

  window.addEventListener("resize", () => {
    applyResponsiveNavState();
  });
}

init();
