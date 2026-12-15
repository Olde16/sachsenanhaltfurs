/*
 * HAUPTSKRIPT
 * ===========
 * Kümmert sich um Navigation und zeigt die Daten aus content.js an.
 * Die eigentlichen Inhalte werden in assets/js/content.js gepflegt.
 */

(() => {
    "use strict";

    // --------------------------------------------------
    // MOBILE NAVIGATION
    // --------------------------------------------------

    function setupMobileNavigation() {
        const toggle = document.querySelector(".nav-toggle");
        const navigation = document.querySelector("#primary-nav");

        if (!toggle || !navigation) {
            return;
        }

        toggle.addEventListener("click", () => {
            const isOpen = toggle.getAttribute("aria-expanded") !== "true";

            toggle.setAttribute("aria-expanded", String(isOpen));
            navigation.classList.toggle("is-open", isOpen);
        });

        navigation.addEventListener("click", (event) => {
            if (!event.target.closest("a")) {
                return;
            }

            toggle.setAttribute("aria-expanded", "false");
            navigation.classList.remove("is-open");
        });
    }

    // --------------------------------------------------
    // ALLGEMEINE HILFSFUNKTIONEN
    // --------------------------------------------------

    function escapeHtml(value = "") {
        return String(value).replace(/[&<>"']/g, (character) => {
            const replacements = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return replacements[character];
        });
    }

    function safeUrl(value = "") {
        const url = String(value).trim();

        if (/^https?:\/\//i.test(url) || /^mailto:/i.test(url)) {
            return escapeHtml(url);
        }

        return "";
    }

    function formatDate(dateString) {
        if (!dateString) {
            return "";
        }

        const date = new Date(dateString + "T12:00:00");

        if (Number.isNaN(date.getTime())) {
            return escapeHtml(dateString);
        }

        return new Intl.DateTimeFormat("de-DE", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).format(date);
    }

    function getContent() {
        return window.SAF_CONTENT || {
            groups: [],
            events: [],
            regions: [],
            contact: {}
        };
    }

    // --------------------------------------------------
    // GRUPPEN UND PROJEKTE
    // --------------------------------------------------

    function renderGroups() {
        const container = document.querySelector("#group-list");

        if (!container) {
            return;
        }

        const groups = getContent().groups || [];

        if (groups.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">✿</span>
                    <h2>Hier ist noch Platz für eure Gruppe.</h2>
                    <p>Trage Gruppen und Projekte in der Datei
                    <code>assets/js/content.js</code> ein.</p>
                    <a class="button button-primary" href="mitmachen.html">
                        So funktioniert's <span>→</span>
                    </a>
                </div>
            `;
            return;
        }

        container.innerHTML = groups.map((group) => {
            const link = safeUrl(group.link);
            const linkMarkup = link
                ? `<a class="text-link" href="${link}" target="_blank" rel="noopener noreferrer">Website öffnen ↗</a>`
                : "";

            return `
                <article class="data-card">
                    <span class="data-card-category">${escapeHtml(group.category || "Community")}</span>
                    <h2>${escapeHtml(group.name || "Ohne Namen")}</h2>
                    <p class="data-card-location">⌖ ${escapeHtml(group.location || "Sachsen-Anhalt")}</p>
                    <p>${escapeHtml(group.description || "")}</p>
                    ${linkMarkup}
                </article>
            `;
        }).join("");
    }

    // --------------------------------------------------
    // VERANSTALTUNGEN
    // --------------------------------------------------

    function renderEvents() {
        const container = document.querySelector("#event-list");

        if (!container) {
            return;
        }

        const events = getContent().events || [];

        if (events.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">✧</span>
                    <h2>Aktuell sind keine Termine eingetragen.</h2>
                    <p>Neue Veranstaltungen kannst du in
                    <code>assets/js/content.js</code> ergänzen.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = events.map((event) => {
            const link = safeUrl(event.link);
            const linkMarkup = link
                ? `<a class="text-link" href="${link}" target="_blank" rel="noopener noreferrer">Details ansehen ↗</a>`
                : "";

            return `
                <article class="data-card event-card">
                    <span class="data-card-category">${escapeHtml(formatDate(event.date) || "Termin")}</span>
                    <h2>${escapeHtml(event.title || "Veranstaltung")}</h2>
                    <p class="data-card-location">⌖ ${escapeHtml(event.location || "Sachsen-Anhalt")}</p>
                    <p>${escapeHtml(event.description || "")}</p>
                    ${linkMarkup}
                </article>
            `;
        }).join("");
    }

    // --------------------------------------------------
    // REGIONEN
    // --------------------------------------------------

    function renderRegions() {
        const container = document.querySelector("#region-list");

        if (!container) {
            return;
        }

        const regions = getContent().regions || [];

        container.innerHTML = regions.map((region) => {
            const color = ["blue", "pink", "green", "yellow", "lilac", "peach"]
                .includes(region.color) ? region.color : "blue";

            return `
                <article class="region-card region-${color}">
                    <span>${escapeHtml(region.subtitle || "Sachsen-Anhalt")}</span>
                    <h2>${escapeHtml(region.name || "Region")}</h2>
                    <p>${escapeHtml(region.description || "")}</p>
                    <a href="gruppen.html">Gruppen entdecken ↗</a>
                </article>
            `;
        }).join("");
    }

    // --------------------------------------------------
    // KONTAKT
    // --------------------------------------------------

    function renderContact() {
        const container = document.querySelector("#contact-email");

        if (!container) {
            return;
        }

        const email = String(getContent().contact?.email || "").trim();

        if (!email) {
            container.textContent = "E-Mail-Adresse wird ergänzt.";
            return;
        }

        const link = document.createElement("a");
        link.href = "mailto:" + email;
        link.textContent = email;

        container.replaceChildren(link);
    }

    // --------------------------------------------------
    // FOOTER UND START
    // --------------------------------------------------

    function updateCopyrightYear() {
        document.querySelectorAll("[data-year]").forEach((element) => {
            element.textContent = String(new Date().getFullYear());
        });
    }

    function markCurrentNavigationItem() {
        const currentPage = location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll(".main-nav a").forEach((link) => {
            if (link.getAttribute("href") === currentPage) {
                link.setAttribute("aria-current", "page");
            }
        });
    }

    function init() {
        setupMobileNavigation();
        markCurrentNavigationItem();
        updateCopyrightYear();

        renderGroups();
        renderEvents();
        renderRegions();
        renderContact();
    }

    document.addEventListener("DOMContentLoaded", init);
})();
