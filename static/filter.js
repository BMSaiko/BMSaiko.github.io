const entries = [...document.querySelectorAll(".index li")];
const groups = [...document.querySelectorAll(".filters")];
const buttons = [];
const tagsOf = (entry, field) => entry.dataset[field].split("·").map((tag) => tag.trim().replace(/ \d+$/, ""));
const select = (field, tag) => {
  entries.forEach((entry) => (entry.hidden = tag !== null && !tagsOf(entry, field).includes(tag)));
  buttons.forEach((item) => item.button.setAttribute("aria-pressed", String(item.tag === tag && (tag === null || item.field === field))));
};
const add = (group, field, label, tag) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-pressed", String(tag === null));
  button.addEventListener("click", () => select(field, button.getAttribute("aria-pressed") === "true" ? null : tag));
  buttons.push({ button, field, tag });
  group.append(button);
};
groups.forEach((group) => {
  const field = group.dataset.field;
  const counts = new Map();
  entries.flatMap((entry) => [...new Set(tagsOf(entry, field))]).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
  if (group.dataset.all) add(group, field, group.dataset.all, null);
  [...counts].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]).forEach(([tag]) => add(group, field, tag, tag));
});
