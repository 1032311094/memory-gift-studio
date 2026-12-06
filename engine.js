/**
 * 拾光礼盒 · 聊天记录与照片 AI 纪念礼物引擎
 * 100% 本地解析 + 互动纪念网页打包导出 + 真实大模型深度故事润色双引擎
 */

function makePolaroidSvg(c1, c2, emoji, caption) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#g)"/>
    <circle cx="320" cy="70" r="65" fill="rgba(255,255,255,0.18)"/>
    <circle cx="70" cy="240" r="90" fill="rgba(255,255,255,0.12)"/>
    <text x="200" y="148" text-anchor="middle" font-size="78">${emoji}</text>
    <text x="200" y="232" text-anchor="middle" font-size="24" font-weight="700" fill="#ffffff" font-family="PingFang SC, sans-serif">${caption}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function relDate(daysAgo, hm) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return hm ? `${s} ${hm}` : s;
}

function buildDemoStories() {
  return {
    couple: {
      key: "couple",
      label: "💑 恋爱周年 · 深夜晚安回忆录",
      title: "致林夏：我们一起走过的 365 个晴天",
      recipient: "亲爱的林夏",
      sender: "永远站在你这边的阿哲",
      relation: "恋人",
      style: "warm",
      photos: [
        { caption: "初遇雨夜的咖啡馆", dataUrl: makePolaroidSvg("#E07A5F", "#F2CC8F", "☕", "初遇雨夜的咖啡馆") },
        { caption: "第一次看海的日落", dataUrl: makePolaroidSvg("#C95B4B", "#F4A261", "🌅", "第一次一起看日落") },
        { caption: "跨年烟花下的约定", dataUrl: makePolaroidSvg("#3D405B", "#C95B4B", "🎆", "跨年烟花下的约定") },
        { caption: "一起做饭的小周末", dataUrl: makePolaroidSvg("#4F772D", "#90A955", "🍲", "烟火气的小周末") }
      ],
      chatLog: `${relDate(365, "21:18")} 阿哲: 外面突然下大雨了，你带伞了吗？我在地铁口咖啡店等你呀
${relDate(365, "21:20")} 林夏: 没带呜呜，刚出站就看到你举着两杯热拿铁，那一刻突然觉得冬天也没那么冷了
${relDate(295, "18:40")} 阿哲: 偷偷订了靠海的民宿，明天一早我们去看海上日出！
${relDate(295, "18:42")} 林夏: 笨蛋，明明昨晚还说要加班，结果行李都帮我收拾好了，太幸福啦
${relDate(219, "19:30")} 林夏: 今天第一次挑战番茄牛腩，虽然稍微咸了一点点哈哈
${relDate(219, "19:32")} 阿哲: 胡说，我连汤都拌饭吃光了！以后每个周末我都给你打下手
${relDate(108, "23:12")} 阿哲: 加班到这么晚辛苦啦，门口外卖袋里放了热豆浆和暖宝宝，回家趁热喝
${relDate(108, "23:15")} 林夏: 谢谢你总是记得我所有的碎碎念，有你在真好，晚安呀
${relDate(0, "00:01")} 阿哲: 一周年快乐！这一年我们说了三百多次晚安，未来还有很多个一年要一起走`
    },
    friends: {
      key: "friends",
      label: "🎓 闺蜜毕业 · 四年青春时光机",
      title: "给 406 宿舍的毕业纪念册",
      recipient: "最好的拍档小满",
      sender: "陪你熬夜吃烧烤的周周",
      relation: "挚友",
      style: "playful",
      photos: [
        { caption: "军训晒黑的合照", dataUrl: makePolaroidSvg("#2A9D8F", "#8AB17D", "📸", "大一军训合影") },
        { caption: "图书馆冲刺期末周", dataUrl: makePolaroidSvg("#457B9D", "#A8DADC", "📚", "期末周通宵战友") },
        { caption: "毕业晚会的荧光海", dataUrl: makePolaroidSvg("#9B5DE5", "#F15BB5", "🎓", "毕业快乐不散场") }
      ],
      chatLog: `${relDate(1010, "22:10")} 周周: 军训第一天腿已经不是自己的了，楼下小卖部冰西瓜走起？
${relDate(1010, "22:11")} 小满: 必须冲！你占位置我带勺子，咱俩这辈子锁死了
${relDate(730, "01:40")} 小满: 高数重点我都整理成思维导图发你了，撑住，考完去吃火锅！
${relDate(730, "01:43")} 周周: 救命恩人！没有你我肯定挂科，明天烤肉我请客！
${relDate(240, "16:20")} 周周: 毕业旅行第一站成功打卡海边，风把头发吹成梅超风也要拍一百张
${relDate(3, "23:55")} 小满: 虽然以后在不同城市上班了，但不管什么时候受委屈了，随时打给我，我永远接你电话！`
    },
    parents: {
      key: "parents",
      label: "🏡 致爸妈 · 家庭群里的温柔碎碎念",
      title: "家书拾光：藏在微信群里的爱",
      recipient: "亲爱的爸爸妈妈",
      sender: "一直牵挂你们的孩子",
      relation: "家人",
      style: "family",
      photos: [
        { caption: "年夜饭满满一桌菜", dataUrl: makePolaroidSvg("#B84A39", "#E09F3E", "🥟", "热气腾腾年夜饭") },
        { caption: "阳台上爸爸养的兰花", dataUrl: makePolaroidSvg("#386641", "#A7C957", "🌿", "阳台盛开的兰花") },
        { caption: "一起逛公园的午后", dataUrl: makePolaroidSvg("#BC6C25", "#DDA15E", "☀️", "温暖的午后散步") }
      ],
      chatLog: `${relDate(320, "08:12")} 妈妈: 天气预报说明天降温十度，厚秋裤和羽绒服记得拿出来穿，别耍帅着凉
${relDate(320, "08:20")} 我: 知道啦妈，已经套上秋裤了，你们在家也要注意保暖
${relDate(240, "17:30")} 爸爸: 酱牛肉和饺子馅我都提前卤好了，高铁快到站发个消息，我去出站口接你
${relDate(240, "17:35")} 我: 爸你别在寒风里等太久，我出站给你打电话！
${relDate(140, "12:10")} 妈妈: 寄了一箱家里现摘的樱桃和腊肠，明天中午到，记得跟同事分着吃
${relDate(2, "20:45")} 我: 翻看聊天记录才发现，你们每天问我“吃饭了吗”，就是这世上最踏实的安全感`
    }
  };
}

