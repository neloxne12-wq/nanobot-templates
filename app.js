// Шаблоны промптов — можно расширить
const TEMPLATES = [
  {
    id: "portrait",
    name: "👤 Портрет",
    prompt: "professional portrait photography, natural lighting, detailed face, 8k"
  },
  {
    id: "landscape",
    name: "🏔️ Пейзаж",
    prompt: "beautiful landscape, mountains, golden hour, atmospheric, detailed"
  },
  {
    id: "anime",
    name: "🎌 Аниме",
    prompt: "anime style, vibrant colors, detailed illustration, high quality"
  },
  {
    id: "3d",
    name: "🎮 3D рендер",
    prompt: "3D render, octane render, high quality, detailed, cinematic lighting"
  },
  {
    id: "product",
    name: "📦 Продукт",
    prompt: "product photography, white background, studio lighting, commercial"
  },
  {
    id: "abstract",
    name: "🌀 Абстракция",
    prompt: "abstract art, colorful, fluid shapes, digital art"
  }
];

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

function renderTemplates() {
  const grid = document.getElementById("templates");
  grid.innerHTML = TEMPLATES.map(t => `
    <button class="template-card" data-id="${t.id}">
      <div class="template-name">${t.name}</div>
      <div class="template-prompt">${t.prompt}</div>
    </button>
  `).join("");

  document.querySelectorAll(".template-card").forEach(btn => {
    btn.addEventListener("click", () => {
      const template = TEMPLATES.find(t => t.id === btn.dataset.id);
      if (template && tg) {
        tg.sendData(JSON.stringify({
          action: "use_template",
          prompt: template.prompt,
          name: template.name
        }));
      } else if (template) {
        alert("Промпт: " + template.prompt);
      }
    });
  });
}

renderTemplates();
