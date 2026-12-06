/**
 * 拾光礼盒 · 前端交互层
 */
(function () {
  const {
    DEMO_STORIES,
    buildMemoryModel,
    loadLLMConfig,
    saveLLMConfig,
    polishLetterWithLLM,
    exportStandaloneGiftHTML
  } = window.MemoryGiftEngine;

  let currentPhotos = [];
  let currentModel = null;
  let toastTimer = null;

  const el = {
    demoBtns: document.querySelectorAll(".demo-btn"),
    fTitle: document.getElementById("fTitle"),
    fRecipient: document.getElementById("fRecipient"),
    fSender: document.getElementById("fSender"),
    fRelation: document.getElementById("fRelation"),
    fStyle: document.getElementById("fStyle"),
    fChatLog: document.getElementById("fChatLog"),
    photoDrop: document.getElementById("photoDrop"),
    photoInput: document.getElementById("photoInput"),
    chatFileInput: document.getElementById("chatFileInput"),
    thumbStrip: document.getElementById("thumbStrip"),
    buildBtn: document.getElementById("buildBtn"),
    previewTitle: document.getElementById("previewTitle"),
    previewMeta: document.getElementById("previewMeta"),
    stDays: document.getElementById("stDays"),
    stMsgs: document.getElementById("stMsgs"),
    stNodes: document.getElementById("stNodes"),
    kwCloud: document.getElementById("kwCloud"),
    timelineBox: document.getElementById("timelineBox"),
    letterPaper: document.getElementById("letterPaper"),
    gtabs: document.querySelectorAll(".gtab"),
    gpanels: document.querySelectorAll(".gpanel"),
    exportHtmlBtn: document.getElementById("exportHtmlBtn"),
    printPdfBtn: document.getElementById("printPdfBtn"),
    polishBtn: document.getElementById("polishBtn"),
    copyLetterBtn: document.getElementById("copyLetterBtn"),
    openLlmBtn: document.getElementById("openLlmBtn"),
    llmStatusText: document.getElementById("llmStatusText"),
    llmModal: document.getElementById("llmModal"),
    closeLlmBtn: document.getElementById("closeLlmBtn"),
    llmEnabled: document.getElementById("llmEnabled"),
    llmBaseUrl: document.getElementById("llmBaseUrl"),
    llmModel: document.getElementById("llmModel"),
    llmKey: document.getElementById("llmKey"),
    saveLlmBtn: document.getElementById("saveLlmBtn"),
    toast: document.getElementById("toast")
  };

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2400);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderThumbs() {
    el.thumbStrip.innerHTML = "";
    currentPhotos.forEach((p, idx) => {
      const div = document.createElement("div");
      div.className = "thumb-item";
      div.innerHTML = `<img src="${p.dataUrl}" alt="${esc(p.caption)}"/><button class="thumb-del" title="移除">×</button>`;
      div.querySelector(".thumb-del").addEventListener("click", () => {
        currentPhotos.splice(idx, 1);
        renderThumbs();
        rebuildGift(false);
      });
      el.thumbStrip.appendChild(div);
    });
  }

  function loadDemo(key, notify) {
    const d = DEMO_STORIES[key];
    if (!d) return;
    el.demoBtns.forEach((b) => b.classList.toggle("active", b.dataset.demo === key));
    el.fTitle.value = d.title;
    el.fRecipient.value = d.recipient;
    el.fSender.value = d.sender;
    el.fRelation.value = d.relation;
    el.fStyle.value = d.style;
    el.fChatLog.value = d.chatLog;
    currentPhotos = d.photos.map((p) => ({ ...p }));
    renderThumbs();
    rebuildGift(false);
    if (notify) showToast(`已切换演示主题：${d.label}`);
  }

  const DRAFT_KEY = "memory_gift_draft_v2";

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        title: el.fTitle.value,
        recipient: el.fRecipient.value,
        sender: el.fSender.value,
        relation: el.fRelation.value,
        style: el.fStyle.value,
        chatLog: el.fChatLog.value,
        photos: currentPhotos
      }));
    } catch {}
  }

  function rebuildGift(notify) {
    saveDraft();
    currentModel = buildMemoryModel({
      title: el.fTitle.value.trim(),
      recipient: el.fRecipient.value.trim(),
      sender: el.fSender.value.trim(),
      relation: el.fRelation.value,
      style: el.fStyle.value,
      chatLog: el.fChatLog.value,
      photos: currentPhotos
    });
    renderPreview(currentModel);
    if (notify) showToast("专属拾光纪念礼盒已生成并自动保存到本地！");
  }

  function renderPreview(m) {
    el.previewTitle.textContent = m.title;
    el.previewMeta.textContent = `送给 ${m.recipient} · 来自 ${m.sender}（${m.relation}）`;
    el.stDays.textContent = `${m.spanDays} 天`;
    el.stMsgs.textContent = `${m.messageCount} 条`;
    el.stNodes.textContent = `${m.milestoneCount} 章`;

    el.kwCloud.innerHTML = m.keywords.map((k) => `<span class="kw-tag"># ${esc(k)}</span>`).join("");

    el.timelineBox.innerHTML = "";
    if (!m.timeline.length) {
      el.timelineBox.innerHTML = `<div style="text-align:center;color:var(--text-3);padding:30px;">请粘贴至少一条聊天记录或故事文字</div>`;
    } else {
      m.timeline.forEach((node) => {
        const card = document.createElement("article");
        card.className = "tl-item";
        card.innerHTML = `
          <div class="tl-date">📅 ${esc(node.date)}</div>
          <div class="tl-title serif">${esc(node.chapterTitle)}</div>
          <div class="tl-body">
            ${node.photo ? `<div class="tl-polaroid"><img src="${node.photo.dataUrl}" alt="${esc(node.photo.caption)}"/><span>${esc(node.photo.caption)}</span></div>` : ""}
            <div class="tl-quotes">
              ${node.messages.map((msg) => `<div class="quote-bubble"><b>${esc(msg.speaker)}：</b>${esc(msg.text)}</div>`).join("")}
            </div>
          </div>
        `;
        el.timelineBox.appendChild(card);
      });
    }

    el.letterPaper.textContent = m.letter;
  }

  // Events
  el.demoBtns.forEach((b) => b.addEventListener("click", () => loadDemo(b.dataset.demo, true)));
  el.buildBtn.addEventListener("click", () => rebuildGift(true));
  el.fStyle.addEventListener("change", () => rebuildGift(false));

  el.gtabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.gtab;
      el.gtabs.forEach((t) => t.classList.toggle("active", t === btn));
      el.gpanels.forEach((p) => p.classList.toggle("active", p.id === `gpanel-${id}`));
    });
  });

  // Upload .txt chat log file (UTF-8 / GB18030 auto-detect)
  if (el.chatFileInput) {
    el.chatFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const buf = reader.result;
        let text = new TextDecoder("utf-8", { fatal: false }).decode(buf);
        if (text.includes("\uFFFD")) {
          try { text = new TextDecoder("gb18030").decode(buf); } catch {}
        }
        el.fChatLog.value = text.slice(0, 20000);
        el.demoBtns.forEach((b) => b.classList.remove("active"));
        rebuildGift(false);
        showToast(`已从 ${file.name} 本地导入聊天记录！`);
      };
      reader.readAsArrayBuffer(file);
    });
  }

  // Upload multiple photos with client-side resize
  el.photoDrop.addEventListener("click", () => el.photoInput.click());
  el.photoInput.addEventListener("change", (e) => {
    const files = [...(e.target.files || [])].slice(0, 8);
    if (!files.length) return;
    let loaded = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const cv = document.createElement("canvas");
          const maxSide = 520;
          const sc = Math.min(1, maxSide / Math.max(img.width, img.height));
          cv.width = Math.round(img.width * sc);
          cv.height = Math.round(img.height * sc);
          cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
          currentPhotos.unshift({
            caption: file.name.replace(/\.[^.]+$/, "").slice(0, 14),
            dataUrl: cv.toDataURL("image/jpeg", 0.8)
          });
          loaded++;
          if (loaded === files.length) {
            renderThumbs();
            rebuildGift(false);
            showToast(`已导入 ${files.length} 张本地照片并自动配对时间轴！`);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  });

  // Export standalone interactive HTML gift
  el.exportHtmlBtn.addEventListener("click", () => {
    if (!currentModel) return;
    const html = exportStandaloneGiftHTML(currentModel);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentModel.title.replace(/[^\u4e00-\u9fa5A-Za-z0-9_-]/g, "").slice(0, 20) || "拾光礼盒"}_互动纪念网页.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出可发给 TA 拆封的独立互动纪念网页 (.html)！");
  });

  el.printPdfBtn.addEventListener("click", () => window.print());
  el.copyLetterBtn.addEventListener("click", () => {
    navigator.clipboard?.writeText(el.letterPaper.textContent).catch(() => {});
    showToast("已复制纪念长信！");
  });

  // AI Polish Letter (Real LLM if configured, else switches literary variation locally)
  el.polishBtn.addEventListener("click", async () => {
    if (!currentModel) return;
    el.gtabs.forEach((t) => t.classList.toggle("active", t.dataset.gtab === "letter"));
    el.gpanels.forEach((p) => p.classList.toggle("active", p.id === "gpanel-letter"));

    const cfg = loadLLMConfig();
    if (cfg.enabled && cfg.apiKey && cfg.baseUrl) {
      el.polishBtn.disabled = true;
      el.polishBtn.textContent = "✨ 真实大模型创作中...";
      try {
        const refined = await polishLetterWithLLM(currentModel, cfg);
        currentModel.letter = refined;
        el.letterPaper.textContent = refined;
        showToast(`已由真实大模型 ${cfg.model} 完成深度润色！`);
      } catch (err) {
        showToast(`真实模型暂不可达（${err.message}），已保留本地文艺版`);
      } finally {
        el.polishBtn.disabled = false;
        el.polishBtn.textContent = "✨ AI 深度润色长信";
      }
    } else {
      const styles = ["warm", "playful", "family"];
      const next = styles[(styles.indexOf(el.fStyle.value) + 1) % styles.length];
      el.fStyle.value = next;
      rebuildGift(false);
      showToast("已为你切换新的文艺信件润色版本（右上角可接入 Qwen/DeepSeek 真实大模型）");
    }
  });

  // LLM Config Modal
  function syncLlmBadge() {
    const cfg = loadLLMConfig();
    const live = cfg.enabled && Boolean(cfg.apiKey);
    el.openLlmBtn.classList.toggle("live-llm", live);
    el.llmStatusText.textContent = live ? `真模型 · ${cfg.model}` : "本地文艺引擎";
  }
  el.openLlmBtn.addEventListener("click", () => {
    const cfg = loadLLMConfig();
    el.llmEnabled.checked = !!cfg.enabled;
    el.llmBaseUrl.value = cfg.baseUrl || "https://dashscope.aliyuncs.com/compatible-mode/v1";
    el.llmModel.value = cfg.model || "qwen-plus";
    el.llmKey.value = cfg.apiKey || "";
    el.llmModal.classList.add("open");
  });
  el.closeLlmBtn.addEventListener("click", () => el.llmModal.classList.remove("open"));
  el.llmModal.addEventListener("click", (e) => { if (e.target === el.llmModal) el.llmModal.classList.remove("open"); });
  el.saveLlmBtn.addEventListener("click", () => {
    saveLLMConfig({
      enabled: el.llmEnabled.checked,
      baseUrl: el.llmBaseUrl.value.trim(),
      model: el.llmModel.value.trim() || "qwen-plus",
      apiKey: el.llmKey.value.trim()
    });
    syncLlmBadge();
    el.llmModal.classList.remove("open");
    showToast("真实大模型润色配置已保存！");
  });

  // Init: restore saved local draft if present, otherwise load dynamic-date couple demo
  syncLlmBadge();
  const savedDraft = (() => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch { return null; } })();
  if (savedDraft && savedDraft.chatLog) {
    el.fTitle.value = savedDraft.title || "";
    el.fRecipient.value = savedDraft.recipient || "";
    el.fSender.value = savedDraft.sender || "";
    el.fRelation.value = savedDraft.relation || "恋人";
    el.fStyle.value = savedDraft.style || "warm";
    el.fChatLog.value = savedDraft.chatLog || "";
    currentPhotos = Array.isArray(savedDraft.photos) ? savedDraft.photos : [];
    renderThumbs();
    rebuildGift(false);
  } else {
    loadDemo("couple", false);
  }
})();
