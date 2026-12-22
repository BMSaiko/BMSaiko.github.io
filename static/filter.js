const filters = document.getElementById("filters");
const entries = [...document.querySelectorAll(".index li")];
const tagsOf = (entry) => entry.dataset.stack.split("·").map((tag) => tag.trim().replace(/ \d+$/, ""));
const counts = new Map();
entries.flatMap((entry) => [...new Set(tagsOf(entry))]).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
const select = (tag, pressed) => {
  entries.forEach((entry) => (entry.hidden = tag !== null && !tagsOf(entry).includes(tag)));
  filters.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button === pressed)));
};
const add = (label, tag) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-pressed", String(tag === null));
  button.addEventListener("click", () => select(tag, button));
  filters.append(button);
};
add(filters.dataset.all, null);
[...counts].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]).forEach(([tag]) => add(tag, tag));
