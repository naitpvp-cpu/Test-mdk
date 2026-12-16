const tasksData = [
  {
    id: 1,
    category: "cash",
    badge: "Касса, расчетный счет и подотчет",
    title: "Задача 1. Кассовые документы и подотчетные лица",
    description:
      "Менеджеру Смирнову А.В. выдано из кассы по РКО № 45 на командировку 15 000 руб. По возвращении он сдал авансовый отчет № 12: билеты — 8 400 руб., гостиница — 4 200 руб., суточные — 1 800 руб. Остаток неизрасходованных средств внесен в кассу по ПКО № 88.",
    operations: [
      {
        text: "РКО № 45. Выданы из кассы наличные под отчет Смирнову А.В.",
        sum: 15000,
        dt: "71",
        kt: "50",
        note: "Выдача из кассы подотчетному лицу: Дт 71 Кт 50 (15 000 руб.)."
      },
      {
        text: "Авансовый отчет № 12. Списаны командировочные расходы на общехозяйственные нужды",
        sum: 14400,
        dt: "26",
        kt: "71",
        note: "8 400 + 4 200 + 1 800 = 14 400 руб. Списание затрат: Дт 26 Кт 71."
      },
      {
        text: "ПКО № 88. Возвращен в кассу остаток неиспользованного аванса",
        sum: 600,
        dt: "50",
        kt: "71",
        note: "15 000 − 14 400 = 600 руб. Возврат в кассу: Дт 50 Кт 71."
      },
      {
        text: "Объявление на взнос наличными. Сдана сверхлимитная выручка из кассы на расчетный счет",
        sum: 45000,
        dt: "51",
        kt: "50",
        note: "Зачисление наличных из кассы на расчетный счет: Дт 51 Кт 50."
      }
    ]
  },
  {
    id: 2,
    category: "settlements",
    badge: "Подрядчики и счета 70, 75, 76",
    title: "Задача 2. Расчеты с учредителями, персоналом и разными дебиторами (75, 70, 76)",
    description:
      "Отразите в учете операции по формированию уставного капитала, начислению и выплате дивидендов, зарплаты и прочих расчетов.",
    operations: [
      {
        text: "Отражена задолженность учредителя по вкладу в уставный капитал",
        sum: 250000,
        dt: "75",
        kt: "80",
        note: "Формирование уставного капитала: Дт 75 (75.01) Кт 80."
      },
      {
        text: "Поступили денежные средства от учредителя на расчетный счет в счет вклада",
        sum: 250000,
        dt: "51",
        kt: "75",
        note: "Оплата доли в УК на расчетный счет: Дт 51 Кт 75."
      },
      {
        text: "Начислена заработная плата работникам основного производства",
        sum: 180000,
        dt: "20",
        kt: "70",
        note: "Начисление зарплаты производственным рабочим: Дт 20 Кт 70."
      },
      {
        text: "Перечислены с расчетного счета алименты по исполнительному листу",
        sum: 22500,
        dt: "76",
        kt: "51",
        note: "Перечисление удержанных сумм прочим кредиторам: Дт 76 Кт 51."
      }
    ]
  },
  {
    id: 3,
    category: "settlements",
    badge: "Подрядчики, НДС и расчетный счет",
    title: "Задача 3. Строительство цеха подрядным способом",
    description:
      "Организация заключила договор с подрядчиком на строительство склада. Стоимость СМР по акту КС-2 составила 720 000 руб., в том числе НДС 20% — 120 000 руб. Услуги технадзора (сторонней организации) — 36 000 руб., в т.ч. НДС 20% — 6 000 руб. Оплата произведена с расчетного счета.",
    operations: [
      {
        text: "Приняты к учету строительно-монтажные работы подрядчика (без НДС)",
        sum: 600000,
        dt: "08",
        kt: "60",
        note: "720 000 − 120 000 = 600 000 руб. Вложения во внеоборотные активы: Дт 08 Кт 60."
      },
      {
        text: "Отражен входной НДС по работам подрядчика",
        sum: 120000,
        dt: "19",
        kt: "60",
        note: "Выделен НДС со стоимости СМР: Дт 19 Кт 60."
      },
      {
        text: "Оплачен счет подрядчика с расчетного счета",
        sum: 720000,
        dt: "60",
        kt: "51",
        note: "Погашение задолженности перед подрядчиком: Дт 60 Кт 51."
      },
      {
        text: "Отражены услуги сторонней организации по технадзору (без НДС)",
        sum: 30000,
        dt: "08",
        kt: "76",
        note: "36 000 − 6 000 = 30 000 руб. Расчеты с прочими контрагентами: Дт 08 Кт 76."
      },
      {
        text: "Построенный склад введен в эксплуатацию и принят к учету в составе ОС",
        sum: 630000,
        dt: "01",
        kt: "08",
        note: "600 000 + 30 000 = 630 000 руб. Ввод в эксплуатацию: Дт 01 Кт 08."
      }
    ]
  },
  {
    id: 4,
    category: "assets",
    badge: "НМА и финансовые вложения",
    title: "Задача 4. Создание НМА и предоставление займа",
    description:
      "Организация разработала программный продукт (НМА): материалы — 40 000 руб., зарплата программистов — 100 000 руб., страховые взносы (30%) — 30 000 руб., госпошлина за регистрацию (оплачена через счет 76) — 12 000 руб. Также выдан процентный заем другой компании на 300 000 руб. с расчетного счета.",
    operations: [
      {
        text: "Списаны материалы на создание нематериального актива",
        sum: 40000,
        dt: "08",
        kt: "10",
        note: "Списание материалов на вложения в НМА: Дт 08 Кт 10."
      },
      {
        text: "Начислена зарплата разработчикам НМА",
        sum: 100000,
        dt: "08",
        kt: "70",
        note: "Оплата труда при создании НМА: Дт 08 Кт 70."
      },
      {
        text: "Начислены страховые взносы (30%) с зарплаты разработчиков",
        sum: 30000,
        dt: "08",
        kt: "69",
        note: "100 000 × 30% = 30 000 руб. Страховые взносы: Дт 08 Кт 69."
      },
      {
        text: "Принят к учету созданный нематериальный актив (включая пошлину 12 000 руб.)",
        sum: 182000,
        dt: "04",
        kt: "08",
        note: "40 000 + 100 000 + 30 000 + 12 000 = 182 000 руб. Постановка НМА на учет: Дт 04 Кт 08."
      },
      {
        text: "Перечислен с расчетного счета процентный заем другой организации",
        sum: 300000,
        dt: "58",
        kt: "51",
        note: "Предоставление процентного займа учитывается как финансовое вложение: Дт 58 Кт 51."
      }
    ]
  }
];

