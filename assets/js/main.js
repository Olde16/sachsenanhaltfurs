(() => {
    "use strict";
    const data = window.SAF_CONTENT || { groups: [], events: [], supporters: [] };
    const byId = (id) => document.getElementById(id);
    const make = (tag, value, parent) => {
        const node = document.createElement(tag);
        node.textContent = value || "";
        parent.append(node);
        return node;
    };
    function link(parent, url, label) {
        if (typeof url !== "string") return;
        if (!/^https:\/\//i.test(url) && !/^profiles\/[a-z0-9-]+\.html$/.test(url)) return;
        make("a", label, parent).href = url;
    }
    const theme = byId("theme");
    function applyTheme(value) {
        if (value === "dark" || value === "light") document.documentElement.dataset.theme = value;
        else delete document.documentElement.dataset.theme;
    }
    try { theme.value = localStorage.getItem("saf-theme") || "system"; } catch {}
    applyTheme(theme.value);
    theme.addEventListener("change", () => {
        applyTheme(theme.value);
        try {
            if (theme.value === "system") localStorage.removeItem("saf-theme");
            else localStorage.setItem("saf-theme", theme.value);
        } catch {}
    });
    function options(select, values) {
        [...new Set(values.filter(Boolean))].sort().forEach((value) => {
            make("option", value, select).value = value;
        });
    }
    function render(list, entries, event = false) {
        list.replaceChildren();
        if (!entries.length) make("p", "Aktuell sind keine passenden Einträge veröffentlicht.", list);
        entries.forEach((entry) => {
            const card = make("article", "", list);
            card.className = "card";
            make("h2", entry.name || entry.title, card);
            if (event) make("p", [entry.date, entry.endDate, entry.organizer, entry.age].filter(Boolean).join(" · "), card);
            make("p", [entry.category, entry.location || entry.region].filter(Boolean).join(" · "), card);
            make("p", entry.description, card);
            link(card, entry.link, "Weitere Informationen →");
        });
    }
    if (byId("group-list")) {
        const buttons = [...byId("region-map").querySelectorAll("[data-region]")];
        const regions = buttons.map((button) => button.dataset.region).filter(Boolean);
        const region = byId("region");
        const category = byId("category");
        options(region, [...regions, ...data.groups.map((g) => g.region)]);
        options(category, data.groups.map((g) => g.category));
        function refresh() {
            const matching = data.groups.filter((group) =>
                (!region.value || group.region === region.value) &&
                (!category.value || group.category === category.value));
            render(byId("group-list"), matching);
            if (!matching.length) {
                byId("group-list").firstElementChild.textContent = region.value
                    ? "Für " + region.value + " sind aktuell keine passenden Gruppen oder Projekte veröffentlicht."
                    : "Aktuell sind keine passenden Gruppen oder Projekte veröffentlicht.";
            }
            buttons.forEach((button) => {
                button.setAttribute("aria-pressed", String(button.dataset.region === region.value));
            });
        }
        buttons.forEach((button) => {
            const name = button.dataset.region;
            const count = data.groups.filter((group) => !name || group.region === name).length;
            const label = make("small", count + (count === 1 ? " Eintrag" : " Einträge"), button);
            label.className = "region-count";
            button.disabled = false;
            button.addEventListener("click", () => {
                region.value = name;
                refresh();
            });
        });
        region.addEventListener("change", refresh);
        category.addEventListener("change", refresh);
        refresh();
    }
    if (byId("event-list")) {
        const month = byId("month");
        const category = byId("event-category");
        const today = new Date();
        const cutoff = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 14);
        const events = data.events.filter((e) => new Date((e.endDate || e.date) + "T23:59:59") >= cutoff)
            .sort((a, b) => a.date.localeCompare(b.date));
        month.value = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0");
        options(category, events.map((e) => e.category));
        function refresh() {
            const filtered = events.filter((e) => !category.value || e.category === category.value);
            const selected = filtered.filter((e) => !month.value || (e.date.slice(0, 7) <= month.value && (e.endDate || e.date).slice(0, 7) >= month.value));
            render(byId("event-list"), selected, true);
            const calendar = byId("calendar");
            calendar.replaceChildren();
            if (!month.value) return;
            const [year, m] = month.value.split("-").map(Number);
            const grid = make("div", "", calendar);
            grid.className = "calendar";
            ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].forEach((d) => make("strong", d, grid));
            for (let i = 0; i < (new Date(year, m - 1, 1).getDay() + 6) % 7; i++) make("span", "", grid);
            for (let day = 1; day <= new Date(year, m, 0).getDate(); day++) {
                const cell = make("span", String(day), grid);
                const date = month.value + "-" + String(day).padStart(2, "0");
                if (selected.some((e) => e.date <= date && (e.endDate || e.date) >= date)) {
                    cell.className = "marked";
                    cell.setAttribute("aria-label", day + ": Veranstaltung");
                }
            }
        }
        month.addEventListener("change", refresh);
        category.addEventListener("change", refresh);
        refresh();
    }
    if (byId("supporters") && data.supporters.length) {
        byId("supporters").hidden = false;
        data.supporters.forEach((s) => {
            const card = make("article", "", byId("supporter-list"));
            card.className = "card";
            make("h3", s.name, card);
            link(card, s.link, "Website");
        });
    }
})();
