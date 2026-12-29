(function () {
  "use strict";

  var SUPPORTED_LANGS = ["en", "ta", "hi"];
  var VOICE_LANG_TAGS = {
    en: "en-IN",
    ta: "ta-IN",
    hi: "hi-IN"
  };
  var SCREENS = ["home", "signs", "noticed", "checklist", "appointment", "about"];
  var SESSION_LANG_KEY = "first_signs_guide_lang";

  var state = {
    lang: loadSessionLang(),
    screen: loadInitialScreen(),
    notes: {
      age: "",
      prompts: {}
    },
    isSpeaking: false,
    voiceMessageKey: "",
    clearedNotice: false
  };

  var voiceCheckTimer = null;
  var activeVoiceWaiter = null;

  function loadSessionLang() {
    try {
      var saved = window.sessionStorage.getItem(SESSION_LANG_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (_err) {
      // sessionStorage may be unavailable in strict privacy contexts
    }
    return "en";
  }

  function saveSessionLang(lang) {
    try {
      window.sessionStorage.setItem(SESSION_LANG_KEY, lang);
    } catch (_err) {
      // Keep language in memory when sessionStorage is unavailable
    }
  }

  function loadInitialScreen() {
    var hash = (window.location.hash || "").replace(/^#/, "").trim();
    if (SCREENS.indexOf(hash) !== -1) {
      return hash;
    }
    return "home";
  }

  function getByPath(obj, path) {
    if (!obj) {
      return undefined;
    }
    var parts = path.split(".");
    var current = obj;
    for (var i = 0; i < parts.length; i += 1) {
      if (current === null || current === undefined || typeof current !== "object") {
        return undefined;
      }
      current = current[parts[i]];
    }
    return current;
  }

  function isPresentString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function resolveText(path) {
    var strings = window.APP_STRINGS || {};
    var langDict = strings[state.lang];
    var enDict = strings.en || {};
    var val = getByPath(langDict, path);

    if (isPresentString(val)) {
      return { text: val, isFallback: false };
    }

    var enVal = getByPath(enDict, path);
    if (isPresentString(enVal)) {
      return { text: enVal, isFallback: state.lang !== "en" };
    }

    return { text: path, isFallback: false };
  }

  function t(path) {
    return resolveText(path).text;
  }

  function resolveList(path) {
    var strings = window.APP_STRINGS || {};
    var langList = getByPath(strings[state.lang], path);
    var enList = getByPath(strings.en, path);

    if (Array.isArray(langList) && langList.length > 0) {
      return { items: langList, isFallback: false };
    }
    if (Array.isArray(enList)) {
      return { items: enList, isFallback: state.lang !== "en" };
    }
    return { items: [], isFallback: false };
  }

  function resolveObjectField(item, fallbackItem, key) {
    if (item && isPresentString(item[key])) {
      return { text: item[key], isFallback: false };
    }
    if (fallbackItem && isPresentString(fallbackItem[key])) {
      return { text: fallbackItem[key], isFallback: state.lang !== "en" };
    }
    return { text: "", isFallback: false };
  }

  function findEnItemById(listPath, id, index) {
    var enList = getByPath((window.APP_STRINGS || {}).en, listPath);
    if (!Array.isArray(enList)) {
      return null;
    }
    if (id) {
      for (var i = 0; i < enList.length; i += 1) {
        if (enList[i] && enList[i].id === id) {
          return enList[i];
        }
      }
    }
    return enList[index] || null;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) {
          return;
        }
        if (key === "className") {
          node.className = value;
        } else if (key === "text") {
          node.textContent = value;
        } else if (key === "onClick" && typeof value === "function") {
          node.addEventListener("click", value);
        } else if (key === "onInput" && typeof value === "function") {
          node.addEventListener("input", value);
        } else if (key === "onSubmit" && typeof value === "function") {
          node.addEventListener("submit", value);
        } else if (value === true) {
          node.setAttribute(key, "");
        } else {
          node.setAttribute(key, String(value));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        if (child === null || child === undefined || child === false) {
          return;
        }
        if (typeof child === "string") {
          node.appendChild(document.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function appendResolvedText(container, resolved) {
    container.appendChild(document.createTextNode(resolved.text));
    if (resolved.isFallback) {
      container.appendChild(
        el("span", {
          className: "fallback-note",
          text: t("fallbackBadge")
        })
      );
    }
    return container;
  }

  function createIconSvg(paths, viewBox) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", viewBox || "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function iconSpeaker() {
    return createIconSvg([
      "M11 5L6 9H2v6h4l5 4V5z",
      "M15.54 8.46a5 5 0 0 1 0 7.07",
      "M19.07 4.93a10 10 0 0 1 0 14.14"
    ]);
  }

  function iconStop() {
    return createIconSvg([
      "M6 6h12v12H6z"
    ]);
  }

  function iconPrint() {
    return createIconSvg([
      "M6 9V2h12v7",
      "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      "M6 14h12v8H6z"
    ]);
  }

  function iconExternal() {
    return createIconSvg([
      "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      "M15 3h6v6",
      "M10 14L21 3"
    ]);
  }

  /* ---- Speech synthesis (strict language match, no mic) ---- */

  function clearVoiceWaiter() {
    if (voiceCheckTimer) {
      window.clearTimeout(voiceCheckTimer);
      voiceCheckTimer = null;
    }
    if (activeVoiceWaiter && "speechSynthesis" in window && typeof window.speechSynthesis.removeEventListener === "function") {
      window.speechSynthesis.removeEventListener("voiceschanged", activeVoiceWaiter);
    }
    activeVoiceWaiter = null;
  }

  function stopSpeaking(rerender) {
    clearVoiceWaiter();
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_err) {
        // Ignore cancel errors on browsers with partial support
      }
    }
    var changed = state.isSpeaking || state.voiceMessageKey !== "";
    state.isSpeaking = false;
    if (rerender && changed) {
      updateVoiceUiOnly();
    }
  }

  function normalizeLangTag(tag) {
    return (tag || "").toLowerCase().replace(/_/g, "-");
  }

  function findVoiceForLang(langCode) {
    if (!("speechSynthesis" in window) || typeof window.speechSynthesis.getVoices !== "function") {
      return null;
    }
    var voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) {
      return null;
    }

    var target = normalizeLangTag(VOICE_LANG_TAGS[langCode] || "en-IN");
    var base = target.split("-")[0];

    for (var i = 0; i < voices.length; i += 1) {
      if (normalizeLangTag(voices[i].lang) === target) {
        return voices[i];
      }
    }

    for (var j = 0; j < voices.length; j += 1) {
      var vTag = normalizeLangTag(voices[j].lang);
      if (vTag === base || vTag.indexOf(base + "-") === 0) {
        return voices[j];
      }
    }

    return null;
  }

  function getScreenSpeechText(screen) {
    var parts = [];
    if (screen === "home") {
      parts.push(t("home.title"));
      parts.push(t("home.intro"));
      parts.push(t("home.reassurance"));
    } else if (screen === "signs") {
      parts.push(t("signs.title"));
      parts.push(t("signs.lead"));
      var listRes = resolveList("signs.items");
      listRes.items.forEach(function (item, idx) {
        var enItem = findEnItemById("signs.items", item && item.id, idx);
        var title = resolveObjectField(item, enItem, "title").text;
        var body = resolveObjectField(item, enItem, "body").text;
        parts.push((idx + 1) + ". " + title + ". " + body);
      });
      parts.push(t("signs.closingNote"));
    }
    return parts.filter(Boolean).join(" ");
  }

  function speakWithVoice(voice, langCode, text) {
    var targetTag = VOICE_LANG_TAGS[langCode] || "en-IN";
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang || targetTag;
    utterance.rate = 0.94;

    utterance.onend = function () {
      state.isSpeaking = false;
      updateVoiceUiOnly();
    };

    utterance.onerror = function () {
      state.isSpeaking = false;
      state.voiceMessageKey = "voice.noVoice";
      updateVoiceUiOnly();
    };

    state.voiceMessageKey = "";
    state.isSpeaking = true;
    updateVoiceUiOnly();

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch (_err) {
      state.isSpeaking = false;
      state.voiceMessageKey = "voice.unsupported";
      updateVoiceUiOnly();
    }
  }

  function handleVoiceToggle() {
    if (state.isSpeaking) {
      stopSpeaking(false);
      state.voiceMessageKey = "";
      updateVoiceUiOnly();
      return;
    }

    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      state.voiceMessageKey = "voice.unsupported";
      updateVoiceUiOnly();
      return;
    }

    var langCode = state.lang;
    var text = getScreenSpeechText(state.screen);
    if (!text) {
      return;
    }

    var existingVoice = findVoiceForLang(langCode);
    if (existingVoice) {
      speakWithVoice(existingVoice, langCode, text);
      return;
    }

    var availableVoices = window.speechSynthesis.getVoices() || [];
    if (availableVoices.length > 0) {
      state.isSpeaking = false;
      state.voiceMessageKey = "voice.noVoice";
      updateVoiceUiOnly();
      return;
    }

    // Some browsers populate voices asynchronously on first access.
    clearVoiceWaiter();
    var decided = false;

    function finishCheck() {
      if (decided) {
        return;
      }
      decided = true;
      clearVoiceWaiter();
      if (state.lang !== langCode) {
        return;
      }
      var voice = findVoiceForLang(langCode);
      if (voice) {
        speakWithVoice(voice, langCode, text);
      } else {
        state.isSpeaking = false;
        state.voiceMessageKey = "voice.noVoice";
        updateVoiceUiOnly();
      }
    }

    activeVoiceWaiter = finishCheck;
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", finishCheck);
    }
    voiceCheckTimer = window.setTimeout(finishCheck, 400);
  }

  function buildVoiceControl() {
    var btnText = state.isSpeaking ? t("voice.stop") : t("voice.listen");
    var btn = el(
      "button",
      {
        type: "button",
        className: "voice-btn",
        id: "voice-toggle-btn",
        "aria-pressed": state.isSpeaking ? "true" : "false",
        onClick: handleVoiceToggle
      },
      [
        state.isSpeaking ? iconStop() : iconSpeaker(),
        el("span", { text: btnText })
      ]
    );

    var noteText = "";
    if (state.isSpeaking) {
      noteText = t("voice.reading");
    } else if (state.voiceMessageKey) {
      noteText = t(state.voiceMessageKey);
    }

    var children = [btn];
    if (noteText) {
      children.push(
        el("p", {
          className: "voice-note",
          id: "voice-status-note",
          role: "status",
          "aria-live": "polite",
          text: noteText
        })
      );
    }

    return el(
      "div",
      {
        className: "voice-bar no-print",
        role: "region",
        "aria-label": t("voice.groupLabel")
      },
      children
    );
  }

  function updateVoiceUiOnly() {
    var oldBar = document.querySelector(".voice-bar");
    if (!oldBar || !oldBar.parentNode) {
      return;
    }
    var newBar = buildVoiceControl();
    oldBar.parentNode.replaceChild(newBar, oldBar);
  }

  /* ---- Navigation & language switching ---- */

  function setLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1 || lang === state.lang) {
      return;
    }
    stopSpeaking(false);
    state.voiceMessageKey = "";
    state.clearedNotice = false;
    state.lang = lang;
    saveSessionLang(lang);
    render();
  }

  function setScreen(screen, skipFocus) {
    if (SCREENS.indexOf(screen) === -1) {
      return;
    }
    stopSpeaking(false);
    state.voiceMessageKey = "";
    state.clearedNotice = false;
    state.screen = screen;

    if (window.location.hash !== "#" + screen) {
      try {
        window.history.pushState(null, "", "#" + screen);
      } catch (_err) {
        window.location.hash = screen;
      }
    }

    render();

    var mainEl = document.getElementById("main-content");
    if (mainEl && !skipFocus) {
      window.scrollTo(0, 0);
      mainEl.focus({ preventScroll: true });
    }
  }

  /* ---- Screen renderers ---- */

  function renderHome() {
    var pathsRes = resolveList("home.paths");

    var pathCards = pathsRes.items.map(function (item, idx) {
      var enItem = findEnItemById("home.paths", null, idx);
      var targetScreen = (item && item.screen) || (enItem && enItem.screen) || "signs";
      var titleRes = resolveObjectField(item, enItem, "title");
      var descRes = resolveObjectField(item, enItem, "description");

      var titleEl = el("span", { className: "path-card-title" });
      appendResolvedText(titleEl, titleRes);

      var descEl = el("span", { className: "path-card-desc" });
      appendResolvedText(descEl, descRes);

      return el(
        "button",
        {
          type: "button",
          className: "path-card",
          onClick: function () {
            setScreen(targetScreen);
          }
        },
        [titleEl, descEl]
      );
    });

    var introEl = el("p");
    appendResolvedText(introEl, resolveText("home.intro"));

    var reassuranceEl = el("p", { className: "reassurance-line" });
    appendResolvedText(reassuranceEl, resolveText("home.reassurance"));

    var headingEl = el("h1", { id: "screen-heading" });
    appendResolvedText(headingEl, resolveText("home.title"));

    var eyebrowEl = el("p", { className: "eyebrow" });
    appendResolvedText(eyebrowEl, resolveText("home.eyebrow"));

    var pathsHeadingEl = el("h2");
    appendResolvedText(pathsHeadingEl, resolveText("home.pathsHeading"));

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header" }, [
        eyebrowEl,
        headingEl,
        buildVoiceControl()
      ]),
      el("div", { className: "panel" }, [
        introEl
      ]),
      el("div", { className: "panel-tint" }, [
        reassuranceEl
      ]),
      el("div", { className: "actions-row" }, [
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: t("home.primaryCta"),
          onClick: function () {
            setScreen("signs");
          }
        }),
        el("button", {
          type: "button",
          className: "btn btn-secondary",
          text: t("home.secondaryCta"),
          onClick: function () {
            setScreen("noticed");
          }
        })
      ]),
      el("div", { className: "section-block" }, [
        pathsHeadingEl,
        el("div", { className: "paths-grid" }, pathCards)
      ])
    ]);
  }

  function renderSigns() {
    var listRes = resolveList("signs.items");
    var signNodes = listRes.items.map(function (item, idx) {
      var enItem = findEnItemById("signs.items", item && item.id, idx);
      var titleRes = resolveObjectField(item, enItem, "title");
      var bodyRes = resolveObjectField(item, enItem, "body");

      var h2 = el("h2");
      appendResolvedText(h2, titleRes);

      var p = el("p", { className: "sign-body" });
      appendResolvedText(p, bodyRes);

      return el("li", { className: "sign-card" }, [
        el("span", { className: "sign-index", text: String(idx + 1) + "." }),
        h2,
        p
      ]);
    });

    var titleRes = resolveText("signs.title");
    var h1 = el("h1", { id: "screen-heading" });
    appendResolvedText(h1, titleRes);

    var lead = el("p", { className: "lead" });
    appendResolvedText(lead, resolveText("signs.lead"));

    var closing = el("p");
    appendResolvedText(closing, resolveText("signs.closingNote"));

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header" }, [
        h1,
        lead,
        buildVoiceControl()
      ]),
      el("ol", { className: "signs-list" }, signNodes),
      el("div", { className: "panel-tint" }, [closing]),
      el("div", { className: "actions-row" }, [
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: t("signs.nextCta"),
          onClick: function () {
            setScreen("noticed");
          }
        })
      ])
    ]);
  }

  function renderNoticed() {
    var titleRes = resolveText("noticed.title");
    var h1 = el("h1", { id: "screen-heading" });
    appendResolvedText(h1, titleRes);

    var lead = el("p", { className: "lead" });
    appendResolvedText(lead, resolveText("noticed.lead"));

    var privacy = el("p");
    appendResolvedText(privacy, resolveText("noticed.privacyNote"));

    var ageInputId = "child-age-input";
    var ageInput = el("input", {
      type: "text",
      id: ageInputId,
      className: "text-input",
      placeholder: t("noticed.agePlaceholder"),
      value: state.notes.age,
      onInput: function (event) {
        state.notes.age = event.target.value;
        state.clearedNotice = false;
      }
    });
    ageInput.value = state.notes.age;

    var ageCard = el("div", { className: "field-card" }, [
      el("div", { className: "field-label-row" }, [
        el("label", { className: "field-label", for: ageInputId, text: t("noticed.ageLabel") }),
        el("span", { className: "field-optional", text: t("noticed.optionalLabel") })
      ]),
      ageInput
    ]);

    var promptsRes = resolveList("noticed.prompts");
    var promptCards = promptsRes.items.map(function (prompt, idx) {
      var enPrompt = findEnItemById("noticed.prompts", prompt && prompt.id, idx);
      var promptId = (prompt && prompt.id) || (enPrompt && enPrompt.id) || ("prompt-" + idx);
      var inputId = "note-" + promptId;
      var labelRes = resolveObjectField(prompt, enPrompt, "label");
      var hintRes = resolveObjectField(prompt, enPrompt, "hint");
      var placeholderText = resolveObjectField(prompt, enPrompt, "placeholder").text;

      var labelEl = el("label", { className: "field-label", for: inputId });
      appendResolvedText(labelEl, labelRes);

      var hintEl = el("p", { className: "field-hint", id: inputId + "-hint" });
      appendResolvedText(hintEl, hintRes);

      var textarea = el("textarea", {
        id: inputId,
        className: "text-area",
        rows: "3",
        placeholder: placeholderText,
        "aria-describedby": inputId + "-hint",
        onInput: function (event) {
          state.notes.prompts[promptId] = event.target.value;
          state.clearedNotice = false;
        }
      });
      textarea.value = state.notes.prompts[promptId] || "";

      return el("div", { className: "field-card" }, [
        el("div", { className: "field-label-row" }, [
          labelEl,
          el("span", { className: "field-optional", text: t("noticed.optionalLabel") })
        ]),
        hintEl,
        textarea
      ]);
    });

    var formNodes = [ageCard].concat(promptCards);

    var clearedStatus = null;
    if (state.clearedNotice) {
      clearedStatus = el("p", {
        className: "status-message",
        role: "status",
        "aria-live": "polite",
        text: t("noticed.clearedMsg")
      });
    }

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header" }, [
        h1,
        lead
      ]),
      el("div", { className: "panel-subtle" }, [privacy]),
      el("form", {
        className: "notes-form",
        onSubmit: function (e) { e.preventDefault(); }
      }, formNodes),
      clearedStatus,
      el("div", { className: "actions-row" }, [
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: t("noticed.reviewCta"),
          onClick: function () {
            setScreen("appointment");
          }
        }),
        el("button", {
          type: "button",
          className: "btn btn-quiet",
          text: t("noticed.clearBtn"),
          onClick: function () {
            state.notes = { age: "", prompts: {} };
            state.clearedNotice = true;
            render();
          }
        })
      ])
    ]);
  }

  function renderChecklist() {
    var h1 = el("h1", { id: "screen-heading" });
    appendResolvedText(h1, resolveText("checklist.title"));

    var lead = el("p", { className: "lead" });
    appendResolvedText(lead, resolveText("checklist.lead"));

    var explanation = el("p");
    appendResolvedText(explanation, resolveText("checklist.explanation"));

    var boundariesTitle = el("h2");
    appendResolvedText(boundariesTitle, resolveText("checklist.boundariesTitle"));

    var boundariesBody = el("p");
    appendResolvedText(boundariesBody, resolveText("checklist.boundariesBody"));

    var linksHeading = el("h2");
    appendResolvedText(linksHeading, resolveText("checklist.linksHeading"));

    var extNote = el("p", { className: "field-hint" });
    appendResolvedText(extNote, resolveText("checklist.externalNote"));

    var linksRes = resolveList("checklist.links");
    var linkItems = linksRes.items.map(function (link, idx) {
      var enLink = findEnItemById("checklist.links", link && link.id, idx);
      var titleRes = resolveObjectField(link, enLink, "title");
      var detailRes = resolveObjectField(link, enLink, "detail");
      var href = (link && link.url) || (enLink && enLink.url) || "https://www.mchatscreen.com/";

      var titleSpan = el("span", { className: "ext-link-title" });
      appendResolvedText(titleSpan, titleRes);

      var detailSpan = el("span", { className: "ext-link-detail" });
      appendResolvedText(detailSpan, detailRes);

      var icon = iconExternal();
      icon.setAttribute("class", "ext-link-icon");

      return el("li", null, [
        el("a", {
          className: "ext-link-card",
          href: href,
          target: "_blank",
          rel: "noopener noreferrer"
        }, [
          el("div", { className: "ext-link-text" }, [titleSpan, detailSpan]),
          icon
        ])
      ]);
    });

    var nextHeading = el("h2");
    appendResolvedText(nextHeading, resolveText("checklist.nextStepsHeading"));

    var nextBody = el("p");
    appendResolvedText(nextBody, resolveText("checklist.nextStepsBody"));

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header" }, [
        h1,
        lead
      ]),
      el("div", { className: "panel" }, [
        explanation
      ]),
      el("div", { className: "section-block" }, [
        linksHeading,
        extNote,
        el("ul", { className: "links-list" }, linkItems)
      ]),
      el("div", { className: "panel-tint section-block" }, [
        boundariesTitle,
        boundariesBody
      ]),
      el("div", { className: "panel section-block" }, [
        nextHeading,
        nextBody
      ])
    ]);
  }

  function renderAppointment() {
    var h1 = el("h1", { id: "screen-heading" });
    appendResolvedText(h1, resolveText("appointment.title"));

    var lead = el("p", { className: "lead" });
    appendResolvedText(lead, resolveText("appointment.lead"));

    var bringItems = resolveList("appointment.bringItems").items.map(function (text) {
      return el("li", { text: text });
    });

    var askRes = resolveList("appointment.askItems");
    var askItems = askRes.items.map(function (text) {
      return el("li", { text: text });
    });
    var askItemsForPrint = askRes.items.map(function (text) {
      return el("li", { text: text });
    });

    // Build printable one-page summary using the parent's in-memory session notes
    var ageText = (state.notes.age || "").trim();
    var ageValueEl = ageText
      ? el("span", { className: "summary-row-value", text: ageText })
      : el("span", { className: "summary-row-empty", text: t("appointment.summaryNotProvided") });

    var promptsRes = resolveList("noticed.prompts");
    var answeredEntries = [];
    promptsRes.items.forEach(function (prompt, idx) {
      var enPrompt = findEnItemById("noticed.prompts", prompt && prompt.id, idx);
      var promptId = (prompt && prompt.id) || (enPrompt && enPrompt.id) || ("prompt-" + idx);
      var val = (state.notes.prompts[promptId] || "").trim();
      if (val) {
        answeredEntries.push({
          label: resolveObjectField(prompt, enPrompt, "label").text,
          value: val
        });
      }
    });

    var noticedSummaryContent;
    if (answeredEntries.length > 0) {
      noticedSummaryContent = el(
        "div",
        { className: "summary-block" },
        answeredEntries.map(function (entry) {
          return el("div", { className: "summary-note-item" }, [
            el("span", { className: "summary-note-label", text: entry.label }),
            el("span", { className: "summary-note-value", text: entry.value })
          ]);
        })
      );
    } else {
      noticedSummaryContent = el("div", { className: "summary-block" }, [
        el("p", { className: "summary-row-empty", text: t("appointment.summaryNoNotesYet") }),
        el("div", { className: "blank-lines", "aria-hidden": "true" }, [
          el("div", { className: "blank-line" }),
          el("div", { className: "blank-line" }),
          el("div", { className: "blank-line" })
        ])
      ]);
    }

    var printSheet = el("article", { className: "print-sheet", id: "print-summary" }, [
      el("div", { className: "print-sheet-header" }, [
        el("p", { className: "print-sheet-title", text: t("appointment.summaryTitle") }),
        el("p", { className: "print-sheet-subtitle", text: t("appointment.summarySubtitle") })
      ]),
      el("div", { className: "summary-row" }, [
        el("span", { className: "summary-row-label", text: t("appointment.summaryAgeLabel") }),
        ageValueEl
      ]),
      el("div", { className: "summary-block" }, [
        el("h2", { text: t("appointment.summaryNoticedHeading") }),
        noticedSummaryContent
      ]),
      el("div", { className: "summary-block" }, [
        el("h2", { text: t("appointment.summaryQuestionsHeading") }),
        el("ul", { className: "plain-list" }, askItemsForPrint)
      ]),
      el("p", { className: "summary-disclaimer", text: t("appointment.summaryDisclaimer") })
    ]);

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header no-print" }, [
        h1,
        lead
      ]),
      el("div", { className: "panel section-block no-print" }, [
        el("h2", { text: t("appointment.bringTitle") }),
        el("ul", { className: "plain-list" }, bringItems)
      ]),
      el("div", { className: "panel section-block no-print" }, [
        el("h2", { text: t("appointment.askTitle") }),
        el("ul", { className: "plain-list" }, askItems)
      ]),
      el("div", { className: "section-block no-print" }, [
        el("h2", { text: t("appointment.summaryHeading") }),
        el("p", { className: "field-hint", text: t("appointment.summaryHint") }),
        el("div", { className: "actions-row" }, [
          el(
            "button",
            {
              type: "button",
              className: "btn btn-primary",
              onClick: function () {
                window.print();
              }
            },
            [iconPrint(), el("span", { text: t("appointment.printBtn") })]
          ),
          el("button", {
            type: "button",
            className: "btn btn-secondary",
            text: t("appointment.editNotesBtn"),
            onClick: function () {
              setScreen("noticed");
            }
          })
        ])
      ]),
      printSheet
    ]);
  }

  function renderAbout() {
    var h1 = el("h1", { id: "screen-heading" });
    appendResolvedText(h1, resolveText("about.title"));

    var coreLine = el("p", { className: "core-statement" });
    appendResolvedText(coreLine, resolveText("about.coreLine"));

    var isItems = resolveList("about.isItems").items.map(function (text) {
      return el("li", { text: text });
    });

    var isNotItems = resolveList("about.isNotItems").items.map(function (text) {
      return el("li", { text: text });
    });

    return el("section", { className: "screen", "aria-labelledby": "screen-heading" }, [
      el("div", { className: "screen-header" }, [h1]),
      el("div", { className: "panel-tint" }, [coreLine]),
      el("div", { className: "panel section-block" }, [
        el("h2", { text: t("about.isTitle") }),
        el("ul", { className: "plain-list" }, isItems)
      ]),
      el("div", { className: "panel section-block" }, [
        el("h2", { text: t("about.isNotTitle") }),
        el("ul", { className: "plain-list" }, isNotItems)
      ]),
      el("div", { className: "panel section-block" }, [
        el("h2", { text: t("about.privacyTitle") }),
        el("p", { text: t("about.privacyBody") })
      ]),
      el("div", { className: "panel section-block" }, [
        el("h2", { text: t("about.voiceTitle") }),
        el("p", { text: t("about.voiceBody") })
      ]),
      el("div", { className: "panel section-block" }, [
        el("h2", { text: t("about.creditTitle") }),
        el("p", { text: t("about.creditBody") })
      ])
    ]);
  }

  /* ---- Shell rendering ---- */

  function renderHeaderAndFooter() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    var skipLink = document.getElementById("skip-link");
    if (skipLink) {
      skipLink.textContent = t("skipToContent");
    }

    var brandBtn = document.getElementById("brand-button");
    if (brandBtn) {
      brandBtn.textContent = t("appName");
      brandBtn.onclick = function () {
        setScreen("home");
      };
    }

    var langSwitch = document.getElementById("lang-switch");
    if (langSwitch) {
      langSwitch.setAttribute("aria-label", t("langGroupLabel"));
      langSwitch.innerHTML = "";
      SUPPORTED_LANGS.forEach(function (langCode) {
        var btn = el("button", {
          type: "button",
          className: "lang-btn",
          lang: langCode,
          "aria-pressed": state.lang === langCode ? "true" : "false",
          text: t("langNames." + langCode),
          onClick: function () {
            setLanguage(langCode);
          }
        });
        langSwitch.appendChild(btn);
      });
    }

    var siteNav = document.getElementById("site-nav");
    if (siteNav) {
      siteNav.setAttribute("aria-label", t("navLabel"));
    }

    var navList = document.getElementById("nav-list");
    if (navList) {
      navList.innerHTML = "";
      SCREENS.forEach(function (screenId) {
        var navBtn = el("button", {
          type: "button",
          className: "nav-btn",
          "aria-current": state.screen === screenId ? "page" : null,
          text: t("nav." + screenId),
          onClick: function () {
            setScreen(screenId);
          }
        });
        navList.appendChild(navBtn);
      });
    }

    var footerName = document.getElementById("footer-app-name");
    if (footerName) {
      footerName.textContent = t("footer.appName");
    }
  }

  function render() {
    renderHeaderAndFooter();

    var root = document.getElementById("screen-root");
    if (!root) {
      return;
    }

    root.innerHTML = "";
    var view;
    if (state.screen === "signs") {
      view = renderSigns();
    } else if (state.screen === "noticed") {
      view = renderNoticed();
    } else if (state.screen === "checklist") {
      view = renderChecklist();
    } else if (state.screen === "appointment") {
      view = renderAppointment();
    } else if (state.screen === "about") {
      view = renderAbout();
    } else {
      view = renderHome();
    }
    root.appendChild(view);
  }

  window.addEventListener("hashchange", function () {
    var nextScreen = loadInitialScreen();
    if (nextScreen !== state.screen) {
      stopSpeaking(false);
      state.voiceMessageKey = "";
      state.clearedNotice = false;
      state.screen = nextScreen;
      render();
    }
  });

  window.addEventListener("beforeunload", function () {
    stopSpeaking(false);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
