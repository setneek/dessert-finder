const desserts = [
  {
    name: "Panna Cotta",
    time: 15,
    servings: "4 cups",
    oven: false,
    ingredients: ["Cream", "Milk", "Sugar", "Gelatin"],
    amounts: [
      "480 ml milk",
      "120 ml heavy cream",
      "150 g sugar",
      "18 g gelatin powder (2 tbsp)",
      "2 g vanilla powder (1/2 tsp) or instant coffee / nescafe as a substitute",
    ],
    description:
      "Panna cotta, meaning 'cooked cream' in Italian, is a silky and elegant Italian dessert with a delicate texture between jelly and pudding",
    steps:
      "Bloom gelatin in half a cup of milk until spongy, then melt it over a bain-marie; warm the remaining milk with sugar over low heat without boiling, gently warm the cream over a bain-marie, stir in the melted gelatin, cream, and vanilla (plus optional food coloring), and chill in the fridge until set.",
  },
  {
    name: "Chocolate Mousse",
    time: 25,
    servings: "2 cups",
    oven: false,
    ingredients: ["Chocolate", "Cream", "Sugar", "Eggs"],
    amounts: [
      "2 eggs",
      "80 ml heavy cream (1/3 cup)",
      "50 g grated dark chocolate",
      "40 g powder sugar (or 65 g granulated sugar, 1/3 cup)",
      "4 g gelatin powder (1 tsp) (optional)",
      "45 ml milk (3 tbsp) (optional)",
      "15 g butter (1 tbsp) (optional)",
      "1 g vanilla powder (1/4 tsp) (optional)",
    ],
    description:
      "A classic and beloved French dessert with a rich chocolate flavor and an exceptionally smooth, airy, and velvety texture.",
    steps:
      "Beat eggs with vanilla until pale and fluffy, then mix in chocolate and butter melted over a bain-marie. Gently fold in whipped cream with powdered sugar and milk-dissolved gelatin, pour into cups, and chill for 2-3 hours until set.",
  },
  {
    name: "No-Bake Cheesecake",
    time: 20,
    servings: "3 cups",
    oven: false,
    ingredients: ["Biscuits", "Butter", "Cream Cheese", "Cream", "Sugar"],
    amounts: [
      "100 g plain biscuits",
      "35 g melted butter (2.5 tbsp)",
      "200 g cream cheese",
      "100 g cream",
      "35 g sugar (3 tbsp)",
      "1/2 tsp vanilla (optional)",
      "1 tsp lemon juice (optional)",
    ],
    description:
      "Rooted in ancient European cheese desserts and shaped by modern chilled cheesecakes, this no-bake version pairs a crisp biscuit base with a smooth, lightly tangy cream.",
    steps:
      "Crush biscuits with melted butter and press into the base, then chill for 20-30 minutes. Beat cream cheese with sugar, vanilla, and lemon juice until smooth, gently fold in cream, spread over the base, and chill for at least 3-4 hours until set. (lemon juice balance richness and sweetness and helps the cream firm up.)",
  },
  {
    name: "Classic Crêpes",
    time: 20,
    servings: "6-8 crepes",
    oven: false,
    ingredients: ["Flour", "Milk", "Eggs", "Butter", "Sugar"],
    amounts: [
      "100 g flour",
      "2 eggs",
      "200 ml milk",
      "25 g melted butter",
      "2 tbsp sugar",
      "1/2 tsp vanilla (optional)",
      "A pinch of salt (optional)",
    ],
    description:
      "Rooted in traditional French cuisine from Brittany, classic crepes are delicate, thin pancakes that can be served sweet and folded or rolled with fruits, chocolate, or cream.",
    steps:
      "Whisk flour, sugar, eggs, milk, and melted butter until smooth, let the batter rest for 15-20 minutes, cook thin layers in a lightly buttered pan over medium heat for about 1-2 minutes per side until lightly golden, and serve warm (resting the batter lets gluten relax and flour hydrate for tender, non-rubbery crepes.)",
  },
  {
    name: "Steamed Chocolate Mug Cake",
    time: 40,
    servings: "4 cups",
    oven: false,
    ingredients: ["Flour", "Sugar", "Chocolate", "Eggs", "Milk", "Butter"],
    amounts: [
      "2 eggs",
      "100 g sugar",
      "160 ml milk",
      "100 ml oil",
      "125 g flour",
      "25 g cocoa powder (3 tbsp)",
      "1 tsp vanilla (optional)",
      "1 tsp baking powder",
    ],
    description:
      "Inspired by traditional steamed desserts and modern mug cakes, this rich chocolate cake cooks gently over the stovetop for an exceptionally moist, tender crumb without an oven.",
    steps:
      "Beat the 2 eggs for 5 minutes until foamy, add vanilla and sugar and mix again. In a separate bowl, whisk flour, cocoa powder, and baking powder. Add milk and oil to the egg mixture, stir in the dry ingredients until combined, pour batter halfway into cups or bowls, place them in a pot with hot water coming halfway up the sides of the cups, cover, and cook on low heat until done",
  },
  {
    name: "Classic Apple Cake (Apfelkuchen)",
    time: 45,
    servings: "6-8 slices",
    oven: true,
    ingredients: ["Apples", "Flour", "Eggs", "Sugar", "Butter"],
    amounts: [
      "3-4 medium apples, grated",
      "200 g sugar",
      "100 ml oil",
      "2 eggs",
      "130 g flour",
      "1 tsp baking powder",
      "1/2 tsp baking soda (optional)",
      "1 tbsp ground cinnamon",
      "75 g seedless raisins (optional)",
      "1-2 tbsp slivered almonds (for topping)",
    ],
    description:
      "Rooted in centuries-old European orchard baking and spiced fruit cakes, this apple cake blends grated fresh apples, cinnamon, and raisins into a moist, tender crumb topped with slivered almonds.",
    steps:
      "Beat the oil and sugar together until pale and creamy, then add the eggs one at time, beating well after each addition. Fold in the grated apples, cinnamon, baking soda, and a pinch of salt. Gradually stir in the sifted flour and baking powder until a smooth batter forms, then gently fold in the raisins (optional). Pour the batter into a greased cake pan, scatter slivered almonds on top, and bake in a preheated oven at 175°C on the upper-middle rack for 30-40 minutes until golden and a toothpick comes out clean.",
  },
  {
    name: "Apple Crumble",
    time: 45,
    servings: "4-6 portions",
    oven: true,
    ingredients: ["Apples", "Flour", "Butter", "Sugar"],
    amounts: [
      "4 medium apples (peeled and sliced)",
      "100 g flour",
      "75 g sugar",
      "60 g cold butter",
      "1/2 tsp ground cinnamon (optional)",
      "1 tbsp lemon juice (optional)",
    ],
    description:
      "A Warm comforting baked dessert featuring tender spiced apples topped with a crisp, buttery crumble crust.",
    steps:
      "Toss sliced apples with a little sugar, cinnamon, and lemon juice, then spread them in a baing dish. Rub cold cubed butter into the flour and remaining sugar with your fingertips until coarse crumbs form. Scatter the crumble evenly over the apples and bake at 180°C for about 30-35 minutes until golden and bubbling.",
  },
  {
    name: "Classic Chocolate Chip Cookies",
    time: 30,
    servings: "12-15 cookies",
    oven: true,
    ingredients: ["Flour", "Butter", "Sugar", "Eggs", "Chocolate"],
    amounts: [
      "115 g unsalted butter, softened",
      "100 g brown sugar",
      "50 g white granulated sugar",
      "1 egg",
      "1 tsp vanilla extract (optional)",
      "190 g flour",
      "1/2 tsp baking soda (optional)",
      "1/4 tsp salt",
      "150 g dark or semi-sweet chocolate chips",
    ],
    description:
      "Invented in Massachusetts in the late 1930s, these iconic American cookies pair a buttery, golden-edged dough with pockets of melted chocolate for a crisp outside and soft, chewy center.",
    steps:
      "Beat softened butter with sugars until creamy, then mix in the egg and vanilla. stir in flour, baking soda, and salt until just combined, then fold in chocolate chips. Scoop onto a lined tray and bake at 180°C for 10-12 minutes until edges are golden and centers stay soft (brown sugar adds chewiness and caramel depth.)",
  },
  {
    name: "Coconut Macaroons (Kokosmakronen)",
    time: 35,
    servings: "12-15 pieces",
    oven: true,
    ingredients: ["Coconut", "Eggs", "Sugar"],
    amounts: [
      "3 egg whites",
      "150 g desiccated coconut",
      "150 g granulated sugar",
      "1/2 tsp vanilla extract (optional)",
      "A pinch of salt",
      "1 tbsp oil or melted butter (optional, for extra softness)",
    ],
    description:
      "A timeless European cafe favorite with roots in traditional meringue-based pastries, these golden coconut macaroons feature a lightly crisp exterior and a soft, chewy coconut center.",
    steps:
      "Warm the egg whites, sugar and salt gently over a double boiler or low heat until the sugar dissolves. Stir in the coconut, vanilla, and oil, then let cool slightly. Spoon mounds onto a lined tray and bake at 165°C for 15-18 minutes until lightly golden.",
  },
  {
    name: "Classic Tiramisu",
    time: 30,
    servings: "6-8 portions",
    oven: false,
    ingredients: ["Mascarpone", "Eggs", "Sugar", "Chocolate", "Biscuits"],
    amounts: [
      "250 g mascarpone cheese",
      "3 eggs",
      "75 g granulated sugar",
      "200 ml strong brewed espresso or coffee, cooled",
      "200 g ladyfinger biscuits (savoiardi) or plain tea biscuits",
      "2 tbsp unsweetened cocoa powder (for dusting)",
    ],
    description:
      "Originating in northern Italy, this iconic no-bake dessert layers espresso-soaked ladyfingers with a velvety mascarpone cream and a dusting of rich cocoa powder.",
    steps:
      "Whisk egg yolks with sugar until pale and thick, then gently fold in the mascarpone until smooth. Beat the egg whites to stiff peaks and fold them into the mascarpone mixture. Dip ladyfinger briefly into cooled espresso and layer them in a dish, alternating with the cream. Chill for at least 4 hours and dust with cocoa powder before serving.",
  },
];
// Filter desserts by ingredients, max prep time, and oven requirement,
// allowing up to MAX-MISSING missing ingredients and sorting best matches first.

