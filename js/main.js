/**
 * Fresh Cane Juicery — Boutique Café Menu Board, Navigation & Contact Form
 */

(function () {
  "use strict";

  const CONTACT_ENDPOINT = "https://formsubmit.co/ajax/sugarcanejuicery@gmail.com";

  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Render Editorial Signatures & Boutique Café Menu Board
  const menuData = window.FCJ_MENU;
  if (menuData && Array.isArray(menuData.categories)) {
    renderSignatures(menuData.categories);
    initMenuBoard(menuData.categories);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function renderSignatures(categories) {
    const grid = document.getElementById("signatures-grid");
    if (!grid) return;

    // Pick 4 visually iconic, diverse house signatures (no delivery-app prices or badges)
    const desiredOrder = ["Classic Cane", "BeetIt", "Summer Sunshine", "Cane 'N' Beet"];
    const allItems = [];
    categories.forEach((cat) => {
      cat.items.forEach((item) => {
        if (item.image) {
          allItems.push({ ...item, categoryName: cat.name });
        }
      });
    });

    const picks = desiredOrder
      .map((name) => allItems.find((item) => item.name === name))
      .filter(Boolean);

    grid.innerHTML = picks
      .map(
        (item) => `
      <figure class="signature-card">
        <div class="signature-photo">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.name)} — ${escapeHtml(item.description)}"
            loading="lazy"
            decoding="async"
          >
        </div>
        <figcaption class="signature-caption">
          <span class="signature-cat">${escapeHtml(item.categoryName)}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </figcaption>
      </figure>`
      )
      .join("");
  }

  function initMenuBoard(categories) {
    const tabsEl = document.getElementById("category-tabs");
    const containerEl = document.getElementById("menu-container");
    const searchInput = document.getElementById("menu-search");
    if (!tabsEl || !containerEl) return;

    let activeCategory = "all";
    let searchQuery = "";

    const tabList = [
      { id: "all", name: "Full Menu" },
      ...categories.map((c) => ({ id: c.id, name: c.name }))
    ];

    tabsEl.innerHTML = tabList
      .map(
        (tab) => `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        data-category="${escapeHtml(tab.id)}"
        aria-selected="${tab.id === activeCategory ? "true" : "false"}"
      >
        ${escapeHtml(tab.name)}
      </button>`
      )
      .join("");

    function selectCategory(catId) {
      activeCategory = catId;
      tabsEl.querySelectorAll(".tab-btn").forEach((el) => {
        el.setAttribute("aria-selected", String(el.dataset.category === catId));
      });
      renderSheets();
    }

    tabsEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".tab-btn");
      if (!btn) return;
      selectCategory(btn.dataset.category);
    });

    // Clicking a photo tile jumps to #menu and activates that category tab
    document.querySelectorAll("[data-jump-category]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const targetCat = tile.dataset.jumpCategory;
        if (targetCat) {
          selectCategory(targetCat);
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value.trim().toLowerCase();
        renderSheets();
      });
    }

    function matchesSearch(item, categoryName) {
      if (!searchQuery) return true;
      const haystack = `${item.name} ${item.description || ""} ${categoryName}`.toLowerCase();
      return haystack.includes(searchQuery);
    }

    function renderPricingHeader(sizes, isGelato) {
      if (!Array.isArray(sizes) || sizes.length === 0) return "";
      if (isGelato) {
        return `
          <div class="gelato-price-badges" aria-label="Gelato sizes and prices">
            ${sizes
              .map(
                (s, idx) => `
              <div class="gelato-badge gelato-badge-${idx}">
                <span>${escapeHtml(s.label)}</span>
                <strong>${escapeHtml(s.price)}</strong>
              </div>`
              )
              .join("")}
          </div>`;
      }

      return `
        <div class="sheet-pricing" aria-label="Sizes and prices">
          ${sizes
            .map(
              (s) =>
                `<span class="sheet-price-tier"><span class="tier-size">${escapeHtml(s.label)}</span> <strong class="tier-amount">${escapeHtml(s.price)}</strong></span>`
            )
            .join('<span class="tier-sep" aria-hidden="true">&middot;</span>')}
        </div>`;
    }

    function renderCuratedPhotos(items) {
      // Pick up to 3 high-res square photos (skip narrow 228px banners) to give editorial visual warmth
      const photos = items
        .filter((item) => item.image && item.image.includes("height=1200"))
        .slice(0, 3);

      if (photos.length === 0) return "";

      return `
        <div class="sheet-gallery" aria-hidden="true">
          ${photos
            .map(
              (item) => `
            <div class="sheet-gallery-thumb">
              <img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async">
              <span>${escapeHtml(item.name)}</span>
            </div>`
            )
            .join("")}
        </div>`;
    }

    function renderSheets() {
      const sheets = [];

      categories.forEach((cat) => {
        if (activeCategory !== "all" && cat.id !== activeCategory) return;
        const filtered = cat.items.filter((item) => matchesSearch(item, cat.name));
        if (filtered.length > 0) {
          sheets.push({
            ...cat,
            items: filtered
          });
        }
      });

      if (sheets.length === 0) {
        containerEl.innerHTML = `
          <div class="menu-empty">
            <p>No menu items matched "<strong>${escapeHtml(searchQuery)}</strong>". Try searching for <em>cane</em>, <em>mango</em>, <em>protein</em>, or <em>pistachio</em>.</p>
          </div>`;
        return;
      }

      containerEl.innerHTML = sheets
        .map((sheet) => {
          const isGelato = sheet.layout === "flavors";
          const galleryHtml = isGelato ? "" : renderCuratedPhotos(sheet.items);

          const bodyHtml = isGelato
            ? `<div class="gelato-palette">
                ${sheet.items
                  .map(
                    (item) => `
                  <div class="gelato-flavor-row">
                    <span class="gelato-dot" style="background:${escapeHtml(item.color || "#008743")}" aria-hidden="true"></span>
                    <div class="gelato-flavor-text">
                      <h4>${escapeHtml(item.name)}</h4>
                      ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>`
            : `<ul class="tasting-list">
                ${sheet.items
                  .map(
                    (item) => `
                  <li class="tasting-item">
                    <div class="tasting-item-head">
                      <h4>${escapeHtml(item.name)}</h4>
                      ${item.popular ? '<span class="house-fav">House Favorite</span>' : ""}
                    </div>
                    ${item.description ? `<p class="tasting-item-desc">${escapeHtml(item.description)}</p>` : ""}
                  </li>`
                  )
                  .join("")}
              </ul>`;

          return `
        <article class="menu-sheet ${isGelato ? "menu-sheet-gelato" : ""}">
          <header class="menu-sheet-header">
            <div class="menu-sheet-title">
              <h3>${escapeHtml(sheet.name)}</h3>
              ${sheet.note ? `<p class="menu-sheet-note">${escapeHtml(sheet.note)}</p>` : ""}
            </div>
            ${renderPricingHeader(sheet.sizes, isGelato)}
          </header>
          <div class="menu-sheet-body ${galleryHtml ? "has-gallery" : ""}">
            ${bodyHtml}
            ${galleryHtml}
          </div>
        </article>`;
        })
        .join("");
    }

    renderSheets();
  }

  // Contact Form Submission (Static-site email delivery via FormSubmit)
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit");
  const statusEl = document.getElementById("form-status");

  if (contactForm && submitBtn && statusEl) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const formData = new FormData(contactForm);
      if (formData.get("_honey")) return;

      // Remove empty honeypot and add FormSubmit metadata fields
      formData.delete("_honey");
      formData.append(
        "_subject",
        `Fresh Cane Juicery Website: ${formData.get("topic") || "New Inquiry"}`
      );
      formData.append("_template", "table");
      formData.append("_captcha", "false");
      formData.append("_replyto", String(formData.get("email") || ""));

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: formData,
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        let data = {};
        try {
          data = await response.json();
        } catch (_parseErr) {
          // Non-JSON response
        }

        if (!response.ok || data.success === "false" || data.success === false) {
          throw new Error(data.message || `HTTP ${response.status}`);
        }

        contactForm.reset();
        statusEl.className = "form-status is-success";
        statusEl.textContent =
          "Thank you! Your message has been sent to Fresh Cane Juicery. We'll get back to you soon.";
      } catch (error) {
        clearTimeout(timeoutId);
        statusEl.className = "form-status is-error";
        const detail =
          error && error.name === "AbortError"
            ? "The request timed out. "
            : error && error.message && error.message.toLowerCase().includes("activat")
              ? "FormSubmit sent a one-time activation email to sugarcanejuicery@gmail.com — please click Activate there, then try again. "
              : "";
        statusEl.innerHTML =
          `${escapeHtml(detail)}We couldn't send your message automatically right now. Please email us directly at <a href="mailto:sugarcanejuicery@gmail.com">sugarcanejuicery@gmail.com</a>.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }
})();
