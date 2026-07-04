(() => {
  "use strict";
  if (document.querySelector("#html-reader-player")) return;

  const config = Object.assign({
    root: "main",
    selector: "article h1,article h2,article h3,article p,article blockquote,.reader-content h1,.reader-content h2,.reader-content h3,.reader-content p",
    exclude: "nav,aside,figure,figcaption,.references,.footnotes,.ref,cite,[data-no-read]",
    lang: "zh-CN",
    autoScroll: true
  }, window.HTML_READING_PLAYER_CONFIG || {});

  const root = document.querySelector(config.root) || document.body;
  const readable = [...root.querySelectorAll(config.selector)].filter(el =>
    !el.closest(config.exclude) && el.textContent.trim().length > 1
  );
  if (!readable.length) return;

  const player = document.createElement("div");
  player.id = "html-reader-player";
  player.className = "html-reader-player";
  player.setAttribute("role", "region");
  player.setAttribute("aria-label", "正文朗读播放器");
  player.setAttribute("data-no-read", "");
  player.innerHTML = `
    <button class="html-reader-toggle" type="button" aria-pressed="false">▶ 开始朗读</button>
    <label class="html-reader-progress" aria-label="朗读进度">
      <input type="range" min="0" max="1000" value="0" step="1">
      <output>0%</output>
    </label>
    <select class="html-reader-rate" aria-label="朗读速度">
      <option value="0.8">0.8×</option><option value="1" selected>1.0×</option>
      <option value="1.25">1.25×</option><option value="1.5">1.5×</option>
      <option value="2">2.0×</option>
    </select>
    <button class="html-reader-reset" type="button" title="回到开头" aria-label="停止并回到开头">↺ 重置</button>
    <div class="html-reader-status" aria-live="polite">从正文开头开始朗读</div>`;
  document.body.appendChild(player);
  document.body.classList.add("html-reader-active");

  const synth = window.speechSynthesis;
  const toggle = player.querySelector(".html-reader-toggle");
  const seek = player.querySelector('input[type="range"]');
  const percent = player.querySelector("output");
  const rate = player.querySelector("select");
  const reset = player.querySelector(".html-reader-reset");
  const status = player.querySelector(".html-reader-status");
  readable.forEach(el => el.classList.add("html-reader-readable"));

  const blocks = readable.map((el, index) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const parts = [];
    let node;
    let raw = "";
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest(config.exclude)) continue;
      const start = raw.length;
      raw += node.data;
      parts.push({ node, start, end: raw.length });
    }
    const shift = raw.length - raw.trimStart().length;
    return { el, index, text: raw.trim(), parts, shift, start: 0 };
  }).filter(block => block.text.length);

  let total = 0;
  blocks.forEach(block => {
    block.start = total;
    total += block.text.length;
  });
  let blockIndex = 0;
  let charOffset = 0;
  let state = "idle";
  let token = 0;
  let dragging = false;
  let voices = [];

  const loadVoices = () => { voices = synth?.getVoices?.() || []; };
  if (synth) {
    loadVoices();
    synth.addEventListener?.("voiceschanged", loadVoices);
  }

  const canHighlight = !!(window.CSS?.highlights && window.Highlight);
  const clearHighlight = () => {
    if (canHighlight) CSS.highlights.delete("html-reader-current");
  };
  const showSentence = (block, offset = 0) => {
    if (!canHighlight || !block) return false;
    const punctuation = "。！？!?；;\n";
    let from = 0;
    for (let i = Math.min(offset - 1, block.text.length - 1); i >= 0; i--) {
      if (punctuation.includes(block.text[i])) { from = i + 1; break; }
    }
    let to = block.text.length;
    for (let i = Math.max(0, offset); i < block.text.length; i++) {
      if (punctuation.includes(block.text[i])) { to = i + 1; break; }
    }
    const rawFrom = from + block.shift;
    const rawTo = to + block.shift;
    const startPart = block.parts.find(part => rawFrom >= part.start && rawFrom <= part.end);
    const endPart = block.parts.find(part => rawTo >= part.start && rawTo <= part.end) ||
      block.parts[block.parts.length - 1];
    if (!startPart || !endPart) return false;
    const range = document.createRange();
    range.setStart(startPart.node, Math.min(rawFrom - startPart.start, startPart.node.length));
    range.setEnd(endPart.node, Math.min(rawTo - endPart.start, endPart.node.length));
    CSS.highlights.set("html-reader-current", new Highlight(range));
    return true;
  };

  const setCurrent = (index, offset = 0) => {
    clearHighlight();
    const highlighted = showSentence(blocks[index], offset);
    readable.forEach((el, i) =>
      el.classList.toggle("html-reader-current", !highlighted && i === index)
    );
    const current = blocks[index];
    if (!current) return;
    status.textContent = `正在朗读：${current.text.slice(0, 32)}${current.text.length > 32 ? "…" : ""}`;
    if (config.autoScroll) current.el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const updateProgress = absolute => {
    const value = total ? Math.round(Math.max(0, Math.min(total, absolute)) / total * 1000) : 0;
    if (!dragging) seek.value = String(value);
    percent.value = `${Math.round(value / 10)}%`;
    percent.textContent = percent.value;
  };
  const updateButton = () => {
    if (state === "playing") {
      toggle.textContent = "Ⅱ 暂停";
      toggle.setAttribute("aria-pressed", "true");
    } else if (state === "paused") {
      toggle.textContent = "▶ 继续";
      toggle.setAttribute("aria-pressed", "false");
    } else {
      toggle.textContent = "▶ 开始朗读";
      toggle.setAttribute("aria-pressed", "false");
    }
  };
  const finish = () => {
    state = "idle";
    blockIndex = 0;
    charOffset = 0;
    clearHighlight();
    readable.forEach(el => el.classList.remove("html-reader-current"));
    updateProgress(total);
    status.textContent = "正文朗读完毕，可拖动进度再次开始";
    updateButton();
  };

  const speakBlock = () => {
    if (!synth || state !== "playing") return;
    if (blockIndex >= blocks.length) { finish(); return; }
    const block = blocks[blockIndex];
    const ownToken = ++token;
    setCurrent(blockIndex, charOffset);
    const utterance = new SpeechSynthesisUtterance(block.text.slice(charOffset));
    const chinese = voices.find(v => /^zh(-|_)/i.test(v.lang)) ||
      voices.find(v => /Chinese|中文|普通话/i.test(v.name));
    if (chinese) utterance.voice = chinese;
    utterance.lang = chinese?.lang || config.lang;
    utterance.rate = Number(rate.value);
    utterance.pitch = 1;
    utterance.onboundary = event => {
      if (ownToken !== token || dragging) return;
      showSentence(block, charOffset + event.charIndex);
      updateProgress(block.start + charOffset + event.charIndex);
    };
    utterance.onend = () => {
      if (ownToken !== token || state !== "playing") return;
      blockIndex += 1;
      charOffset = 0;
      updateProgress(blocks[blockIndex]?.start ?? total);
      speakBlock();
    };
    utterance.onerror = event => {
      if (ownToken !== token || event.error === "canceled" || event.error === "interrupted") return;
      state = "idle";
      status.textContent = "朗读被浏览器中断，请点击继续";
      updateButton();
    };
    synth.speak(utterance);
  };
  const startAtCurrent = () => {
    if (!synth) return;
    synth.cancel();
    state = "playing";
    updateProgress(blocks[blockIndex]?.start + charOffset || 0);
    updateButton();
    speakBlock();
  };
  const seekTo = (value, autoplay) => {
    const absolute = Math.round(Number(value) / 1000 * total);
    let next = blocks.findIndex((block, i) => {
      const end = blocks[i + 1]?.start ?? total;
      return absolute >= block.start && absolute < end;
    });
    if (next < 0) next = Math.max(0, blocks.length - 1);
    token += 1;
    synth?.cancel();
    blockIndex = next;
    charOffset = Math.max(0, absolute - blocks[next].start);
    updateProgress(absolute);
    setCurrent(blockIndex, charOffset);
    if (autoplay) {
      state = "playing";
      updateButton();
      speakBlock();
    } else {
      state = "paused";
      status.textContent = "已定位，点击继续朗读";
      updateButton();
    }
  };

  if (!synth || !window.SpeechSynthesisUtterance) {
    [toggle, seek, rate, reset].forEach(control => { control.disabled = true; });
    status.textContent = "当前浏览器不支持网页语音朗读";
    return;
  }
  toggle.addEventListener("click", () => {
    if (state === "playing") {
      synth.pause();
      state = "paused";
      status.textContent = "已暂停";
      updateButton();
    } else if (state === "paused" && synth.paused) {
      synth.resume();
      state = "playing";
      updateButton();
    } else {
      startAtCurrent();
    }
  });
  seek.addEventListener("input", () => {
    dragging = true;
    const value = Number(seek.value);
    percent.value = `${Math.round(value / 10)}%`;
    percent.textContent = percent.value;
  });
  seek.addEventListener("change", () => {
    const wasPlaying = state === "playing";
    dragging = false;
    seekTo(seek.value, wasPlaying);
  });
  rate.addEventListener("change", () => {
    if (state === "playing") startAtCurrent();
  });
  reset.addEventListener("click", () => {
    token += 1;
    synth.cancel();
    state = "idle";
    blockIndex = 0;
    charOffset = 0;
    clearHighlight();
    readable.forEach(el => el.classList.remove("html-reader-current"));
    updateProgress(0);
    status.textContent = "已回到开头";
    updateButton();
  });
  addEventListener("beforeunload", () => synth.cancel());
  updateProgress(0);
  updateButton();
})();