function filterDesserts() {
  const checkedBoxes = document.querySelectorAll(
    '.ingredients-grid input[type="checkbox"]:checked',
  );
  const userIngredients = Array.from(checkedBoxes).map((cb) => cb.value);

  const maxTime = document.getElementById("time-select").value;
  const noOvenOnly = document.getElementById("no-oven-only").checked;

  const MAX_MISSING = 1; // how many missing ingredients are allowed
  const sortByTime = document.getElementById("sort-select").value === "time";

  const filtered = desserts
    .map((d) => ({
      ...d,
      // Collect ingredients the user hasn't checked yet.
      missing: d.ingredients.filter((i) => !userIngredients.includes(i)),
    }))
    .filter((d) => {
      if (maxTime !== "all" && d.time > parseInt(maxTime, 10)) return false;
      if (noOvenOnly && d.oven) return false;
      // Keep recipes with all ingredients or at most one missing ingredient
      return d.missing.length <= MAX_MISSING;
    })
    .sort(
      (a, b) =>
        a.missing.length - b.missing.length ||
        (sortByTime ? a.time - b.time : 0),
    );

  renderDesserts(filtered);
}
// Render matching dessert cards and update the result counter
function renderDesserts(list) {
  const grid = document.getElementById("desserts-grid");
  const countLabel = document.getElementById("result-count");
  grid.innerHTML = "";

  const noun = list.length === 1 ? "dessert" : "desserts";
  countLabel.textContent = `${list.length} ${noun} found`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-message"><p>No matching desserts found for this selection.</p><small>Tip: Try selecting a few more basic ingredients or increasing the time limit.</small></div>`;
    return;
  }

  list.forEach((dessert) => {
    const card = document.createElement("div");
    card.className = "card";
    const ovenText = dessert.oven ? "Oven required" : "No oven";
    const ovenClass = dessert.oven ? "oven" : "no-oven";
    const servingshtml = dessert.servings
      ? `<span class="badge time">${dessert.servings}</span>`
      : "";
    const amountshtml = dessert.amounts
      ? `<div class="ingredients-list"><strong>Amounts:</strong> ${dessert.amounts.join(" | ")}</div>`
      : "";
    const missingHtml = dessert.missing.length
      ? `<div class="missing">Missing: ${dessert.missing.join(", ")}</div>`
      : `<div class="missing ok">You have everything!</div>`;
    card.innerHTML = `<div class="card-badges"><span class="badge time">${dessert.time} mins</span>${servingshtml}<span class="badge ${ovenClass}">${ovenText}</span></div><h3>${dessert.name}</h3><p class="desc">${dessert.description}</p><div class="ingredients-list"><strong>Ingredients:</strong> ${dessert.ingredients.join(", ")}</div>${missingHtml}${amountshtml}<div class="timer" data-minutes="${dessert.time}"><span class="timer-label">Timer</span><span class="timer-display" role="timer">${fmt(dessert.time * 60)}</span><button type="button" class="timer-btn" data-action="toggle">Start</button><button type="button" class="timer-btn secondary" data-action="reset">Reset</button></div><div class="steps"><strong>Quick steps:</strong> ${dessert.steps}</div>`;
    grid.appendChild(card);
  });
}

