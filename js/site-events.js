// Shared visitor settings and temporary visual effects.
(function () {
  'use strict';

  const SITE_EVENT_CONFIG = {
    winterModeAvailable: true
  };
  const STORAGE_KEY = 'phax-site-settings';
  const MAX_SNOW_DEPTH = 48;
  const SNOW_BUILDUP_STEP = 1;
  const SNOW_BUILDUP_INTERVAL_MS = 1250;
  const SNOW_DENSITY_INTERVALS = {
    low: 650,
    normal: 220,
    dense: 120
  };
  const snowDensityValues = Object.keys(SNOW_DENSITY_INTERVALS);
  const defaults = {
    newsIntervalSeconds: 5,
    reduceMotion: false,
    winterEnabled: false,
    snowSeconds: 7,
    snowDensity: 'normal',
    snowDepth: 0
  };
  const storedSettings = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {};
  const settings = {
    newsIntervalSeconds: Math.max(3, Math.min(15, Number(storedSettings.newsIntervalSeconds) || defaults.newsIntervalSeconds)),
    reduceMotion: storedSettings.reduceMotion === true,
    winterEnabled: SITE_EVENT_CONFIG.winterModeAvailable && storedSettings.winterEnabled === true,
    snowSeconds: Math.max(3, Math.min(12, Number(storedSettings.snowSeconds) || defaults.snowSeconds)),
    snowDensity: snowDensityValues.includes(storedSettings.snowDensity) ? storedSettings.snowDensity : defaults.snowDensity,
    snowDepth: Math.max(0, Math.min(MAX_SNOW_DEPTH, Number(storedSettings.snowDepth) || 0))
  };
  const settingsButton = document.getElementById('siteSettingsBtn');
  if (!settingsButton) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let systemPrefersReducedMotion = reducedMotionQuery.matches;
  const snowGroundLayer = document.createElement('div');
  const snowGround = document.createElement('div');
  const snowFlakes = document.createElement('div');
  let snowFallTimer = null;
  let snowBuildTimer = null;

  window.siteSettings = {
    getNewsIntervalMilliseconds: function () {
      return settings.newsIntervalSeconds * 1000;
    },
    isReducedMotionEnabled: function () {
      return systemPrefersReducedMotion || settings.reduceMotion;
    }
  };

  const selector = document.createElement('div');
  selector.className = 'site-settings-selector';
  settingsButton.classList.add('site-settings-btn');
  settingsButton.setAttribute('aria-expanded', 'false');
  settingsButton.setAttribute('aria-controls', 'siteSettingsPanel');
  settingsButton.setAttribute('data-i18n-label', 'settings.open');
  settingsButton.title = 'Settings';
  const themeSelector = settingsButton.closest('.header').querySelector('.theme-selector');
  if (!themeSelector) return;

  const panel = document.createElement('div');
  panel.className = 'site-settings-panel';
  panel.id = 'siteSettingsPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'siteSettingsTitle');
  panel.hidden = true;
  panel.innerHTML =
    '<div class="site-settings-heading">' +
      '<h2 id="siteSettingsTitle" data-site-i18n="settings.title">Paramètres</h2>' +
    '</div>' +
    '<div class="site-setting">' +
      '<label for="siteNewsInterval" data-site-i18n="settings.news_interval">Durée de défilement des news</label>' +
      '<small data-site-i18n="settings.news_interval_help">Temps avant le passage automatique à la news suivante.</small>' +
      '<input id="siteNewsInterval" type="range" min="3" max="15" step="1">' +
      '<output class="site-setting-output" id="siteNewsIntervalValue" for="siteNewsInterval"></output>' +
    '</div>' +
    '<div class="site-setting">' +
      '<div class="site-setting-toggle-row">' +
        '<div>' +
          '<label for="siteReduceMotionToggle" data-site-i18n="settings.reduce_motion">Réduire les animations</label>' +
          '<small id="siteReduceMotionHelp" data-site-i18n="settings.reduce_motion_help">Suit la préférence de votre appareil, qui reste prioritaire.</small>' +
        '</div>' +
        '<input class="site-setting-toggle" id="siteReduceMotionToggle" type="checkbox" role="switch">' +
      '</div>' +
    '</div>' +
    '<div class="site-setting" id="siteWinterSetting">' +
      '<div class="site-setting-toggle-row">' +
        '<div>' +
          '<label for="siteWinterToggle" data-site-i18n="settings.winter_mode">Mode hiver — flocons</label>' +
          '<small id="siteWinterHelp" data-site-i18n="settings.winter_help">Effet décoratif temporaire, sans bloquer les interactions.</small>' +
        '</div>' +
        '<input class="site-setting-toggle" id="siteWinterToggle" type="checkbox" role="switch">' +
      '</div>' +
      '<div id="siteSnowDurationSetting" hidden>' +
        '<label for="siteSnowDuration" data-site-i18n="settings.snow_duration">Temps de chute des flocons</label>' +
        '<input id="siteSnowDuration" type="range" min="3" max="12" step="1">' +
        '<output class="site-setting-output" id="siteSnowDurationValue" for="siteSnowDuration"></output>' +
      '</div>' +
      '<div id="siteSnowDensitySetting" hidden>' +
        '<label id="siteSnowDensityLabel" data-site-i18n="settings.snow_density">Densité des flocons</label>' +
        '<div class="site-snow-density-options" role="group" aria-labelledby="siteSnowDensityLabel">' +
          '<button type="button" data-snow-density="low" data-site-i18n="settings.snow_density_low" aria-pressed="false">Faible</button>' +
          '<button type="button" data-snow-density="normal" data-site-i18n="settings.snow_density_normal" aria-pressed="true">Normale</button>' +
          '<button type="button" data-snow-density="dense" data-site-i18n="settings.snow_density_dense" aria-pressed="false">Dense</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  const sliderInput = panel.querySelector('#siteNewsInterval');
  const sliderOutput = panel.querySelector('#siteNewsIntervalValue');
  const reduceMotionInput = panel.querySelector('#siteReduceMotionToggle');
  const reduceMotionHelp = panel.querySelector('#siteReduceMotionHelp');
  const winterSection = panel.querySelector('#siteWinterSetting');
  const winterInput = panel.querySelector('#siteWinterToggle');
  const winterHelp = panel.querySelector('#siteWinterHelp');
  const snowDurationSetting = panel.querySelector('#siteSnowDurationSetting');
  const snowDurationInput = panel.querySelector('#siteSnowDuration');
  const snowDurationOutput = panel.querySelector('#siteSnowDurationValue');
  const snowDensitySetting = panel.querySelector('#siteSnowDensitySetting');
  const snowDensityButtons = Array.from(panel.querySelectorAll('[data-snow-density]'));

  themeSelector.after(selector);
  selector.append(settingsButton, panel);

  snowGroundLayer.className = 'site-event-snow-ground-layer';
  snowGroundLayer.setAttribute('aria-hidden', 'true');
  snowGround.className = 'site-event-snow-ground';
  snowGroundLayer.appendChild(snowGround);
  snowFlakes.className = 'site-event-flakes';
  snowFlakes.setAttribute('aria-hidden', 'true');
  if (SITE_EVENT_CONFIG.winterModeAvailable) document.body.append(snowGroundLayer, snowFlakes);

  if (!SITE_EVENT_CONFIG.winterModeAvailable) {
    settings.winterEnabled = false;
    settings.snowDepth = 0;
    winterSection.hidden = true;
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }

  function translate(key, fallback) {
    if (typeof i18n === 'undefined') return fallback;
    const value = i18n.get(key);
    return value === key ? fallback : value;
  }

  function isReducedMotionEnabled() {
    return systemPrefersReducedMotion || settings.reduceMotion;
  }

  function updateMotionControls() {
    const reducedMotionEnabled = isReducedMotionEnabled();
    reduceMotionInput.checked = reducedMotionEnabled;
    reduceMotionInput.disabled = systemPrefersReducedMotion;
    reduceMotionHelp.textContent = systemPrefersReducedMotion
      ? translate('settings.reduced_motion', 'Your device preference is active and takes priority.')
      : translate('settings.reduce_motion_help', 'This setting follows your device preference, which takes priority.');
    winterInput.disabled = !SITE_EVENT_CONFIG.winterModeAvailable || reducedMotionEnabled;
    winterHelp.textContent = reducedMotionEnabled
      ? translate('settings.winter_paused', 'Snowfall is paused while reduced motion is enabled.')
      : translate('settings.winter_help', 'Decorative snowflakes with a slowly building snow layer.');
    document.documentElement.classList.toggle('site-reduced-motion', reducedMotionEnabled);
  }

  function updateSnowDensityButtons() {
    snowDensityButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.snowDensity === settings.snowDensity));
    });
  }

  function updateTranslations() {
    panel.querySelectorAll('[data-site-i18n]').forEach(function (element) {
      const key = element.getAttribute('data-site-i18n');
      element.textContent = translate(key, element.textContent);
    });
    settingsButton.setAttribute('aria-label', translate('settings.open', 'Open site settings'));
    settingsButton.title = translate('settings.open', 'Open site settings');
    updateMotionControls();
    updateSnowDensityButtons();
    updateDurationOutputs();
  }

  function updateDurationOutputs() {
    const secondsLabel = settings.newsIntervalSeconds === 1
      ? translate('settings.second', 'second')
      : translate('settings.seconds', 'seconds');
    const snowSecondsLabel = settings.snowSeconds === 1
      ? translate('settings.second', 'second')
      : translate('settings.seconds', 'seconds');
    sliderOutput.textContent = settings.newsIntervalSeconds + ' ' + secondsLabel;
    snowDurationOutput.textContent = settings.snowSeconds + ' ' + snowSecondsLabel;
  }

  function setPanelOpen(isOpen) {
    panel.hidden = !isOpen;
    settingsButton.setAttribute('aria-expanded', String(isOpen));
  }

  function stopSnow(resetAccumulation) {
    window.clearInterval(snowFallTimer);
    window.clearInterval(snowBuildTimer);
    snowFallTimer = null;
    snowBuildTimer = null;
    snowFlakes.replaceChildren();
    if (resetAccumulation) {
      settings.snowDepth = 0;
      snowGround.style.height = '0px';
    }
  }

  function addSnowflake() {
    const flake = document.createElement('span');
    flake.className = 'site-event-snowflake';
    flake.textContent = Math.random() > 0.75 ? '❄' : '•';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = (0.45 + Math.random() * 0.8) + 'rem';
    flake.style.opacity = String(0.35 + Math.random() * 0.6);
    flake.style.setProperty('--snow-drift', (Math.random() * 100 - 50) + 'px');
    flake.style.animationDuration = (settings.snowSeconds + Math.random() * 2) + 's';
    flake.addEventListener('animationend', function () {
      flake.remove();
    }, { once: true });
    snowFlakes.appendChild(flake);
  }

  function updateSnow() {
    snowDurationSetting.hidden = !settings.winterEnabled;
    snowDensitySetting.hidden = !settings.winterEnabled;
    if (!settings.winterEnabled) {
      stopSnow(true);
      saveSettings();
      return;
    }

    if (isReducedMotionEnabled()) {
      stopSnow(false);
      saveSettings();
      return;
    }

    stopSnow(false);
    snowGround.style.height = settings.snowDepth + 'px';
    addSnowflake();
    snowFallTimer = window.setInterval(addSnowflake, SNOW_DENSITY_INTERVALS[settings.snowDensity]);
    if (settings.snowDepth < MAX_SNOW_DEPTH) {
      snowBuildTimer = window.setInterval(function () {
        settings.snowDepth = Math.min(MAX_SNOW_DEPTH, settings.snowDepth + SNOW_BUILDUP_STEP);
        snowGround.style.height = settings.snowDepth + 'px';
        saveSettings();
        if (settings.snowDepth >= MAX_SNOW_DEPTH) {
          window.clearInterval(snowBuildTimer);
          snowBuildTimer = null;
        }
      }, SNOW_BUILDUP_INTERVAL_MS);
    }
    saveSettings();
  }

  sliderInput.value = String(settings.newsIntervalSeconds);
  snowDurationInput.value = String(settings.snowSeconds);
  winterInput.checked = settings.winterEnabled;
  snowGround.style.height = settings.snowDepth + 'px';
  updateTranslations();
  if (typeof i18n !== 'undefined' && i18n.ready) i18n.ready.then(updateTranslations);
  document.addEventListener('langChanged', updateTranslations);

  sliderInput.addEventListener('input', function () {
    settings.newsIntervalSeconds = Number(sliderInput.value);
    updateDurationOutputs();
    saveSettings();
    window.dispatchEvent(new CustomEvent('siteSettingChanged', {
      detail: { key: 'newsIntervalSeconds', value: settings.newsIntervalSeconds }
    }));
  });

  snowDurationInput.addEventListener('input', function () {
    settings.snowSeconds = Number(snowDurationInput.value);
    updateDurationOutputs();
    saveSettings();
    if (settings.winterEnabled) updateSnow();
  });

  winterInput.addEventListener('change', function () {
    settings.winterEnabled = winterInput.checked && SITE_EVENT_CONFIG.winterModeAvailable && !isReducedMotionEnabled();
    updateSnow();
  });

  reduceMotionInput.addEventListener('change', function () {
    if (systemPrefersReducedMotion) return;
    settings.reduceMotion = reduceMotionInput.checked;
    updateMotionControls();
    updateSnow();
    window.dispatchEvent(new CustomEvent('siteSettingChanged', {
      detail: { key: 'reduceMotion', value: isReducedMotionEnabled() }
    }));
  });

  function handleReducedMotionChange(event) {
    const previousValue = isReducedMotionEnabled();
    systemPrefersReducedMotion = event.matches;
    updateMotionControls();
    if (previousValue !== isReducedMotionEnabled()) {
      updateSnow();
      window.dispatchEvent(new CustomEvent('siteSettingChanged', {
        detail: { key: 'reduceMotion', value: isReducedMotionEnabled() }
      }));
    }
  }

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
  } else if (typeof reducedMotionQuery.addListener === 'function') {
    reducedMotionQuery.addListener(handleReducedMotionChange);
  }

  snowDensityButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      settings.snowDensity = button.dataset.snowDensity;
      updateSnowDensityButtons();
      saveSettings();
      if (snowFallTimer !== null) {
        window.clearInterval(snowFallTimer);
        snowFallTimer = window.setInterval(addSnowflake, SNOW_DENSITY_INTERVALS[settings.snowDensity]);
      }
    });
  });

  settingsButton.addEventListener('click', function (event) {
    event.stopPropagation();
    setPanelOpen(panel.hidden);
  });
  panel.addEventListener('click', function (event) {
    event.stopPropagation();
  });
  document.addEventListener('click', function () {
    setPanelOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !panel.hidden) {
      setPanelOpen(false);
      settingsButton.focus();
    }
  });

  updateSnow();
})();
