const PLANS = [
  {
    id: "starter",
    name: "🧭 Базовый",
    price: "99 кристаллов/мес",
    description: "Для коротких прыжков внутри одной планеты и личных задач.",
    benefits: [
      "До 20 телепортаций в день",
      "Дальность до 500 км",
      "История перемещений за 7 дней"
    ]
  },
  {
    id: "pro",
    name: "🚀 Профессиональный",
    price: "299 кристаллов/мес",
    description: "Для активных пользователей и малых команд с частыми маршрутами.",
    benefits: [
      "До 150 телепортаций в день",
      "Межконтинентальные прыжки",
      "Приоритет в очереди шлюза",
      "История перемещений за 90 дней"
    ]
  },
  {
    id: "quantum",
    name: "🌌 Квантовый",
    price: "899 кристаллов/мес",
    description: "Максимальный доступ для корпораций и критически важных миссий.",
    benefits: [
      "Безлимитные телепортации",
      "Межпланетные маршруты",
      "Резервирование коридора в реальном времени",
      "SLA 99.99% и экстренный откат"
    ]
  }
];

const USEFUL_FEATURES = [
  "Карта узлов телепорта с индикатором загруженности в реальном времени",
  "Планировщик маршрута с расчетом энергии, времени и рисков",
  "Проверка биометрии и двухфакторное подтверждение перед прыжком",
  "Кнопка аварийного возврата в последнюю безопасную точку",
  "Журнал телепортаций с фильтрами и экспортом в PDF/CSV",
  "Семейный/командный доступ с ролями: оператор, наблюдатель, администратор"
];

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

function renderPlans() {
  const grid = document.getElementById("plans");
  grid.innerHTML = PLANS.map((plan) => `
    <button class="plan-card" data-id="${plan.id}">
      <div class="plan-header">
        <div class="plan-name">${plan.name}</div>
        <div class="plan-price">${plan.price}</div>
      </div>
      <div class="plan-description">${plan.description}</div>
      <ul class="plan-benefits">
        ${plan.benefits.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </button>
  `).join("");

  document.querySelectorAll(".plan-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = PLANS.find((item) => item.id === btn.dataset.id);
      if (!plan) return;

      if (tg) {
        tg.sendData(JSON.stringify({
          action: "select_plan",
          planId: plan.id,
          planName: plan.name,
          planPrice: plan.price
        }));
      } else {
        alert(`Вы выбрали тариф: ${plan.name} (${plan.price})`);
      }
    });
  });
}

function renderFeatures() {
  const list = document.getElementById("features-list");
  list.innerHTML = USEFUL_FEATURES.map((feature) => `<li>${feature}</li>`).join("");
}

renderPlans();
renderFeatures();