filterDesserts();

const timers = new WeakMap();
// Format remaining seconds a MM:SS
function fmt(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
// Play a short alert tone via web audio API when timer finishes
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.connect(ctx.destination);
    osc.frequency.value = 880;
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch (e) {}
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const box = btn.closest(".timer");
  const display = box.querySelector(".timer-display");
  const toggle = box.querySelector('[data-action="toggle"]');
  const total = Number(box.dataset.minutes) * 60;
  let t = timers.get(box);
  if (!t) {
    t = { left: total, id: null };
    timers.set(box, t);
  }
  const stop = () => {
    clearInterval(t.id);
    t.id = null;
    toggle.textContent = "Start";
  };

  if (btn.dataset.action === "reset") {
    stop();
    t.left = total;
    display.textContent = fmt(total);
    box.classList.remove("done");
    return;
  }
  if (t.id) return stop();
  if (t.left <= 0) t.left = total;
  const end = Date.now() + t.left * 1000;
  toggle.textContent = "Pause";
  box.classList.remove("done");
  // Poll every 250ms for smooth display updates and accurate completion
  t.id = setInterval(() => {
    t.left = Math.max(0, Math.round((end - Date.now()) / 1000));
    display.textContent = fmt(t.left);
    if (t.left === 0) {
      stop();
      box.classList.add("done");
      beep();
    }
  }, 250);
});

// Re-run filtering aoutomatically whenever any filter control changes
document
  .querySelector(".filter-box")
  .addEventListener("change", filterDesserts);
filterDesserts();