const DEMO_STORIES = buildDemoStories();

const WARM_KEYWORDS = [
  "晚安", "幸福", "谢谢", "一起", "温暖", "记得", "开心", "火锅", "日出", "回家",
  "保暖", "加油", "永远", "喜欢", "陪伴", "安全感", "毕业", "周末", "纪念", "快乐", "接你", "等你"
];

/**
 * 解析微信/支付宝/自由格式聊天记录
 */
function parseChatLog(rawText) {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n").map((s) => s.trim()).filter(Boolean);
  const messages = [];
  let lastDate = "美好一天";

  for (const line of lines) {
    const m = line.match(/^(\d{4}[-/.]\d{1,2}[-/.]\d{1,2})(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?\s+([^:：]{1,14})[:：]\s*(.+)$/);
    if (m) {
      lastDate = m[1].replace(/[/.]/g, "-");
      messages.push({ date: lastDate, speaker: m[2].trim(), text: m[3].trim() });
      continue;
    }
    const m2 = line.match(/^([^:：]{1,12})[:：]\s*(.+)$/);
    if (m2) {
      messages.push({ date: lastDate, speaker: m2[1].trim(), text: m2[2].trim() });
    } else if (line.length >= 4) {
      messages.push({ date: lastDate, speaker: "回忆片段", text: line });
    }
  }
  return messages;
}

/**
 * 自动整理回忆时间轴、高频暖心词与里程碑
 */
function buildMemoryModel(config) {
  const messages = parseChatLog(config.chatLog || "");
  const byDate = new Map();
  messages.forEach((m) => {
    if (!byDate.has(m.date)) byDate.set(m.date, []);
    byDate.get(m.date).push(m);
  });

  const dates = [...byDate.keys()].sort();
  let spanDays = Math.max(1, dates.length * 30);
  const validDates = dates.filter((d) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(d)).map((d) => new Date(d));
  if (validDates.length >= 2) {
    spanDays = Math.max(1, Math.round((validDates[validDates.length - 1] - validDates[0]) / 86400000) + 1);
  }

  // 提取暖心关键词
  const fullText = messages.map((m) => m.text).join(" ");
  const keywords = WARM_KEYWORDS.filter((w) => fullText.includes(w));
  if (keywords.length < 4) {
    keywords.push("珍贵瞬间", "并肩同行", "独家记忆", "时光留声");
  }

  // 生成时间轴章节并自动匹配照片
  const photos = config.photos || [];
  const chapterHints = ["初见微光", "心动日常", "并肩时刻", "温暖守候", "时光铭记", "未完待续"];
  const timeline = dates.map((d, idx) => {
    const msgs = byDate.get(d);
    const photo = photos.length ? photos[idx % photos.length] : null;
    const firstSnippet = msgs[0]?.text?.slice(0, 14) || "珍藏回忆";
    return {
      date: d,
      chapterTitle: `${chapterHints[idx % chapterHints.length]} · ${firstSnippet}${msgs[0]?.text?.length > 14 ? "…" : ""}`,
      messages: msgs,
      photo
    };
  });

  const letter = composeLocalLetter(config, { messages, timeline, spanDays, keywords });

  return {
    title: config.title || "我们的拾光纪念册",
    recipient: config.recipient || "最珍贵的你",
    sender: config.sender || "用心记录时光的我",
    relation: config.relation || "挚爱",
    style: config.style || "warm",
    messageCount: messages.length,
    milestoneCount: timeline.length,
    spanDays,
    keywords: [...new Set(keywords)].slice(0, 8),
    timeline,
    letter
  };
}

function composeLocalLetter(cfg, stats) {
  const rec = cfg.recipient || "亲爱的你";
  const snd = cfg.sender || "一直惦记你的我";
  const kws = stats.keywords.slice(0, 4).join("、");
  const firstQuote = stats.timeline[0]?.messages?.[0]?.text || "那些平凡又闪亮的日子";
  const lastQuote = stats.timeline[stats.timeline.length - 1]?.messages?.slice(-1)?.[0]?.text || "往后的路继续一起走";

  if (cfg.style === "playful") {
    return `${rec}：\n\n翻完我们这 ${stats.spanDays} 天里留下的 ${stats.messageCount} 条聊天记录，我一边笑一边忍不住鼻尖发酸。原来我们的暗号全藏在「${kws}」这些高频词里！\n\n还记得那天聊起“${firstQuote}”吗？转眼之间，我们已经一起闯过了 ${stats.milestoneCount} 个值得反复回味的副本。不管以后相隔多远、各自多忙，就像你说的那样——“${lastQuote}”。\n\n把这份亲手整理的拾光礼盒送给你：愿我们永远热泪盈眶、永远有说走就走的底气，下一站精彩继续！\n\n—— ${snd}`;
  }
  if (cfg.style === "family") {
    return `${rec}：\n\n平时总忙着赶路，很少静下心来翻看我们留下的对话。今天把这 ${stats.spanDays} 天里存下来的 ${stats.messageCount} 条消息和照片一一整理成册，才真正读懂那些藏在「${kws}」背后的牵挂。\n\n从那天的一句“${firstQuote}”，到后来的“${lastQuote}”，每一句寻常叮嘱都是支撑我走过风雨的最大底气。谢谢你们把最朴素也最深沉的爱，藏在了一日三餐和每一次迎送里。\n\n往后的日子，换我多陪陪你们，愿岁岁平安、健康喜乐。\n\n—— ${snd}`;
  }
  return `${rec}：\n\n时间走得太快，幸好聊天记录和照片替我们把温柔留了下来。在这跨越 ${stats.spanDays} 天的 ${stats.messageCount} 条对话里，「${kws}」成了我们之间最动人的注脚。\n\n翻开第一页，依然清晰记得那句“${firstQuote}”；走到此刻，最想珍藏的仍是“${lastQuote}”。这 ${stats.milestoneCount} 个闪闪发光的节点，拼成了我生命里最柔软的一段时光。\n\n这份独一无二的拾光纪念册送给你：愿往后山高水长，我们依然是彼此回头就能看见的光。\n\n—— ${snd}`;
}

/**
 * 真实大模型配置 & 调用（支持阿里云百炼 Qwen / DeepSeek / OpenAI 兼容）
 */
const LLM_KEY = "memory_gift_llm_cfg_v1";
function loadLLMConfig() {
  try {
    return JSON.parse(localStorage.getItem(LLM_KEY) || "null") || {
      enabled: false,
      baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      model: "qwen-plus",
      apiKey: ""
    };
  } catch {
    return { enabled: false, baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus", apiKey: "" };
  }
}
function saveLLMConfig(cfg) { localStorage.setItem(LLM_KEY, JSON.stringify(cfg)); }

async function polishLetterWithLLM(model, cfg) {
  const endpoint = cfg.baseUrl.replace(/\/+$/, "") + "/chat/completions";
  const quotes = model.timeline.map((t) => `[${t.date}] ` + t.messages.map((m) => `${m.speaker}: ${m.text}`).join(" / ")).join("\n");
  const styleDesc = model.style === "playful" ? "俏皮灵动、充满青春活力" : (model.style === "family" ? "朴实真挚、温暖走心的家书口吻" : "温柔细腻、富有电影感与文学韵味");
  const resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${cfg.apiKey.trim()}` },
    body: JSON.stringify({
      model: cfg.model.trim() || "qwen-plus",
      temperature: 0.75,
      messages: [
        { role: "system", content: "你是情感细腻的纪念礼物首席撰稿人，擅长把普通人的真实聊天记录写成直击心灵的纪念信件（300-420字，不要用Markdown标题符号）。" },
        { role: "user", content: `请以「${styleDesc}」的文风，代「${model.sender}」写一封给「${model.recipient}」（关系：${model.relation}）的纪念长信，自然融入以下真实聊天细节：\n${quotes}` }
      ]
    })
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const data = await resp.json();
  return data?.choices?.[0]?.message?.content?.trim() || model.letter;
}

/**
 * 打包导出「100% 自包含可发给 TA 的互动纪念网页 (.html)」
 */
function exportStandaloneGiftHTML(model) {
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tlHtml = model.timeline.map((t) => `
    <div class="card">
      <div class="dt">${esc(t.date)}</div>
      <h3>${esc(t.chapterTitle)}</h3>
      ${t.photo ? `<img class="pic" src="${t.photo.dataUrl}" alt="${esc(t.photo.caption)}"/>` : ""}
      ${t.messages.map((m) => `<div class="bub"><b>${esc(m.speaker)}：</b>${esc(m.text)}</div>`).join("")}
    </div>`).join("");

  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(model.title)} · 专属拾光礼盒</title>
  <style>
    body{margin:0;background:#FAF6F1;color:#2B1F1A;font-family:-apple-system,"PingFang SC","Songti SC",serif;line-height:1.8;}
    .hero{background:linear-gradient(135deg,#3B231D,#B85242);color:#fff;padding:56px 20px;text-align:center;}
    .hero h1{font-size:28px;margin:10px 0 6px;} .wrap{max-width:740px;margin:-24px auto 60px;padding:0 16px;}
    .env{background:#fff;border-radius:20px;padding:28px;box-shadow:0 14px 36px rgba(59,36,22,.1);border:1px solid rgba(194,145,67,.3);margin-bottom:24px;}
    .btn{background:#C95B4B;color:#fff;border:none;padding:12px 24px;border-radius:999px;font-size:15px;font-weight:700;cursor:pointer;}
    .letter{display:none;white-space:pre-wrap;text-align:left;font-size:15.5px;margin-top:18px;padding-top:18px;border-top:1px dashed #E5D4C5;}
    .card{background:#fff;border-radius:18px;padding:20px;margin-bottom:16px;box-shadow:0 6px 20px rgba(59,36,22,.06);border:1px solid rgba(74,48,34,.08);}
    .dt{color:#C95B4B;font-weight:700;font-size:13px;} .pic{width:100%;max-height:320px;object-fit:cover;border-radius:12px;margin:10px 0;}
    .bub{background:#FDF9F4;padding:9px 13px;border-radius:12px;margin-top:8px;font-size:14px;}
  </style></head><body>
  <div class="hero"><div>✨ 专属互动纪念礼盒 ✨</div><h1>${esc(model.title)}</h1><div>跨越 ${model.spanDays} 天 · 珍藏 ${model.messageCount} 段温暖对话</div></div>
  <div class="wrap">
    <div class="env" style="text-align:center;">
      <p style="margin-bottom:14px;color:#6B574E;">有一封写给「${esc(model.recipient)}」的纪念长信等待拆封</p>
      <button class="btn" onclick="document.getElementById('lt').style.display='block';this.style.display='none';">💌 点击拆开纪念信封</button>
      <div id="lt" class="letter">${esc(model.letter)}</div>
    </div>
    ${tlHtml}
    <p style="text-align:center;color:#9C887E;font-size:12px;margin-top:28px;">由「拾光礼盒 · AI纪念礼物工坊」本地生成 · 愿美好永存</p>
  </div></body></html>`;
}

window.MemoryGiftEngine = {
  DEMO_STORIES,
  parseChatLog,
  buildMemoryModel,
  loadLLMConfig,
  saveLLMConfig,
  polishLetterWithLLM,
  exportStandaloneGiftHTML
};