const tasksContainer = document.getElementById("tasksContainer");
const topicFilter = document.getElementById("topicFilter");
const scoreBox = document.getElementById("scoreBox");

function normalizeAccount(val) {
  return val.trim().replace(/^0(?=\d$)/, "").split(".")[0];
}

function normalizeSum(val) {
  return parseFloat(val.toString().replace(/\s+/g, "").replace(",", "."));
}

function renderTasks(filter = "all") {
  tasksContainer.innerHTML = "";
  const filtered =
    filter === "all" ? tasksData : tasksData.filter((t) => t.category === filter);

  filtered.forEach((task) => {
    const card = document.createElement("section");
    card.className = "task-card";
    card.dataset.taskId = task.id;

    let rowsHtml = "";
    task.operations.forEach((op, idx) => {
      rowsHtml += `
        <tr data-op-index="${idx}">
          <td>${op.text}</td>
          <td class="input-cell" data-label="Сумма, руб.">
            <input type="text" inputmode="decimal" placeholder="0" class="inp-sum" />
          </td>
          <td class="input-cell short" data-label="Дебет">
            <input type="text" inputmode="numeric" placeholder="Дт" class="inp-dt" />
          </td>
          <td class="input-cell short" data-label="Кредит">
            <input type="text" inputmode="numeric" placeholder="Кт" class="inp-kt" />
          </td>
        </tr>
      `;
    });

    card.innerHTML = `
      <span class="task-badge">${task.badge}</span>
      <h2 class="task-title">${task.title}</h2>
      <p class="task-desc">${task.description}</p>
      <table class="ops-table">
        <thead>
          <tr>
            <th>Содержание хозяйственной операции</th>
            <th>Сумма, руб.</th>
            <th>Дт</th>
            <th>Кт</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="task-footer">
        <button type="button" class="btn btn-primary btn-check-task">Проверить задачу</button>
        <button type="button" class="btn btn-secondary btn-toggle-hint">Показать решение</button>
      </div>
      <div class="hint-box">
        ${task.operations.map((op, i) => `<div><strong>${i + 1}.</strong> ${op.note}</div>`).join("")}
      </div>
    `;

    card.querySelector(".btn-check-task").addEventListener("click", () => {
      checkTask(card, task);
      updateScore();
    });

    const hintBox = card.querySelector(".hint-box");
    card.querySelector(".btn-toggle-hint").addEventListener("click", (e) => {
      hintBox.classList.toggle("visible");
      e.target.textContent = hintBox.classList.contains("visible")
        ? "Скрыть решение"
        : "Показать решение";
    });

    tasksContainer.appendChild(card);
  });

  updateScore();
}

function checkTask(card, task) {
  const rows = card.querySelectorAll("tbody tr");
  rows.forEach((row, idx) => {
    const op = task.operations[idx];
    const sumInput = row.querySelector(".inp-sum");
    const dtInput = row.querySelector(".inp-dt");
    const ktInput = row.querySelector(".inp-kt");

    const userSum = normalizeSum(sumInput.value);
    const userDt = normalizeAccount(dtInput.value);
    const userKt = normalizeAccount(ktInput.value);

    markInput(sumInput, !isNaN(userSum) && Math.abs(userSum - op.sum) < 0.01);
    markInput(dtInput, userDt === op.dt);
    markInput(ktInput, userKt === op.kt);
  });
}

function markInput(input, isValid) {
  input.classList.remove("correct", "incorrect");
  input.classList.add(isValid ? "correct" : "incorrect");
}

function updateScore() {
  const allRows = document.querySelectorAll(".ops-table tbody tr");
  let solved = 0;

  allRows.forEach((row) => {
    const inputs = row.querySelectorAll("input");
    if (
      inputs.length === 3 &&
      [...inputs].every((inp) => inp.classList.contains("correct"))
    ) {
      solved++;
    }
  });

  scoreBox.textContent = `Верно решено строк: ${solved} из ${allRows.length}`;
}

document.getElementById("checkAllBtn").addEventListener("click", () => {
  document.querySelectorAll(".task-card").forEach((card) => {
    const id = Number(card.dataset.taskId);
    const task = tasksData.find((t) => t.id === id);
    if (task) checkTask(card, task);
  });
  updateScore();
});

document.getElementById("resetAllBtn").addEventListener("click", () => {
  document.querySelectorAll(".ops-table input").forEach((inp) => {
    inp.value = "";
    inp.classList.remove("correct", "incorrect");
  });
  updateScore();
});

topicFilter.addEventListener("change", (e) => {
  renderTasks(e.target.value);
});

renderTasks();
