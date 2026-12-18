// ===== Wiki Renderer =====
// Charge les catégories et items depuis les JSON, affiche la grille filtrée.
// Chaque page mod appelle : initWiki('acatar')

(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }

  function renderTableText(value) {
    const text = String(value || '');
    const linkPattern = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;
    let markup = '';
    let previousIndex = 0;
    let match;

    while ((match = linkPattern.exec(text))) {
      markup += escapeHtml(text.slice(previousIndex, match.index)).replace(/\r?\n/g, '<br>');
      markup += '<a href="#" class="wiki-link" data-wiki-id="' +
        escapeAttribute(match[1].trim()) + '">' + escapeHtml(match[2].trim()) + '</a>';
      previousIndex = linkPattern.lastIndex;
    }

    return markup + escapeHtml(text.slice(previousIndex)).replace(/\r?\n/g, '<br>');
  }

  function getLocalizedText(object, key, lang) {
    if (!object) return '';
    const value = object[key];
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    if (value && typeof value === 'object') {
      const language = String(lang || 'en').toLowerCase().replace('_', '-');
      return value[language] || value[language.split('-')[0]] || value.en || value.fr || '';
    }
    const legacyLanguage = lang === 'fr' ? 'fr' : 'en';
    const legacyKey = key === 'description' ? 'desc' : key;
    return object[legacyKey + '_' + legacyLanguage] || object[legacyKey + '_en'] || object[legacyKey + '_fr'] || '';
  }

  function formatLocalizedDate(value, lang) {
    const rawValue = String(value || '');
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawValue);
    if (!match) return rawValue;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
      return rawValue;
    }

    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  }

  function renderWikiLinks(content) {
    return String(content || '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a class="wiki-link" data-wiki-id="$1">$2</a>');
  }

  function normalizeImageEntry(image, fallbackAlt) {
    if (typeof image === 'string') {
      return { src: image, alt: fallbackAlt };
    }
    if (image && typeof image === 'object') {
      return image;
    }
    return null;
  }

  function getImageFrames(image, fallbackAlt) {
    const entry = normalizeImageEntry(image, fallbackAlt);
    if (!entry) return null;
    const frameList = entry.frames || entry.images;
    if (Array.isArray(frameList) && frameList.length > 1) {
      return frameList.map(frame => normalizeImageEntry(frame, fallbackAlt));
    }
    return null;
  }

  function getSpriteConfig(image) {
    const entry = normalizeImageEntry(image, '');
    if (!entry) return null;
    const frameCount = parseInt(entry.frameCount || entry.framesCount || entry.count || entry.frameTotal || 0, 10);
    const frameWidth = parseInt(entry.frameWidth || entry.width || 0, 10);
    const frameHeight = parseInt(entry.frameHeight || entry.height || 0, 10);
    const frameColumns = parseInt(entry.frameColumns || entry.columns || entry.framesPerRow || entry.framePerRow || 0, 10);
    const frameRows = parseInt(entry.frameRows || entry.rows || 0, 10);
    if (frameCount > 1 && frameWidth > 0 && frameHeight > 0) {
      const resolvedColumns = frameColumns > 0 ? frameColumns : 1;
      const resolvedRows = frameRows > 0 ? frameRows : Math.ceil(frameCount / resolvedColumns);
      return {
        frameCount: frameCount,
        frameWidth: frameWidth,
        frameHeight: frameHeight,
        frameColumns: resolvedColumns,
        frameRows: resolvedRows,
        interval: parseInt(entry.interval || entry.delay || 1200, 10),
        autoplay: entry.autoplay !== false
      };
    }
    return null;
  }

  function getImageSource(image, imgBase) {
    const entry = normalizeImageEntry(image, '');
    if (!entry) return null;
    const src = entry.src || entry.image || entry.url;
    if (!src) return null;
    if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:')) return src;
    return imgBase + src;
  }

  function getImageAlt(image, fallbackAlt) {
    const entry = normalizeImageEntry(image, fallbackAlt);
    if (!entry) return fallbackAlt;
    return entry.alt || entry.title || fallbackAlt;
  }

  function getImageCaption(image, lang) {
    const entry = normalizeImageEntry(image, '');
    if (!entry || typeof entry !== 'object') return '';
    if (lang === 'fr') return entry.caption_fr || entry.caption || '';
    return entry.caption_en || entry.caption || '';
  }

  function createImageNode(image, imgBase, fallbackAlt, lang) {
    const entry = normalizeImageEntry(image, fallbackAlt);
    if (!entry) return null;

    const frames = getImageFrames(entry, fallbackAlt);
    if (frames) {
      const wrapper = document.createElement('div');
      wrapper.className = 'wiki-image-switcher';
      const stage = document.createElement('div');
      stage.className = 'wiki-image-switcher-stage';
      const img = document.createElement('img');
      img.className = 'wiki-image-switcher-image';
      img.loading = 'lazy';
      img.decoding = 'async';
      stage.appendChild(img);
      wrapper.appendChild(stage);

      let currentIndex = 0;
      function update(index) {
        currentIndex = (index + frames.length) % frames.length;
        const frame = frames[currentIndex];
        const src = getImageSource(frame, imgBase);
        if (src) img.src = src;
        img.alt = getImageAlt(frame, fallbackAlt);
      }

      const interval = Number(entry.interval || entry.delay || 2000);
      const autoPlay = entry.autoplay !== false;
      if (autoPlay && Number.isFinite(interval) && interval > 0) {
        window.setInterval(function () {
          update(currentIndex + 1);
        }, interval);
      }

      update(0);
      return wrapper;
    }

    const sprite = getSpriteConfig(entry);
    if (sprite) {
      const wrapper = document.createElement('div');
      wrapper.className = 'wiki-image-switcher wiki-sprite-wrapper';
      const stage = document.createElement('div');
      stage.className = 'wiki-image-switcher-stage wiki-sprite-stage';
      const canvas = document.createElement('canvas');
      canvas.className = 'wiki-sprite-canvas';
      canvas.width = sprite.frameWidth;
      canvas.height = sprite.frameHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.imageSmoothingEnabled = false;
      stage.appendChild(canvas);
      wrapper.appendChild(stage);

      const src = getImageSource(entry, imgBase);
      const spriteImage = new Image();
      spriteImage.onload = function () {
        update(0);
      };
      if (src) spriteImage.src = src;

      let currentIndex = 0;
      function update(index) {
        currentIndex = (index + sprite.frameCount) % sprite.frameCount;
        const col = currentIndex % sprite.frameColumns;
        const row = Math.floor(currentIndex / sprite.frameColumns);
        if (!ctx || !spriteImage.complete) return;
        ctx.clearRect(0, 0, sprite.frameWidth, sprite.frameHeight);
        ctx.drawImage(spriteImage, col * sprite.frameWidth, row * sprite.frameHeight, sprite.frameWidth, sprite.frameHeight, 0, 0, sprite.frameWidth, sprite.frameHeight);
      }

      if (sprite.autoplay && Number.isFinite(sprite.interval) && sprite.interval > 0) {
        window.setInterval(function () {
          update(currentIndex + 1);
        }, sprite.interval);
      }

      return wrapper;
    }

    const img = document.createElement('img');
    const src = getImageSource(entry, imgBase);
    if (src) img.src = src;
    img.alt = getImageAlt(entry, fallbackAlt);
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function buildModalImageHtml(image, imgBase, fallbackAlt, lang) {
    const entry = normalizeImageEntry(image, fallbackAlt);
    if (!entry) return '';

    const frames = getImageFrames(entry, fallbackAlt);
    if (frames) {
      const frameData = frames.map(frame => ({
        src: getImageSource(frame, imgBase) || '',
        alt: getImageAlt(frame, fallbackAlt),
        caption: getImageCaption(frame, lang)
      }));
      const caption = getImageCaption(entry, lang);
      const interval = Number(entry.interval || entry.delay || 2000);
      let html = '<div class="wiki-image-switcher" data-image-switcher data-image-mode="frames" data-image-frames="' + escapeAttribute(JSON.stringify(frameData)) + '" data-image-interval="' + escapeAttribute(String(interval)) + '" data-image-autoplay="' + (entry.autoplay !== false ? 'true' : 'false') + '">';
      html += '<div class="wiki-image-switcher-stage">';
      html += '<img class="wiki-image-switcher-image" src="' + escapeAttribute(frameData[0].src) + '" alt="' + escapeAttribute(frameData[0].alt) + '">';
      html += '</div>';
      if (caption) html += '<div class="wiki-image-switcher-caption">' + escapeHtml(caption) + '</div>';
      html += '</div>';
      return html;
    }

    const sprite = getSpriteConfig(entry);
    if (sprite) {
      const src = getImageSource(entry, imgBase);
      const caption = getImageCaption(entry, lang);
      let html = '<div class="wiki-image-switcher wiki-sprite-wrapper" data-image-switcher data-image-mode="sprite" data-image-src="' + escapeAttribute(src || '') + '" data-image-frame-width="' + escapeAttribute(String(sprite.frameWidth)) + '" data-image-frame-height="' + escapeAttribute(String(sprite.frameHeight)) + '" data-image-frame-count="' + escapeAttribute(String(sprite.frameCount)) + '" data-image-frame-columns="' + escapeAttribute(String(sprite.frameColumns)) + '" data-image-frame-rows="' + escapeAttribute(String(sprite.frameRows)) + '" data-image-interval="' + escapeAttribute(String(sprite.interval)) + '" data-image-autoplay="' + (sprite.autoplay ? 'true' : 'false') + '">';
      html += '<div class="wiki-image-switcher-stage wiki-sprite-stage">';
      html += '<canvas class="wiki-sprite-canvas"></canvas>';
      html += '</div>';
      if (caption) html += '<div class="wiki-image-switcher-caption">' + escapeHtml(caption) + '</div>';
      html += '</div>';
      return html;
    }

    const src = getImageSource(entry, imgBase);
    if (!src) return '';

    const caption = getImageCaption(entry, lang);
    let html = '<figure class="wiki-modal-img-figure">';
    html += '<img src="' + escapeAttribute(src) + '" alt="' + escapeAttribute(getImageAlt(entry, fallbackAlt)) + '">';
    if (caption) html += '<figcaption>' + escapeHtml(caption) + '</figcaption>';
    html += '</figure>';
    return html;
  }

  function bindImageSwitchers(container) {
    const root = container || document;
    root.querySelectorAll('.wiki-image-switcher[data-image-switcher]').forEach(function (switcher) {
      if (switcher.getAttribute('data-bound') === 'true') return;
      switcher.setAttribute('data-bound', 'true');
      const mode = switcher.getAttribute('data-image-mode') || 'frames';
      if (mode === 'sprite') {
        const canvas = switcher.querySelector('.wiki-sprite-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const frameWidth = parseInt(switcher.getAttribute('data-image-frame-width') || '0', 10);
        const frameHeight = parseInt(switcher.getAttribute('data-image-frame-height') || '0', 10);
        const frameCount = parseInt(switcher.getAttribute('data-image-frame-count') || '0', 10);
        const frameColumns = parseInt(switcher.getAttribute('data-image-frame-columns') || '0', 10);
        const frameRows = parseInt(switcher.getAttribute('data-image-frame-rows') || '0', 10);
        const interval = parseInt(switcher.getAttribute('data-image-interval') || '1200', 10);
        const autoPlay = switcher.getAttribute('data-image-autoplay') !== 'false';
        const src = switcher.getAttribute('data-image-src') || '';
        if (frameCount <= 1 || frameWidth <= 0 || frameHeight <= 0) return;
        canvas.width = frameWidth;
        canvas.height = frameHeight;
        ctx.imageSmoothingEnabled = false;
        let currentIndex = 0;
        const spriteImage = new Image();
        spriteImage.onload = function () {
          update(0);
        };
        if (src) spriteImage.src = src;
        function update(index) {
          currentIndex = (index + frameCount) % frameCount;
          const columns = frameColumns > 0 ? frameColumns : 1;
          const rows = frameRows > 0 ? frameRows : Math.ceil(frameCount / columns);
          const col = currentIndex % columns;
          const row = Math.floor(currentIndex / columns);
          if (!spriteImage.complete || row >= rows) return;
          ctx.clearRect(0, 0, frameWidth, frameHeight);
          ctx.drawImage(spriteImage, col * frameWidth, row * frameHeight, frameWidth, frameHeight, 0, 0, frameWidth, frameHeight);
        }
        if (autoPlay && Number.isFinite(interval) && interval > 0) {
          window.setInterval(function () {
            update(currentIndex + 1);
          }, interval);
        }
        return;
      }

      const framesData = [];
      try {
        const rawData = switcher.getAttribute('data-image-frames') || '[]';
        const parsed = JSON.parse(rawData);
        if (Array.isArray(parsed)) framesData.push(...parsed);
      } catch (e) {
        // ignore malformed image data
      }

      if (framesData.length <= 1) return;

      const img = switcher.querySelector('.wiki-image-switcher-image');
      if (!img) return;

      let currentIndex = 0;
      function update(index) {
        currentIndex = (index + framesData.length) % framesData.length;
        const frame = framesData[currentIndex] || {};
        if (frame.src) img.src = frame.src;
        img.alt = frame.alt || '';
      }

      const interval = parseInt(switcher.getAttribute('data-image-interval') || '2000', 10);
      const autoPlay = switcher.getAttribute('data-image-autoplay') !== 'false';
      if (autoPlay && Number.isFinite(interval) && interval > 0) {
        window.setInterval(function () {
          update(currentIndex + 1);
        }, interval);
      }

      update(0);
    });
  }

  let activeWikiLanguageHandler = null;
  let activeWikiHashHandler = null;
  let activeWikiV2Dialog = null;

  document.addEventListener('click', event => {
    document.querySelectorAll('.wiki-cat-dropdown[open]').forEach(dropdown => {
      if (!dropdown.contains(event.target)) dropdown.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.wiki-cat-dropdown[open]').forEach(dropdown => {
      dropdown.open = false;
      const summary = dropdown.querySelector('summary');
      if (summary) summary.focus();
    });
  });

  async function initWiki(modId) {
    const container = document.getElementById('wikiContainer');
    if (!container) return;

    const loading = document.createElement('div');
    loading.className = 'wiki-loading';
    loading.setAttribute('role', 'status');
    loading.setAttribute('aria-live', 'polite');
    const loadingSpinner = document.createElement('span');
    loadingSpinner.className = 'wiki-loading-spinner';
    loadingSpinner.setAttribute('aria-hidden', 'true');
    const loadingLabel = document.createElement('span');
    loadingLabel.className = 'wiki-loading-label';
    loading.append(loadingSpinner, loadingLabel);
    container.replaceChildren(loading);

    if (typeof i18n !== 'undefined') await i18n.ready;

    const lang = typeof i18n !== 'undefined' ? i18n.contentLang : 'en';
    loadingLabel.textContent = (typeof i18n !== 'undefined') ? i18n.get('wiki.loading') : 'Loading cards…';
    const depth = parseInt(document.querySelector('meta[name="page-depth"]')?.content || '0');
    const basePath = '../'.repeat(depth) + 'pages/wiki/' + modId + '/';
    const imgBasePath = '../'.repeat(depth) + 'pages/images/wiki/' + modId + '/';

    // 1. Load categories
    let categories;
    try {
      const res = await fetch(basePath + 'categories.json');
      categories = await res.json();
    } catch (e) {
      window.location.href = '../'.repeat(depth) + '404.html';
      return;
    }

    function getCategoryLabel(category) {
      const currentLanguage = typeof i18n !== 'undefined' ? i18n.currentLang : lang;
      const languageKey = currentLanguage === 'pt-br'
        ? 'pt_br'
        : currentLanguage === 'gb'
          ? 'en'
          : currentLanguage;
      return category['label_' + languageKey] || category.label_en || category.label_fr || category.id;
    }

    // 2. Load all items from all category files
    const allItems = [];
    const categoryMap = {};

    const itemResults = await Promise.all(categories.map(async cat => {
      if (cat.id === 'all' || !cat.file) return { categoryId: cat.id, items: [] };
      try {
        const res = await fetch(basePath + cat.file);
        const items = await res.json();
        return { categoryId: cat.id, items };
      } catch (e) {
        return { categoryId: cat.id, items: [] };
      }
    }));

    itemResults.forEach(({ categoryId, items }) => {
      categoryMap[categoryId] = items;
      items.forEach(item => {
        item._category = categoryId;
        allItems.push(item);
      });
    });

    // 3. Build UI
    let activeCategory = 'all';
    let searchQuery = '';

    // Build HTML structure
    container.innerHTML = '';

    // Sidebar (PC) / horizontal bar (mobile)
    const sidebar = document.createElement('div');
    sidebar.className = 'wiki-sidebar';

    // Search
    const searchBox = document.createElement('input');
    searchBox.type = 'text';
    searchBox.className = 'wiki-search';
    searchBox.placeholder = i18n.get('wiki.search');
    searchBox.autocomplete = 'off';
    sidebar.appendChild(searchBox);

    // Category buttons (PC)
    const catList = document.createElement('div');
    catList.className = 'wiki-categories';
    const catDropdown = document.createElement('details');
    catDropdown.className = 'patch-filter-dropdown wiki-cat-dropdown';
    const catSummary = document.createElement('summary');
    catSummary.className = 'patch-filter';
    const catOptions = document.createElement('div');
    catOptions.className = 'patch-filter-dropdown-options';
    catOptions.setAttribute('role', 'group');

    function selectCategory(categoryId) {
      activeCategory = categoryId;
      catList.querySelectorAll('.wiki-cat-btn').forEach(button => {
        button.classList.toggle('active', button.dataset.catId === categoryId);
      });
      const options = Array.from(catOptions.querySelectorAll('button[data-value]'));
      const selectedOption = options.find(button => button.dataset.value === categoryId);
      options.forEach(button => {
        button.setAttribute('aria-pressed', button.dataset.value === categoryId ? 'true' : 'false');
      });
      if (selectedOption) catSummary.textContent = selectedOption.textContent;
      catDropdown.open = false;
      renderGrid();
    }

    categories.forEach(cat => {
      const label = getCategoryLabel(cat);
      const count = cat.id === 'all' ? allItems.length : (categoryMap[cat.id] ? categoryMap[cat.id].length : 0);

      const btn = document.createElement('button');
      btn.className = 'wiki-cat-btn' + (cat.id === 'all' ? ' active' : '');
      btn.dataset.catId = cat.id;
      btn.innerHTML = cat.icon + ' ' + label;

      if (cat.id === 'all' || categoryMap[cat.id]) {
        btn.innerHTML += ' <span class="wiki-cat-count">' + count + '</span>';
      }

      btn.addEventListener('click', () => {
        selectCategory(cat.id);
      });
      catList.appendChild(btn);

      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'patch-single-select-option';
      option.dataset.value = cat.id;
      option.textContent = cat.icon + ' ' + label + ' (' + count + ')';
      option.setAttribute('aria-pressed', cat.id === activeCategory ? 'true' : 'false');
      catOptions.appendChild(option);
    });

    catSummary.textContent = catOptions.querySelector('button[data-value="all"]').textContent;
    catDropdown.append(catSummary, catOptions);
    catOptions.addEventListener('click', event => {
      const option = event.target.closest('button[data-value]');
      if (option) selectCategory(option.dataset.value);
    });

    sidebar.append(catList, catDropdown);
    container.appendChild(sidebar);

    // Main content area
    const mainArea = document.createElement('div');
    mainArea.className = 'wiki-main';

    // Grid
    const grid = document.createElement('div');
    grid.className = 'wiki-grid';
    mainArea.appendChild(grid);

    // Empty state
    const emptyState = document.createElement('p');
    emptyState.className = 'wiki-empty';
    emptyState.style.display = 'none';
    emptyState.textContent = i18n.get('wiki.empty');
    mainArea.appendChild(emptyState);

    container.appendChild(mainArea);

    // 4. Search handler
    searchBox.addEventListener('input', () => {
      searchQuery = searchBox.value.trim().toLowerCase();
      renderGrid();
    });

    // 5. Render grid
    function renderGrid() {
      grid.innerHTML = '';
      let filtered = activeCategory === 'all' ? allItems : allItems.filter(item => item._category === activeCategory);

      if (searchQuery.length >= 2) {
        filtered = filtered.filter(item => {
          const name = getLocalizedText(item, 'name', lang).toLowerCase();
          const desc = getLocalizedText(item, 'description', lang).toLowerCase();
          return name.includes(searchQuery) || desc.includes(searchQuery);
        });
      }

      if (filtered.length === 0) {
        emptyState.style.display = 'block';
        return;
      }
      emptyState.style.display = 'none';

      filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'wiki-card';
        card.addEventListener('click', () => openWikiModal(item, lang, imgBasePath));

        // Images container
        const imgContainer = document.createElement('div');
        imgContainer.className = 'wiki-card-images';
        if (item.images && item.images.length > 0) {
          item.images.forEach(src => {
            const imageNode = createImageNode(src, imgBasePath, getLocalizedText(item, 'name', lang), lang);
            if (imageNode) {
              imgContainer.appendChild(imageNode);
            }
          });
        }
        card.appendChild(imgContainer);

        // Info
        const info = document.createElement('div');
        info.className = 'wiki-card-info';

        const name = document.createElement('h4');
        name.className = 'wiki-card-name';
        name.textContent = getLocalizedText(item, 'name', lang);
        info.appendChild(name);

        const desc = document.createElement('p');
        desc.className = 'wiki-card-desc';
        desc.textContent = getLocalizedText(item, 'description', lang);
        info.appendChild(desc);

        card.appendChild(info);
        grid.appendChild(card);
      });
    }

    // 6. Wiki modal
    function openWikiV2Modal(item, lang, imgBase) {
      const legacyModalOverlay = document.getElementById('modalOverlay');
      if (legacyModalOverlay && legacyModalOverlay.classList.contains('visible') &&
          typeof window.closeModal === 'function') {
        window.closeModal();
        history.replaceState(null, '', window.location.pathname + window.location.search +
          '#wiki=' + encodeURIComponent(item.id));
      }

      const currentLanguage = typeof i18n !== 'undefined' ? i18n.currentLang : lang;
      const localizedStrings = {
        de: {
          updated: 'Zuletzt aktualisiert:',
          copyLink: '🔗 Link kopieren',
          linkCopied: '✅ Link kopiert',
          linkCopyFailed: 'Der Link konnte nicht kopiert werden.',
          toc: 'Inhalt',
          essential: 'Wichtige Informationen',
          technical: 'Technische Details',
          mod: 'Mod',
          category: 'Kategorie',
          id: 'Wiki-Eintrags-ID',
          version: 'Mod-Version',
          created: 'Erstellt',
          lastUpdated: 'Zuletzt aktualisiert',
          unavailable: 'Nicht angegeben',
          uses: 'Verwendungen',
          item: 'Gegenstand',
          ingredients: 'Zutaten',
          recipeImage: 'Crafting-Rezept',
          notes: 'Hinweise',
          ingredientsUnavailable: 'Siehe das Crafting-Raster im Bild.',
          noNotes: '—',
          ores: 'Erze',
          close: 'Schließen'
        },
        en: {
          updated: 'Last updated:',
          copyLink: '🔗 Copy link',
          linkCopied: '✅ Link copied',
          linkCopyFailed: 'Unable to copy the link.',
          toc: 'Contents',
          essential: 'Essential information',
          technical: 'Technical details',
          mod: 'Mod',
          category: 'Category',
          id: 'Wiki entry ID',
          version: 'Mod version',
          created: 'Created',
          lastUpdated: 'Last updated',
          unavailable: 'Not provided',
          uses: 'Uses',
          item: 'Item',
          ingredients: 'Ingredients',
          recipeImage: 'Crafting recipe',
          notes: 'Notes',
          ingredientsUnavailable: 'See the crafting grid in the image.',
          noNotes: '—',
          ores: 'Ores',
          close: 'Close'
        },
        es: {
          updated: 'Última actualización:',
          copyLink: '🔗 Copiar enlace',
          linkCopied: '✅ Enlace copiado',
          linkCopyFailed: 'No se pudo copiar el enlace.',
          toc: 'Contenido',
          essential: 'Información esencial',
          technical: 'Detalles técnicos',
          mod: 'Mod',
          category: 'Categoría',
          id: 'ID de la ficha wiki',
          version: 'Versión del mod',
          created: 'Creado',
          lastUpdated: 'Última actualización',
          unavailable: 'No especificado',
          uses: 'Usos',
          item: 'Objeto',
          ingredients: 'Ingredientes',
          recipeImage: 'Receta de fabricación',
          notes: 'Notas',
          ingredientsUnavailable: 'Consulta la cuadrícula de fabricación en la imagen.',
          noNotes: '—',
          ores: 'Minerales',
          close: 'Cerrar'
        },
        fr: {
          updated: 'Dernière mise à jour :',
          copyLink: '🔗 Copier le lien',
          linkCopied: '✅ Lien copié',
          linkCopyFailed: 'Impossible de copier le lien.',
          toc: 'Sommaire',
          essential: 'Informations essentielles',
          technical: 'Détails techniques',
          mod: 'Mod',
          category: 'Catégorie',
          id: 'ID de la fiche',
          version: 'Version du mod',
          created: 'Créée le',
          lastUpdated: 'Mise à jour le',
          unavailable: 'Non renseignée',
          uses: 'Utilisations',
          item: 'Objet',
          ingredients: 'Ingrédients',
          recipeImage: 'Recette de craft',
          notes: 'Notes',
          ingredientsUnavailable: 'Voir les ingrédients dans la grille de craft.',
          noNotes: '—',
          ores: 'Minerais',
          close: 'Fermer'
        },
        it: {
          updated: 'Ultimo aggiornamento:',
          copyLink: '🔗 Copia link',
          linkCopied: '✅ Link copiato',
          linkCopyFailed: 'Impossibile copiare il link.',
          toc: 'Indice',
          essential: 'Informazioni essenziali',
          technical: 'Dettagli tecnici',
          mod: 'Mod',
          category: 'Categoria',
          id: 'ID della voce wiki',
          version: 'Versione della mod',
          created: 'Creato',
          lastUpdated: 'Ultimo aggiornamento',
          unavailable: 'Non specificato',
          uses: 'Utilizzi',
          item: 'Oggetto',
          ingredients: 'Ingredienti',
          recipeImage: 'Ricetta di fabbricazione',
          notes: 'Note',
          ingredientsUnavailable: 'Consulta la griglia di fabbricazione nell’immagine.',
          noNotes: '—',
          ores: 'Minerali',
          close: 'Chiudi'
        },
        ja: {
          updated: '最終更新日：',
          copyLink: '🔗 リンクをコピー',
          linkCopied: '✅ リンクをコピーしました',
          linkCopyFailed: 'リンクをコピーできませんでした。',
          toc: '目次',
          essential: '基本情報',
          technical: '技術情報',
          mod: 'Mod',
          category: 'カテゴリー',
          id: 'Wiki項目ID',
          version: 'Modのバージョン',
          created: '作成日',
          lastUpdated: '最終更新日',
          unavailable: '未設定',
          uses: '用途',
          item: 'アイテム',
          ingredients: '材料',
          recipeImage: 'クラフトレシピ',
          notes: '備考',
          ingredientsUnavailable: '材料は画像内のクラフトグリッドを確認してください。',
          noNotes: '—',
          ores: '鉱石',
          close: '閉じる'
        },
        ko: {
          updated: '마지막 업데이트:',
          copyLink: '🔗 링크 복사',
          linkCopied: '✅ 링크가 복사되었습니다',
          linkCopyFailed: '링크를 복사할 수 없습니다.',
          toc: '목차',
          essential: '기본 정보',
          technical: '기술 정보',
          mod: '모드',
          category: '분류',
          id: '위키 항목 ID',
          version: '모드 버전',
          created: '생성일',
          lastUpdated: '마지막 업데이트',
          unavailable: '정보 없음',
          uses: '용도',
          item: '아이템',
          ingredients: '재료',
          recipeImage: '제작법',
          notes: '참고',
          ingredientsUnavailable: '재료는 이미지의 제작 그리드를 확인하세요.',
          noNotes: '—',
          ores: '광석',
          close: '닫기'
        },
        'pt-br': {
          updated: 'Última atualização:',
          copyLink: '🔗 Copiar link',
          linkCopied: '✅ Link copiado',
          linkCopyFailed: 'Não foi possível copiar o link.',
          toc: 'Índice',
          essential: 'Informações essenciais',
          technical: 'Detalhes técnicos',
          mod: 'Mod',
          category: 'Categoria',
          id: 'ID da página wiki',
          version: 'Versão do mod',
          created: 'Criado em',
          lastUpdated: 'Última atualização',
          unavailable: 'Não informado',
          uses: 'Usos',
          item: 'Item',
          ingredients: 'Ingredientes',
          recipeImage: 'Receita de criação',
          notes: 'Observações',
          ingredientsUnavailable: 'Consulte a grade de criação na imagem.',
          noNotes: '—',
          ores: 'Minérios',
          close: 'Fechar'
        },
        gb: {
          updated: 'Last updated:',
          copyLink: '🔗 Copy link',
          linkCopied: '✅ Link copied',
          linkCopyFailed: 'Unable to copy the link.',
          toc: 'Contents',
          essential: 'Essential information',
          technical: 'Technical details',
          mod: 'Mod',
          category: 'Category',
          id: 'Wiki entry ID',
          version: 'Mod version',
          created: 'Created',
          lastUpdated: 'Last updated',
          unavailable: 'Not provided',
          uses: 'Uses',
          item: 'Item',
          ingredients: 'Ingredients',
          recipeImage: 'Crafting recipe',
          notes: 'Notes',
          ingredientsUnavailable: 'See the crafting grid in the image.',
          noNotes: '—',
          ores: 'Ores',
          close: 'Close'
        }
      };
      const strings = localizedStrings[currentLanguage] || localizedStrings.en;
      const name = getLocalizedText(item, 'name', lang);
      const description = getLocalizedText(item, 'description', lang);
      const details = item.details || {};
      const sections = Array.isArray(details.sections) ? details.sections : [];
      const usagesData = details.usages && !Array.isArray(details.usages) ? details.usages : {};
      const usages = Array.isArray(usagesData.entries) ? usagesData.entries : [];
      const hasUsages = Boolean(usagesData.table) || usages.length > 0;
      const usagesTitle = getLocalizedText(usagesData, 'title', lang) || strings.uses;
      const essential = Array.isArray(item.essential)
        ? item.essential.filter(row => row && row.label && row.value)
        : [];
      const category = categories.find(entry => entry.id === item._category);
      const categoryLabel = category ? getCategoryLabel(category) : item._category || strings.ores;
      const modLabel = modId.charAt(0).toUpperCase() + modId.slice(1);
      const placeholderDate = lang === 'fr' ? 'JJ/MM/AAAA' : 'MM/DD/YYYY';
      const lastUpdated = formatLocalizedDate(getLocalizedText(item, 'lastUpdated', lang), lang) || placeholderDate;

      function renderInlineContent(content) {
        if (typeof content === 'string') return renderTableText(content);
        if (!Array.isArray(content)) {
          console.warn('Unsupported structured wiki text content.', content);
          return '';
        }

        return content.map(segment => {
          if (typeof segment === 'string') return renderTableText(segment);
          if (!segment || typeof segment !== 'object' || typeof segment.text !== 'string') {
            console.warn('Unsupported structured wiki text segment.', segment);
            return '';
          }

          let markup = renderTableText(segment.text);
          if (segment.underline === true) markup = '<u>' + markup + '</u>';
          if (segment.italic === true) markup = '<em>' + markup + '</em>';
          if (segment.bold === true) markup = '<strong>' + markup + '</strong>';
          return markup;
        }).join('');
      }

      function renderStructuredContent(blocks) {
        return blocks.map(block => {
          if (!block || typeof block !== 'object') {
            console.warn('Unsupported structured wiki content block.', block);
            return '';
          }

          if (block.type === 'paragraph') {
            const text = Object.prototype.hasOwnProperty.call(block, 'text') ? block.text : '';
            return '<p class="preview-content-paragraph">' + renderInlineContent(text) + '</p>';
          }

          if (block.type === 'list') {
            if (!Array.isArray(block.items)) {
              console.warn('Structured wiki list must provide an items array.', block);
              return '';
            }
            if (block.style !== undefined && block.style !== 'none' && block.style !== 'dash') {
              console.warn('Unsupported structured wiki list style.', block.style);
              return '';
            }
            const listClass = block.style === 'none'
              ? ' class="no-bullet"'
              : block.style === 'dash' ? ' class="dash-list"' : '';
            return '<ul' + listClass + '>' + block.items.map(item =>
              '<li>' + renderInlineContent(item) + '</li>'
            ).join('') + '</ul>';
          }

          console.warn('Unsupported structured wiki content block type.', block.type);
          return '';
        }).join('');
      }

      function prepareContent(content) {
        if (Array.isArray(content)) return renderStructuredContent(content);

        return renderWikiLinks(String(content || ''))
          .replace(/<a class="wiki-link"/g, '<a href="#" class="wiki-link"')
          .replace(/<table\b/gi, '<div class="preview-table-scroll"><table')
          .replace(/<\/table>/gi, '</table></div>');
      }

      function renderDataTable(table) {
        if (!table || !Array.isArray(table.columns) || !table.columns.length ||
            !Array.isArray(table.rows) || !table.rows.length) return '';

        const caption = getLocalizedText(table, 'title', lang);
        const headers = table.columns.map(column =>
          '<th scope="col">' + escapeHtml(getLocalizedText(column, 'label', lang) || column.key || '') + '</th>'
        ).join('');
        const tableRows = table.rows.map(row => {
          const cells = table.columns.map(column => {
            const value = row[column.key];
            if (column.type === 'image') {
              const images = Array.isArray(value) ? value : value ? [value] : [];
              const alt = getLocalizedText(row, 'item', lang) || caption || name;
              const imageMarkup = images.map(image => {
                const source = getImageSource(image, imgBase);
                return source ? '<img class="preview-recipe-image" src="' + escapeAttribute(source) +
                  '" alt="' + escapeAttribute(alt) + '" loading="lazy">' : '';
              }).join('');
              return '<td class="preview-data-cell-image">' + imageMarkup + '</td>';
            }

            const cellText = typeof value === 'number'
              ? new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
                useGrouping: false,
                maximumFractionDigits: 20
              }).format(value)
              : getLocalizedText(row, column.key, lang);
            const emptyText = column.key === 'ingredients' ? strings.ingredientsUnavailable : strings.noNotes;
            const tagName = column.rowHeader ? 'th' : 'td';
            const scope = column.rowHeader ? ' scope="row"' : '';
            const text = cellText ? renderTableText(cellText) : escapeHtml(emptyText);
            return '<' + tagName + scope + '>' + text + '</' + tagName + '>';
          }).join('');
          return '<tr>' + cells + '</tr>';
        }).join('');

        const label = getLocalizedText(table, 'label', lang);
        const labelMarkup = label
          ? '<p class="preview-data-table-label"><span aria-hidden="true">•</span><strong>' +
            escapeHtml(label) + '</strong></p>'
          : '';
        return labelMarkup + '<div class="preview-table-scroll"><table class="preview-data-table">' +
          (caption ? '<caption>' + escapeHtml(caption) + '</caption>' : '') +
          '<thead><tr>' + headers + '</tr></thead><tbody>' + tableRows + '</tbody></table></div>';
      }

      function renderSection(section, index) {
        const sectionTitle = getLocalizedText(section, 'title', lang);
        const sectionContent = prepareContent(getLocalizedText(section, 'content', lang));
        const tableMarkup = renderDataTable(section.table);
        const tableBeforeContent = section.table && section.table.position === 'beforeContent';
        let markup = '<section class="preview-section" id="wiki-section-' + index + '"><h3>' +
          escapeHtml(sectionTitle) + '</h3>';
        if (tableBeforeContent) markup += tableMarkup;
        if (sectionContent) {
          markup += '<div class="preview-rich-content">' + sectionContent + '</div>';
        }
        if (!tableBeforeContent) markup += tableMarkup;
        return markup + '</section>';
      }

      function imageMarkup(image, alt) {
        const source = getImageSource(image, imgBase);
        if (!source) return '';
        const caption = getImageCaption(image, lang);
        return '<figure><img src="' + escapeAttribute(source) + '" alt="' +
          escapeAttribute(getImageAlt(image, alt)) + '" loading="lazy">' +
          (caption ? '<figcaption>' + escapeHtml(caption) + '</figcaption>' : '') + '</figure>';
      }

      const dialog = document.createElement('dialog');
      dialog.className = 'wiki-preview-dialog';
      dialog.setAttribute('aria-labelledby', 'previewTitle');
      dialog.innerHTML =
        '<header class="preview-modal-header">' +
          '<div><span class="preview-kicker">' + escapeHtml(modLabel + ' · ' + categoryLabel) + '</span>' +
            '<h2 id="previewTitle">' + escapeHtml(name) + '</h2>' +
            '<span class="preview-updated">' + strings.updated + ' ' + escapeHtml(lastUpdated) + '</span></div>' +
          '<div class="preview-header-actions">' +
            '<button class="preview-copy-link" type="button">' + strings.copyLink + '</button>' +
            '<button class="preview-close" type="button" aria-label="' + strings.close + '">&times;</button>' +
          '</div>' +
        '</header>' +
        '<div class="preview-modal-scroll" aria-live="polite"></div>';
      document.body.appendChild(dialog);
      activeWikiV2Dialog = dialog;

      const content = dialog.querySelector('.preview-modal-scroll');
      const tocEntries = sections.map((section, index) => {
        const sectionTitle = getLocalizedText(section, 'title', lang);
        return sectionTitle
          ? '<li><a href="#wiki-section-' + index + '">' + escapeHtml(sectionTitle) + '</a></li>'
          : '';
      }).filter(Boolean);
      if (hasUsages) {
        tocEntries.push('<li><a href="#wiki-uses">' + escapeHtml(usagesTitle) + '</a></li>');
      }

      let markup = '';
      if (tocEntries.length) {
        markup += '<nav class="preview-toc" aria-labelledby="preview-toc-title"><h3 id="preview-toc-title">' +
          strings.toc + '</h3><ul>' + tocEntries.join('') + '</ul></nav>';
      }
      markup += '<div class="preview-overview"><div class="preview-overview-main">';
      markup += '<aside class="preview-essential"><h3>' + strings.essential + '</h3>' +
        '<div class="preview-essential-images" aria-label="' + escapeAttribute(name) + ' images">';
      (item.images || []).forEach(image => {
        const source = getImageSource(image, imgBase);
        if (source) {
          markup += '<img src="' + escapeAttribute(source) + '" alt="' +
            escapeAttribute(getImageAlt(image, name)) + '" loading="lazy">';
        }
      });
      markup += '</div><dl>';
      essential.forEach(row => {
        const label = getLocalizedText(row, 'label', lang);
        const value = getLocalizedText(row, 'value', lang);
        if (label && value) {
          const valueMarkup = Array.isArray(value) ? renderStructuredContent(value) : renderTableText(value);
          markup += '<div><dt>' + escapeHtml(label) + '</dt><dd>' + valueMarkup + '</dd></div>';
        }
      });
      markup += '</dl></aside>';
      if (description) markup += '<p class="preview-description">' + escapeHtml(description) + '</p>';
      sections.forEach((section, index) => {
        markup += renderSection(section, index);
      });
      markup += '</div></div><div class="preview-details">';

      if (hasUsages) {
        markup += '<section class="preview-section" id="wiki-uses"><h3>' + escapeHtml(usagesTitle) + '</h3>';
        markup += renderDataTable(usagesData.table);
        usages.forEach(usage => {
          markup += '<div class="preview-rich-content">' +
            prepareContent(getLocalizedText(usage, 'content', lang)) + '</div>';
        });
        markup += '</section>';
      }

      if (Array.isArray(details.images) && details.images.length) {
        markup += '<section class="preview-section"><div class="preview-section-images">' +
          details.images.map(image => imageMarkup(image, name)).join('') + '</div></section>';
      }

      const technicalVersion = getLocalizedText(item, 'version', lang) || strings.unavailable;
      const created = formatLocalizedDate(getLocalizedText(item, 'created', lang), lang) || placeholderDate;
      markup += '<aside class="preview-technical"><h3>' + strings.technical + '</h3><dl>' +
        '<dt>' + strings.mod + '</dt><dd>' + escapeHtml(modLabel) + '</dd>' +
        '<dt>' + strings.category + '</dt><dd>' + escapeHtml(categoryLabel) + '</dd>' +
        '<dt>' + strings.id + '</dt><dd>' + escapeHtml(item.id) + '</dd>' +
        '<dt>' + strings.version + '</dt><dd>' + escapeHtml(technicalVersion) + '</dd>' +
        '<dt>' + strings.created + '</dt><dd>' + escapeHtml(created) + '</dd>' +
        '<dt>' + strings.lastUpdated + '</dt><dd>' + escapeHtml(lastUpdated) + '</dd>' +
        '</dl></aside></div>';
      content.innerHTML = markup;

      dialog.querySelector('.preview-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => {
        if (activeWikiV2Dialog === dialog) {
          activeWikiV2Dialog = null;
          if (window.location.hash.startsWith('#wiki=')) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }
        dialog.remove();
      });
      dialog.querySelector('.preview-copy-link').addEventListener('click', async event => {
        const button = event.currentTarget;
        const link = window.location.origin + window.location.pathname + '#wiki=' + encodeURIComponent(item.id);
        try {
          if (navigator.clipboard && window.isSecureContext) {
            try {
              await navigator.clipboard.writeText(link);
            } catch (error) {
              console.warn('Clipboard API unavailable; using the compatibility copy method.', error);
              copyWikiLinkWithFallback(link);
            }
          } else {
            copyWikiLinkWithFallback(link);
          }
          button.textContent = strings.linkCopied;
        } catch (error) {
          console.error('Unable to copy the wiki link.', error);
          button.textContent = strings.linkCopyFailed;
        }
        window.setTimeout(() => {
          if (button.isConnected) button.textContent = strings.copyLink;
        }, 2000);
      });
      content.addEventListener('click', event => {
        const link = event.target.closest('[data-wiki-id]');
        if (!link) return;
        event.preventDefault();
        const target = allItems.find(candidate => candidate.id === link.dataset.wikiId);
        if (!target) return;
        openWikiModal(target, lang, imgBase);
      });
      dialog.showModal();
    }

    function copyWikiLinkWithFallback(value) {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = value;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.appendChild(temporaryInput);
      let copied;
      try {
        temporaryInput.select();
        copied = document.execCommand('copy');
      } finally {
        temporaryInput.remove();
      }
      if (!copied) throw new Error('The browser did not copy the wiki link.');
    }

    function openWikiModal(item, lang, imgBase) {
      if (activeWikiV2Dialog) {
        const previousDialog = activeWikiV2Dialog;
        activeWikiV2Dialog = null;
        if (previousDialog.open) previousDialog.close();
        previousDialog.remove();
      }
      if (item.presentation === 'v2') {
        openWikiV2Modal(item, lang, imgBase);
        return;
      }
      const name = getLocalizedText(item, 'name', lang);
      let html = '<div class="wiki-modal-topbar"><button class="wiki-modal-copy" data-item-id="' +
        escapeAttribute(item.id) + '">🔗 ' + i18n.get('wiki.copy_link') + '</button></div>';

      if (item.images && item.images.length > 0) {
        html += '<div class="wiki-modal-images">';
        item.images.forEach(src => {
          html += buildModalImageHtml(src, imgBase, name, lang);
        });
        html += '</div>';
      }

      html += '<p class="wiki-modal-desc">' + getLocalizedText(item, 'description', lang) + '</p>';

      if (item.details && item.details.sections) {
        item.details.sections.forEach(section => {
          const sectionTitle = getLocalizedText(section, 'title', lang);
          const sectionContent = renderWikiLinks(getLocalizedText(section, 'content', lang));
          html += '<div class="wiki-modal-section"><h3>' + sectionTitle + '</h3>';
          if (section.images && section.images.length > 0) {
            html += '<div class="wiki-modal-section-topimg"><div class="wiki-modal-section-content">' +
              sectionContent + '</div><div class="wiki-modal-section-img wiki-modal-recipe-grid">';
            section.images.forEach(image => {
              html += buildModalImageHtml(image, imgBase, sectionTitle, lang);
            });
            html += '</div></div>';
          } else {
            html += '<div>' + sectionContent + '</div>';
          }
          html += '</div>';
        });
      }

      if (item.details && item.details.usages) {
        html += '<div class="wiki-modal-section"><h3>' + i18n.get('wiki.ingot_uses') + '</h3>';
        item.details.usages.forEach(usage => {
          const content = renderWikiLinks(getLocalizedText(usage, 'content', lang));
          html += '<div class="wiki-modal-usage"><div>' + content + '</div>';
          if (usage.images && usage.images.length > 0) {
            html += '<div class="wiki-modal-section-img">';
            usage.images.forEach(image => {
              html += buildModalImageHtml(image, imgBase, content, lang);
            });
            html += '</div>';
          }
          html += '</div>';
        });
        html += '</div>';
      }

      if (item.details && item.details.images && item.details.images.length > 0) {
        html += '<div class="wiki-modal-detail-images">';
        item.details.images.forEach(image => {
          html += buildModalImageHtml(image, imgBase, name, lang);
        });
        html += '</div>';
      }

      if (typeof openModal === 'function') openModal(name, '', html);
      requestAnimationFrame(() => bindImageSwitchers(document.querySelector('.modal-body') || document));
      window.setTimeout(() => bindImageSwitchers(document.querySelector('.modal-body') || document), 120);

      const copyButton = document.querySelector('.modal-body .wiki-modal-copy');
      if (copyButton) {
        copyButton.addEventListener('click', () => {
          const url = window.location.origin + window.location.pathname + '#wiki=' + encodeURIComponent(item.id);
          navigator.clipboard.writeText(url).then(() => {
            copyButton.textContent = '✅ ' + i18n.get('wiki.copied');
            window.setTimeout(() => {
              copyButton.textContent = '🔗 ' + i18n.get('wiki.copy_link');
            }, 2000);
          });
        });
      }

      document.querySelectorAll('.modal-body .wiki-link').forEach(link => {
        link.addEventListener('click', event => {
          event.preventDefault();
          const target = allItems.find(candidate => candidate.id === link.dataset.wikiId);
          if (target) openWikiModal(target, lang, imgBase);
        });
      });
    }

    // Initial render
    renderGrid();

    // 7. Handle #wiki=itemId from global search
    function handleWikiHash() {
      const hash = window.location.hash;
      const wikiItemId = hash.startsWith('#wiki=') ? decodeURIComponent(hash.slice(6)) : null;
      if (!wikiItemId) return;
      const target = allItems.find(item => item.id === wikiItemId);
      if (target) {
        openWikiModal(target, lang, imgBasePath);
      } else {
        window.location.href = '../'.repeat(depth) + '404.html';
      }
    }

    if (activeWikiHashHandler) window.removeEventListener('hashchange', activeWikiHashHandler);
    activeWikiHashHandler = handleWikiHash;
    window.addEventListener('hashchange', activeWikiHashHandler);

    if (activeWikiLanguageHandler) document.removeEventListener('langChanged', activeWikiLanguageHandler);
    activeWikiLanguageHandler = () => initWiki(modId);
    document.addEventListener('langChanged', activeWikiLanguageHandler);

    handleWikiHash();
  }

  // Expose globally
  window.initWiki = initWiki;
})();
