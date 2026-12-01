const LENSES = {
  strategic: {
    id: "strategic",
    nameZh: "主视角｜采集在场 × 记忆深度",
    nameEn: "Primary · Capture Presence × Memory Depth",
    xLabelZh: "采集在场方式（0 场景主动触发 → 100 日常首饰常驻）",
    xLabelEn: "Capture Presence (0 Episodic Trigger → 100 Ambient Jewelry)",
    yLabelZh: "记忆留存深度（0 即时交互消耗 → 100 可溯源长期记忆）",
    yLabelEn: "Memory Horizon (0 Ephemeral Assist → 100 Longitudinal Memory)",
    poles: {
      top: { zh: "长期个人记忆基础设施", en: "Longitudinal Personal Memory" },
      bottom: { zh: "单次记录与即时响应", en: "Single-Session Capture & Assist" },
      left: { zh: "场景式主动触发", en: "Episodic & Manual Trigger" },
      right: { zh: "日常无感贴身在场", en: "Ambient Wearable Presence" }
    },
    quads: {
      q1: { titleZh: "日常记忆基础设施", titleEn: "Everyday Memory Systems", subZh: "贴身在场 · 跨时间找回与上下文复利", subEn: "Ambient wear · Longitudinal recall" },
      q2: { titleZh: "主动构建记忆库", titleEn: "Intentional Memory Vaults", subZh: "对话/手动输入 · 长期偏好与项目上下文", subEn: "Manual input · Persistent context" },
      q3: { titleZh: "场景记录工具", titleEn: "Episodic Recording Tools", subZh: "预判开启 · 会议通话纪要与单次归档", subEn: "Press-to-record · Meeting notes" },
      q4: { titleZh: "随身 AI 陪伴与代理", titleEn: "Ambient AI Companions", subZh: "全天伴随 · 当下情绪回应与即时指令", subEn: "Always-near · Immediate persona/agent" }
    }
  },
  provenance: {
    id: "provenance",
    nameZh: "深潜视角｜佩戴信任 × 原声溯源",
    nameEn: "Deep Dive · Wear Trust × Audio Provenance",
    xLabelZh: "佩戴意愿与可见信任（0 桌面/外置工具 → 100 首饰形态+可见状态）",
    xLabelEn: "Wearability & Visible Consent (0 Gadget → 100 Jewelry + Visible State)",
    yLabelZh: "证据可溯源度（0 转写即焚/无原声 → 100 唯一原声+人机分层修订）",
    yLabelEn: "Source Provenance (0 Audio Deleted → 100 Immutable Audio + Revision)",
    poles: {
      top: { zh: "原声为本 · 证据可核对", en: "Source Audio Truth & Verifiable" },
      bottom: { zh: "转写即焚 · 仅留生成文本", en: "Ephemeral Audio & Derived Text Only" },
      left: { zh: "工具化外设形态", en: "Utilitarian Device Form" },
      right: { zh: "首饰级佩戴与可见同意", en: "Jewelry Form & Visible Consent" }
    },
    quads: {
      q1: { titleZh: "可信记忆首饰（PMi 空位）", titleEn: "Verifiable Memory Jewelry", subZh: "愿意每天佩戴 × 每一条结论可回听原声", subEn: "Daily jewelry wear × Verifiable audio" },
      q2: { titleZh: "原声归档录音器", titleEn: "Archival Voice Recorders", subZh: "保留完整原声 · 但依赖工具化手动操作", subEn: "Keeps raw audio · Utilitarian trigger" },
      q3: { titleZh: "纯文本/外设交互层", titleEn: "Text-Only / Peripheral Layer", subZh: "无现场原声沉淀 · 依赖软件或外挂硬件", subEn: "No source audio · Software or clip-on" },
      q4: { titleZh: "去原声生活摘要/陪伴", titleEn: "Audio-Free Life Summaries", subZh: "贴身佩戴轻便 · 但转写后销毁原声证据", subEn: "Easy wear · Deletes raw audio" }
    }
  }
};

const PRODUCTS = [
  {
    id: "pmi",
    name: "PMi",
    maker: "PROMPTprompt · Personal Memory Infrastructure",
    cat: "pmi",
    catLabelZh: "PMi 目标定位",
    catLabelEn: "PMi Target",
    core12: true,
    tagZh: "目标定位｜EVT-1",
    tagEn: "Target · EVT-1",
    url: "https://github.com/sozedi/PMi",
    domain: "github.com/sozedi/PMi",
    x: 91, y: 92,
    x2: 92, y2: 95,
    formZh: "Ø22mm 首饰外环 + Ø16mm 可拆换 Core",
    audioZh: "唯一原声不覆盖 · 每条 AI 结论可回听核对",
    statusZh: "EVT-1 工程验证阶段（设计目标值）",
    priceZh: "¥999 定位假设（待验证）",
    summaryZh: "以首饰优先（Jewelry-First）进入日常，坚持“原声为本”与“可见隐私（12 灯状态 + 物理 10s 回溯标记）”，区分原始音频证据、机器解释与人工修订，让过去重新成为现在可用的线索。",
    summaryEn: "Jewelry-first modular wearable (Ø22 Frame + Ø16 Core) built on immutable source-audio provenance, 12-LED visible consent, tactile 10s moment marking, and human-correctable longitudinal memory.",
    metrics: { wear: 92, consent: 94, provenance: 96, longitudinal: 90 },
    labelPos: { dx: -14, dy: -14, anchor: "end" }
  },
  {
    id: "nirva",
    name: "Nirva",
    maker: "Nirva Inc.",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: true,
    tagZh: "首饰化与自我洞察",
    tagEn: "Jewelry & Mood Insight",
    url: "https://www.nirva.life/",
    domain: "nirva.life",
    x: 84, y: 78,
    x2: 83, y2: 32,
    formZh: "项链 / 手链双形态首饰挂坠",
    audioZh: "聚焦自动情绪日记与社交能量分析",
    statusZh: "2026 CES 发布 · 预售交付中",
    priceZh: "$249 硬件 + 订阅",
    summaryZh: "明确打出 AI Jewelry 概念，外观接近时尚首饰；软件核心偏向全天自动日记、情绪追踪与人际能量反馈（“情绪版 Oura”），弱化原声证据核对与严肃工作流找回。",
    summaryEn: "Jewelry-grade necklace/bracelet unveiled at CES 2026 focused on automatic life journaling, mood tracking, and emotional energy insights rather than verifiable source-audio recall.",
    metrics: { wear: 88, consent: 62, provenance: 34, longitudinal: 74 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "omi",
    name: "Omi",
    maker: "Based Hardware",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: true,
    tagZh: "开放式第二大脑",
    tagEn: "Open-Source Second Brain",
    url: "https://www.omi.me/",
    domain: "omi.me",
    x: 60, y: 77,
    x2: 46, y2: 58,
    formZh: "Ø25.5mm 圆形挂坠（nRF5340 + 150mAh）",
    audioZh: "4Gb NAND 循环缓冲会覆盖 · 云端可选存原声",
    statusZh: "已量产（CV1）· 全栈 MIT 开源",
    priceZh: "$129（原价 $179）+ $19–29.99/月",
    summaryZh: "软硬件全栈开源并拥有 1000+ 插件与 MCP 生态；连接手机时持续蓝牙串流，把挂坠视为低门槛算力入口，但实测外观偏工具化、指示灯微小且停录需关机。",
    summaryEn: "MIT open-source pendant ecosystem with 1,000+ apps and MCP integrations. Uses on-device NAND as a circular buffer and streams to cloud; utilitarian look and tiny recording LED.",
    metrics: { wear: 56, consent: 42, provenance: 58, longitudinal: 80 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "withecho",
    name: "WithEcho",
    maker: "北京暂得于己科技",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: true,
    tagZh: "生活记录与持续理解",
    tagEn: "Life Cards & AI Partner",
    url: "https://www.withecho.cn/",
    domain: "withecho.cn",
    x: 78, y: 66,
    x2: 66, y2: 24,
    formZh: "29×29×12mm 吊坠（10g）+ 380mAh 充电仓",
    audioZh: "文字为本：云端转写后立即删除原始音频",
    statusZh: "中国大陆已上市 · 支持只读 Agent 技能",
    priceZh: "会员 ¥49–299/月 + 分钟包",
    summaryZh: "采用恒玄 BES2710 + 便携充电仓方案，将生活记录生成日常卡片与记忆时间轴，并叠加 LV1–LV4 伙伴养成与“广场”同频社交；为降低成本与隐私顾虑，转写后即刻删除原声，无法回听复核。",
    summaryEn: "Compact 10g pendant with charging case in China. Combines daily life timelines and read-only Claude/Agent skills with AI persona leveling and social square, deleting raw audio right after transcription.",
    metrics: { wear: 74, consent: 54, provenance: 22, longitudinal: 68 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "bee",
    name: "Bee",
    maker: "Bee Computer（Amazon 收购）",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: true,
    tagZh: "日常回顾与检索",
    tagEn: "Daily Recap & Reminders",
    url: "https://www.bee.computer/",
    domain: "bee.computer",
    x: 62, y: 63,
    x2: 58, y2: 20,
    formZh: "腕带 / 领夹双用轻量穿戴体",
    audioZh: "实时转写提取摘要与提醒 · 默认不存原声",
    statusZh: "Pioneer 版出货 · 并入 Amazon 生态",
    priceZh: "$49.99–$75 硬件 + 订阅",
    summaryZh: "以极低硬件价格切入被动式全天生活摘要（Ambient Life-logging），自动汇总每日待办与事实卡片；因不保留原始录音，用户无法回到现场原声验证细节。",
    summaryEn: "Low-cost ambient wearable acquired by Amazon. Focuses on passive daily summaries and auto-extracted reminders without retaining playable source audio.",
    metrics: { wear: 68, consent: 55, provenance: 18, longitudinal: 62 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "limitless",
    name: "Limitless",
    maker: "Limitless AI（Meta 收购）",
    cat: "adjacent",
    catLabelZh: "历史与软件参照",
    catLabelEn: "Historical & Software Ref",
    core12: true,
    tagZh: "对话记忆｜历史参照",
    tagEn: "Acquired by Meta · Sunset",
    url: "https://www.limitless.ai/",
    domain: "limitless.ai",
    x: 72, y: 55,
    x2: 68, y2: 46,
    formZh: "磁吸铝制夹式挂坠（Pendant）",
    audioZh: "云端对话转写、会议准备与历史参照",
    statusZh: "2025.12 被 Meta 收购停售 · 维护至 2026 底",
    priceZh: "原 $99（现已停止新售）",
    summaryZh: "定义了早期 AI 记忆挂坠与“可见同意模式（Consent Mode）”标杆；2025 年底被 Meta 收购后停止硬件销售并逐步关停桌面 Rewind，为独立记忆硬件留出了巨大市场真空。",
    summaryEn: "Pioneered the magnetic AI memory pendant category before Meta acquired the company and halted new hardware sales in Dec 2025, leaving a major independent-platform gap.",
    metrics: { wear: 74, consent: 72, provenance: 48, longitudinal: 66 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "fieldy",
    name: "Fieldy",
    maker: "Fieldy AI",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: false,
    tagZh: "全天拾音与任务跟进",
    tagEn: "Conversation-to-Task",
    url: "https://www.fieldy.ai/",
    domain: "fieldy.ai",
    x: 54, y: 55,
    x2: 52, y2: 42,
    formZh: "挂坠 / 腕表形态随身拾音器",
    audioZh: "全天转写并生成待办、跟进草稿与第三方同步",
    statusZh: "Fieldy 3 海外在售",
    priceZh: "硬件 + $15.99–$19.99/月",
    summaryZh: "承接部分原 Limitless 用户的全天拾音需求，产品重心从长期原声档案转向生产力自动化（自动生成邮件/报告草稿并同步工作流应用）。",
    summaryEn: "Always-on pendant positioned as a Limitless alternative that turns in-person conversations into follow-up drafts, tasks, and app updates.",
    metrics: { wear: 58, consent: 50, provenance: 42, longitudinal: 58 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "yandex-pin",
    name: "Yandex Pin",
    maker: "Yandex · Alice AI",
    cat: "memory",
    catLabelZh: "日常记忆硬件",
    catLabelEn: "Memory Wearable",
    core12: true,
    tagZh: "对话检索与任务",
    tagEn: "Wearable AI Secretary",
    url: "https://alice.yandex.ru/wearables/pin",
    domain: "alice.yandex.ru/wearables/pin",
    x: 46, y: 47,
    x2: 42, y2: 40,
    formZh: "领夹 / 挂绳两用圆盘胸针",
    audioZh: "接入 Alice AI 生态 · 提取对话摘要与日程任务",
    statusZh: "2026.11 正式发布",
    priceZh: "硬件 + Alice Pro 订阅体系",
    summaryZh: "2026 年 11 月发布的“随身 AI 秘书”，连接巨头自有语音助手 Alice AI，处于“主动开启的场景秘书”与“全天对话检索”之间的十字轴交界位。",
    summaryEn: "Clip-on/lanyard wearable unveiled in Nov 2026 powered by Yandex Alice AI, straddling the boundary between active meeting secretary and daily task recall.",
    metrics: { wear: 50, consent: 48, provenance: 40, longitudinal: 48 },
    labelPos: { dx: 13, dy: -6, anchor: "start" }
  },
  {
    id: "chatgpt-memory",
    name: "ChatGPT Memory",
    maker: "OpenAI",
    cat: "adjacent",
    catLabelZh: "历史与软件参照",
    catLabelEn: "Historical & Software Ref",
    core12: true,
    tagZh: "对话记忆（纯软件）",
    tagEn: "Software Context Layer",
    url: "https://openai.com/index/memory-and-new-controls-for-chatgpt/",
    domain: "openai.com",
    x: 16, y: 74,
    x2: 14, y2: 34,
    formZh: "纯软件跨端对话界面（无物理采集）",
    audioZh: "仅限用户主动输入/语音对话 · 无物理现场原声",
    statusZh: "全球规模化商用",
    priceZh: "Free / Plus $20/月",
    summaryZh: "软件侧长期个人上下文的最强参照：能跨会话记住用户背景、工作偏好与历史讨论，但无法触达物理世界中“未对 AI 开口说出”的真实生活对话。",
    summaryEn: "Benchmark for software-native longitudinal memory across chats, yet structurally blind to real-world conversations that were never typed or spoken into an AI prompt.",
    metrics: { wear: 10, consent: 80, provenance: 35, longitudinal: 84 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "plaud-notepin-s",
    name: "Plaud NotePin S",
    maker: "Plaud.ai",
    cat: "tool",
    catLabelZh: "场景记录工具",
    catLabelEn: "Episodic Recorder",
    core12: true,
    tagZh: "随身会议记录",
    tagEn: "Wearable Meeting Pin",
    url: "https://www.plaud.ai/products/plaud-notepin-s",
    domain: "plaud.ai/products/plaud-notepin-s",
    x: 38, y: 39,
    x2: 52, y2: 76,
    formZh: "胶囊形磁吸胸针 / 挂坠 / 腕带（按键启停）",
    audioZh: "完整保留本地与云端录音 · 支持回听与多模板纪要",
    statusZh: "全球热销迭代款（NotePin S）",
    priceZh: "$142.99–$179 + 免费 300m / Pro $99.99/年",
    summaryZh: "将专业录音笔穿戴化：坚持物理按压开启（Press-to-Record）与保留原声回放，在预设会议场景体验成熟，但仍要求用户在事件发生前主动判断“现在值得录”。",
    summaryEn: " matured press-to-record wearable capsule with full audio playback and polished meeting templates, still requiring users to predict importance before pressing record.",
    metrics: { wear: 56, consent: 68, provenance: 80, longitudinal: 40 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "pocket",
    name: "Pocket",
    maker: "Pocket AI",
    cat: "tool",
    catLabelZh: "场景记录工具",
    catLabelEn: "Episodic Recorder",
    core12: false,
    tagZh: "磁吸按压式多模型笔记",
    tagEn: "Phone-Attached AI Note",
    url: "https://heypocket.com/",
    domain: "heypocket.com",
    x: 29, y: 30,
    x2: 36, y2: 68,
    formZh: "手机背部磁吸录音器（64GB 本地存储）",
    audioZh: "保留本地与云端原声 · 可自由切换总结模型",
    statusZh: "2026 海外量产在售",
    priceZh: "$99 + 基础免费 / Pro $19.99/月",
    summaryZh: "附着于手机背部的按键式录音硬件，提供 64GB 大容量离线录音与第三方任务软件同步，本质仍是围绕手机与明确会议的高性价比笔记外设。",
    summaryEn: "Phone-attached press-to-record hardware with 64GB storage and multi-model note generation, anchored to intentional meeting capture.",
    metrics: { wear: 32, consent: 60, provenance: 74, longitudinal: 36 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "plaud-note-pro",
    name: "Plaud Note Pro",
    maker: "Plaud.ai",
    cat: "tool",
    catLabelZh: "场景记录工具",
    catLabelEn: "Episodic Recorder",
    core12: true,
    tagZh: "会议与通话卡片",
    tagEn: "Card Recorder · Calls & Meetings",
    url: "https://www.plaud.ai/products/plaud-note-pro",
    domain: "plaud.ai/products/plaud-note-pro",
    x: 20, y: 24,
    x2: 28, y2: 75,
    formZh: "超薄磁吸卡片 + InstantView 显示屏",
    audioZh: "保留高质量原声（约 5 米拾音 + 通话传导）",
    statusZh: "全球商业化标杆品类",
    priceZh: "$159–$179 + 订阅制",
    summaryZh: "AI 录音卡片品类的商业化标杆，解决商务会议与手机通话的单次纪要提效问题；形态绑定手机或桌面，不承担日常无感佩戴与跨周期个人生活记忆。",
    summaryEn: "Category-leading MagSafe card recorder with InstantView display and 16.4ft pickup, purpose-built for bounded office meetings and phone calls.",
    metrics: { wear: 24, consent: 70, provenance: 82, longitudinal: 30 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "phone-memo",
    name: "手机原生录音",
    maker: "iOS / Android System Baseline",
    cat: "tool",
    catLabelZh: "场景记录工具",
    catLabelEn: "Episodic Recorder",
    core12: true,
    tagZh: "原声记录基线",
    tagEn: "Native Voice Memo Baseline",
    url: "https://support.apple.com/guide/iphone/make-a-recording-iph4d2a39a3b/ios",
    domain: "support.apple.com",
    x: 11, y: 13,
    x2: 18, y2: 64,
    formZh: "智能手机内置麦克风与录音机 App",
    audioZh: "100% 本地原声留存 · 缺乏跨事件结构化记忆",
    statusZh: "零增购成本 · 最强替代基线",
    priceZh: "¥0（系统自带）",
    summaryZh: "所有独立 AI 穿戴硬件必须正面回答的第一竞争解释（Phone-is-Enough Hypothesis）：原声可靠、零额外携带成本，但掏出解锁的操作打断谈话，且事后回听负担极高。",
    summaryEn: "The universal zero-cost baseline every wearable must beat: reliable raw audio, but high social/manual friction to pull out mid-conversation and minimal cross-time synthesis.",
    metrics: { wear: 15, consent: 75, provenance: 78, longitudinal: 14 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "muse-charm",
    name: "Meta Muse Charm",
    maker: "Meta · Reality Labs",
    cat: "companion",
    catLabelZh: "AI 陪伴与代理",
    catLabelEn: "Companion & Agent",
    core12: false,
    tagZh: "随身 AI Agent 挂件",
    tagEn: "Pocket AI Agent Charm",
    url: "https://www.meta.com/muse-charm/",
    domain: "meta.com/muse-charm",
    x: 58, y: 33,
    x2: 50, y2: 26,
    formZh: "钥匙扣 / 包袋挂饰（带触控屏与摄像头交互）",
    audioZh: "面向即时语音指令与个人 Agent 行动闭环",
    statusZh: "2026 秋发布 · 预约候补中",
    priceZh: "预计 ~$300 级（官方待定）",
    summaryZh: "Meta 在智能眼镜之外开辟的随身包挂形态，核心不是沉淀可核对的私人声音档案，而是按下一键即可唤醒 Muse 个人代理去购物、查信息与执行即时任务。",
    summaryEn: "Meta's bag-charm/keychain peripheral built to reach the Muse personal agent via voice and touch for immediate task execution rather than verifiable audio archiving.",
    metrics: { wear: 60, consent: 52, provenance: 26, longitudinal: 38 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  },
  {
    id: "friend",
    name: "Friend",
    maker: "Friend.com（Avi Schiffmann）",
    cat: "companion",
    catLabelZh: "AI 陪伴与代理",
    catLabelEn: "Companion & Agent",
    core12: true,
    tagZh: "纯粹 AI 情绪陪伴",
    tagEn: "Ambient Emotional Companion",
    url: "https://www.friend.com/",
    domain: "friend.com",
    x: 69, y: 21,
    x2: 62, y2: 16,
    formZh: "极简圆形塑料挂坠（长驻麦克风）",
    audioZh: "不提供生产力转写或回放 · 仅触发拟人化消息",
    statusZh: "北美已发售",
    priceZh: "$99–$129（无订阅）",
    summaryZh: "完全放弃效率工具与记忆检索路线，将常驻挂坠纯粹用于倾听你所处环境并发来朋友般的吐槽或安慰短信，代表右下角“高在场、即时情绪消费”的极端样本。",
    summaryEn: "Pure emotional AI companion pendant that listens to ambient life only to text witty or empathetic reactions—deliberately eschewing transcripts, search, or work recall.",
    metrics: { wear: 68, consent: 45, provenance: 12, longitudinal: 22 },
    labelPos: { dx: 13, dy: 4, anchor: "start" }
  }
];

const CAT_COLORS = {
  pmi: { stroke: "var(--cat-memory)", fill: "var(--pmi-yellow)" },
  memory: { stroke: "var(--cat-memory)", fill: "var(--cat-memory-fill)" },
  tool: { stroke: "var(--cat-tool)", fill: "var(--cat-tool-fill)" },
  companion: { stroke: "var(--cat-companion)", fill: "var(--cat-companion-fill)" },
  adjacent: { stroke: "var(--cat-adjacent)", fill: "var(--cat-adjacent-fill)" }
};

const LABEL_MAP = {
  strategic: {
    "pmi": { dx: -18, dy: 16, anchor: "end" },
    "nirva": { dx: -13, dy: 4, anchor: "end" },
    "omi": { dx: -13, dy: -6, anchor: "end" },
    "withecho": { dx: 13, dy: -4, anchor: "start" },
    "bee": { dx: -13, dy: 4, anchor: "end" },
    "limitless": { dx: 13, dy: -16, anchor: "start" },
    "fieldy": { dx: -13, dy: -10, anchor: "end" },
    "yandex-pin": { dx: -13, dy: 14, anchor: "end" },
    "chatgpt-memory": { dx: 13, dy: 4, anchor: "start" },
    "plaud-notepin-s": { dx: 13, dy: -4, anchor: "start" },
    "pocket": { dx: 13, dy: 4, anchor: "start" },
    "plaud-note-pro": { dx: 13, dy: 6, anchor: "start" },
    "phone-memo": { dx: 13, dy: 6, anchor: "start" },
    "muse-charm": { dx: 13, dy: -6, anchor: "start" },
    "friend": { dx: 13, dy: 6, anchor: "start" }
  },
  provenance: {
    "pmi": { dx: -18, dy: 18, anchor: "end" },
    "nirva": { dx: -13, dy: -8, anchor: "end" },
    "omi": { dx: 13, dy: -8, anchor: "start" },
    "withecho": { dx: 13, dy: -6, anchor: "start" },
    "bee": { dx: -13, dy: 14, anchor: "end" },
    "limitless": { dx: 13, dy: -14, anchor: "start" },
    "fieldy": { dx: 13, dy: 10, anchor: "start" },
    "yandex-pin": { dx: -13, dy: -10, anchor: "end" },
    "chatgpt-memory": { dx: 13, dy: 4, anchor: "start" },
    "plaud-notepin-s": { dx: 13, dy: -6, anchor: "start" },
    "pocket": { dx: 13, dy: 6, anchor: "start" },
    "plaud-note-pro": { dx: 13, dy: -8, anchor: "start" },
    "phone-memo": { dx: 13, dy: 14, anchor: "start" },
    "muse-charm": { dx: -13, dy: 10, anchor: "end" },
    "friend": { dx: 13, dy: 12, anchor: "start" }
  }
};

let state = {
  lens: "strategic",
  filter: "all",
  quadFilter: null, // null | "q1" | "q2" | "q3" | "q4"
  scope: "all", // "core12" | "all"
  selectedId: "pmi",
  hoveredId: null,
  comparePmi: true,
  lang: "zh",
  sound: false,
  sortKey: "y",
  sortDir: -1
};

/* Subtle Studio Dumbar inspired Web Audio harmonic micro-feedback */
let audioCtx = null;
function playTone(freq = 520, dur = 0.055, gainVal = 0.025) {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, audioCtx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur + 0.01);
  } catch (_) {}
}

const PAD = { left: 56, right: 64, top: 48, bottom: 48 };
const W = 880, H = 680;
const plotW = W - PAD.left - PAD.right;
const plotH = H - PAD.top - PAD.bottom;

function toSvgX(val) { return PAD.left + (val / 100) * plotW; }
function toSvgY(val) { return PAD.top + ((100 - val) / 100) * plotH; }

function getCoords(p) {
  return state.lens === "strategic" ? { x: p.x, y: p.y } : { x: p.x2, y: p.y2 };
}

function getQuadKey(p) {
  const c = getCoords(p);
  return c.x >= 50 ? (c.y >= 50 ? "q1" : "q4") : (c.y >= 50 ? "q2" : "q3");
}

function isVisible(p) {
  if (state.scope === "core12" && !p.core12) return false;
  if (state.quadFilter && getQuadKey(p) !== state.quadFilter) return false;
  if (state.filter === "all") return true;
  if (p.id === "pmi" && state.filter === "memory") return true;
  return p.cat === state.filter;
}

function getActiveId() {
  return state.hoveredId || state.selectedId;
}

function getVisibleList() {
  const list = PRODUCTS.filter(isVisible);
  return list.length ? list : PRODUCTS;
}

function stepSelection(delta) {
  const list = getVisibleList();
  const idx = list.findIndex(p => p.id === state.selectedId);
  const next = list[(idx + delta + list.length) % list.length];
  state.selectedId = next.id;
  state.hoveredId = null;
  playTone(next.id === "pmi" ? 720 : 560, 0.055, 0.025);
  renderAll();
}

function initMatrix() {
  const svg = document.getElementById("matrix-svg");
  const cx = toSvgX(50), cy = toSvgY(50);

  let html = `
    <rect id="q1-bg" class="quad-q1" x="${cx}" y="${PAD.top}" width="${plotW / 2}" height="${plotH / 2}" />
    <rect x="${PAD.left}" y="${PAD.top}" width="${plotW}" height="${plotH}" fill="none" stroke="var(--line)" stroke-width="1" />
  `;

  [25, 75].forEach(t => {
    html += `<line class="grid-line" x1="${toSvgX(t)}" y1="${PAD.top}" x2="${toSvgX(t)}" y2="${H - PAD.bottom}" />`;
    html += `<line class="grid-line" x1="${PAD.left}" y1="${toSvgY(t)}" x2="${W - PAD.right}" y2="${toSvgY(t)}" />`;
  });

  html += `
    <!-- Quadrant Labels -->
    <text id="qt-q2" class="quad-title" x="${PAD.left + 18}" y="${PAD.top + 30}"></text>
    <text id="qs-q2" class="quad-sub" x="${PAD.left + 18}" y="${PAD.top + 48}"></text>

    <text id="qt-q1" class="quad-title" x="${cx + 18}" y="${PAD.top + 30}"></text>
    <text id="qs-q1" class="quad-sub" x="${cx + 18}" y="${PAD.top + 48}"></text>

    <text id="qt-q3" class="quad-title" x="${PAD.left + 18}" y="${H - PAD.bottom - 28}"></text>
    <text id="qs-q3" class="quad-sub" x="${PAD.left + 18}" y="${H - PAD.bottom - 11}"></text>

    <text id="qt-q4" class="quad-title" x="${W - PAD.right - 18}" y="${H - PAD.bottom - 28}" text-anchor="end"></text>
    <text id="qs-q4" class="quad-sub" x="${W - PAD.right - 18}" y="${H - PAD.bottom - 11}" text-anchor="end"></text>

    <!-- Crosshair Axes -->
    <line class="axis-line" x1="${PAD.left - 8}" y1="${cy}" x2="${W - PAD.right + 8}" y2="${cy}" />
    <line class="axis-line" x1="${cx}" y1="${PAD.top - 8}" x2="${cx}" y2="${H - PAD.bottom + 8}" />
    <polygon class="axis-arrow" points="${cx},${PAD.top - 14} ${cx - 5},${PAD.top - 4} ${cx + 5},${PAD.top - 4}" />
    <polygon class="axis-arrow" points="${cx},${H - PAD.bottom + 14} ${cx - 5},${H - PAD.bottom + 4} ${cx + 5},${H - PAD.bottom + 4}" />
    <polygon class="axis-arrow" points="${W - PAD.right + 14},${cy} ${W - PAD.right + 4},${cy - 5} ${W - PAD.right + 4},${cy + 5}" />
    <polygon class="axis-arrow" points="${PAD.left - 14},${cy} ${PAD.left - 4},${cy - 5} ${PAD.left - 4},${cy + 5}" />

    <!-- Pole Titles -->
    <text id="pole-top" class="axis-pole" x="${cx}" y="${PAD.top - 22}" text-anchor="middle"></text>
    <text id="pole-bottom" class="axis-pole" x="${cx}" y="${H - PAD.bottom + 30}" text-anchor="middle"></text>
    <text id="pole-left" class="axis-pole" x="${PAD.left + 8}" y="${cy - 10}" text-anchor="start"></text>
    <text id="pole-right" class="axis-pole" x="${W - PAD.right - 8}" y="${cy - 10}" text-anchor="end"></text>

    <!-- Delta Compare Vector -->
    <line id="delta-line" class="delta-line" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy}" />
    <g id="nodes-layer"></g>
  `;

  svg.innerHTML = html;
  const layer = document.getElementById("nodes-layer");
  const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;

  PRODUCTS.forEach(p => {
    const c = getCoords(p);
    const sx = toSvgX(c.x), sy = toSvgY(c.y);
    const col = CAT_COLORS[p.cat];
    const lp = LABEL_MAP.strategic[p.id] || p.labelPos;
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "node-group");
    g.setAttribute("id", `node-${p.id}`);
    g.setAttribute("transform", `translate(${sx}, ${sy})`);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${p.name} (${c.x}, ${c.y})`);

    const isPmi = p.id === "pmi";
    const ringMarkup = isPmi
      ? `
        <circle class="pmi-orbit" r="19" fill="none" stroke="${col.stroke}" stroke-width="1.5" />
        <circle class="node-outer" r="11.5" fill="${col.fill}" stroke="var(--ink)" stroke-width="3" />
        <circle r="3.5" fill="#000000" />
      `
      : `
        <circle class="node-selected-halo" r="15.5" />
        <circle class="node-outer" r="9" fill="var(--surface)" stroke="${col.stroke}" stroke-width="2.6" />
      `;

    g.innerHTML = `
      <circle class="node-hit" />
      ${ringMarkup}
      <text class="node-label" id="lbl-${p.id}" x="${lp.dx}" y="${lp.dy}" text-anchor="${lp.anchor}">${p.name}</text>
      <text class="node-tag" id="tag-${p.id}" x="${lp.dx}" y="${lp.dy + 14}" text-anchor="${lp.anchor}"></text>
    `;

    g.addEventListener("mouseenter", () => {
      playTone(isPmi ? 660 : 510, 0.04, 0.016);
      if (canHover) {
        state.hoveredId = p.id;
        renderMatrix();
        renderDossier();
      }
    });
    g.addEventListener("mouseleave", () => {
      if (canHover && state.hoveredId === p.id) {
        state.hoveredId = null;
        renderMatrix();
        renderDossier();
      }
    });
    g.addEventListener("click", () => {
      state.selectedId = p.id;
      state.hoveredId = null;
      playTone(isPmi ? 740 : 580, 0.065, 0.03);
      renderAll();
      if (window.innerWidth < 1024) {
        document.getElementById("dossier-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        state.selectedId = p.id;
        state.hoveredId = null;
        renderAll();
      }
    });

    layer.appendChild(g);
  });
}

function renderMatrix() {
  const lens = LENSES[state.lens];
  const zh = state.lang === "zh";
  const lmap = LABEL_MAP[state.lens] || LABEL_MAP.strategic;

  document.getElementById("pole-top").textContent = zh ? lens.poles.top.zh : lens.poles.top.en;
  document.getElementById("pole-bottom").textContent = zh ? lens.poles.bottom.zh : lens.poles.bottom.en;
  document.getElementById("pole-left").textContent = zh ? lens.poles.left.zh : lens.poles.left.en;
  document.getElementById("pole-right").textContent = zh ? lens.poles.right.zh : lens.poles.right.en;

  ["q1", "q2", "q3", "q4"].forEach(q => {
    document.getElementById(`qt-${q}`).textContent = zh ? lens.quads[q].titleZh : lens.quads[q].titleEn;
    document.getElementById(`qs-${q}`).textContent = zh ? lens.quads[q].subZh : lens.quads[q].subEn;
  });

  document.getElementById("axis-readout").textContent = zh
    ? `X: ${lens.xLabelZh}  ·  Y: ${lens.yLabelZh}`
    : `X: ${lens.xLabelEn}  ·  Y: ${lens.yLabelEn}`;

  const pmi = PRODUCTS.find(p => p.id === "pmi");
  const activeId = getActiveId();
  const sel = PRODUCTS.find(p => p.id === activeId) || pmi;

  PRODUCTS.forEach(p => {
    const c = getCoords(p);
    const sx = toSvgX(c.x), sy = toSvgY(c.y);
    const lp = lmap[p.id] || p.labelPos;
    const g = document.getElementById(`node-${p.id}`);
    const vis = isVisible(p);
    g.setAttribute("transform", `translate(${sx}, ${sy})`);
    g.setAttribute("aria-label", `${p.name} (${c.x}, ${c.y})`);
    g.classList.toggle("dimmed", !vis);
    g.classList.toggle("selected", p.id === sel.id);

    const lblEl = document.getElementById(`lbl-${p.id}`);
    const tagEl = document.getElementById(`tag-${p.id}`);
    lblEl.setAttribute("x", lp.dx);
    lblEl.setAttribute("y", lp.dy);
    lblEl.setAttribute("text-anchor", lp.anchor);
    tagEl.setAttribute("x", lp.dx);
    tagEl.setAttribute("y", lp.dy + 14);
    tagEl.setAttribute("text-anchor", lp.anchor);
    tagEl.textContent = `${zh ? p.tagZh : p.tagEn} (${c.x},${c.y})`;
  });

  // Update compare vector line to PMi
  const dLine = document.getElementById("delta-line");
  if (state.comparePmi && sel.id !== "pmi" && isVisible(sel)) {
    const sc = getCoords(sel), pc = getCoords(pmi);
    dLine.setAttribute("x1", toSvgX(sc.x));
    dLine.setAttribute("y1", toSvgY(sc.y));
    dLine.setAttribute("x2", toSvgX(pc.x));
    dLine.setAttribute("y2", toSvgY(pc.y));
    dLine.classList.add("visible");
  } else {
    dLine.classList.remove("visible");
  }
}

function renderDossier() {
  const zh = state.lang === "zh";
  const pmi = PRODUCTS.find(p => p.id === "pmi");
  const activeId = getActiveId();
  const p = PRODUCTS.find(item => item.id === activeId) || pmi;
  const c = getCoords(p), pc = getCoords(pmi);

  const visList = getVisibleList();
  const posIdx = Math.max(0, visList.findIndex(item => item.id === p.id)) + 1;
  document.getElementById("d-idx").textContent = `${String(posIdx).padStart(2, "0")}/${String(visList.length).padStart(2, "0")}`;

  const isPreview = Boolean(state.hoveredId && state.hoveredId !== state.selectedId);
  const pinEl = document.getElementById("d-pin-state");
  pinEl.textContent = isPreview
    ? (zh ? "悬停预览 · Preview" : "Hover Preview")
    : (zh ? "点击已锁定 · Pinned" : "Pinned");

  const dx = c.x - pc.x;
  const dy = c.y - pc.y;
  const fmtDelta = d => p.id === "pmi" ? "Target" : (d > 0 ? `+${d} vs PMi` : `${d} vs PMi`);

  document.getElementById("d-cat").textContent = zh ? p.catLabelZh : p.catLabelEn;
  document.getElementById("d-name").textContent = p.name;
  document.getElementById("d-maker").textContent = `${p.maker} · ${p.domain}`;
  const link = document.getElementById("d-url");
  link.href = p.url;
  link.textContent = zh ? "访问官网源头 ↗" : "Official Site ↗";

  document.getElementById("d-x-label").textContent = zh
    ? (state.lens === "strategic" ? "X · 采集在场度" : "X · 佩戴与可见信任")
    : (state.lens === "strategic" ? "X · Capture Presence" : "X · Wear & Consent");
  document.getElementById("d-y-label").textContent = zh
    ? (state.lens === "strategic" ? "Y · 记忆留存深度" : "Y · 原声证据溯源")
    : (state.lens === "strategic" ? "Y · Memory Horizon" : "Y · Audio Provenance");

  document.getElementById("d-x-val").innerHTML = `${c.x}<span class="coord-delta mono">${fmtDelta(dx)}</span>`;
  document.getElementById("d-y-val").innerHTML = `${c.y}<span class="coord-delta mono">${fmtDelta(dy)}</span>`;

  document.getElementById("d-summary").textContent = zh ? p.summaryZh : p.summaryEn;

  document.getElementById("d-specs").innerHTML = `
    <div class="spec-row"><span class="spec-key">${zh ? "硬件形态" : "Form Factor"}</span><span class="spec-val">${p.formZh}</span></div>
    <div class="spec-row"><span class="spec-key">${zh ? "数据与原声" : "Audio Policy"}</span><span class="spec-val">${p.audioZh}</span></div>
    <div class="spec-row"><span class="spec-key">${zh ? "当前状态" : "Stage"}</span><span class="spec-val">${p.statusZh}</span></div>
    <div class="spec-row"><span class="spec-key">${zh ? "公开定价" : "Pricing"}</span><span class="spec-val mono">${p.priceZh}</span></div>
  `;

  document.getElementById("d-cap-title").textContent = zh ? "四维能力拆解" : "4-Dimension Breakdown";
  document.getElementById("d-cap-ref").textContent = zh ? "竖线 = PMi 目标基准" : "Tick = PMi Target";

  const barDefs = [
    { key: "wear", zh: "首饰级无感佩戴", en: "Jewelry Wearability" },
    { key: "consent", zh: "状态可见与合规透明", en: "Visible Consent" },
    { key: "provenance", zh: "原声留存与证据核对", en: "Audio Provenance" },
    { key: "longitudinal", zh: "跨时间检索与记忆复利", en: "Longitudinal Recall" }
  ];

  document.getElementById("d-bars").innerHTML = barDefs.map(b => {
    const val = p.metrics[b.key];
    const pmiVal = pmi.metrics[b.key];
    return `
      <div class="bar-item">
        <div class="bar-top">
          <span>${zh ? b.zh : b.en}</span>
          <span class="mono">${val} / 100</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${val}%"></div>
          <div class="bar-pmi-tick" style="left:${pmiVal}%" title="PMi Target: ${pmiVal}"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderQuadrantCards() {
  const lens = LENSES[state.lens];
  const zh = state.lang === "zh";
  const order = [
    { key: "q1", code: "Q1 · X≥50, Y≥50", hi: true },
    { key: "q2", code: "Q2 · X<50, Y≥50", hi: false },
    { key: "q3", code: "Q3 · X<50, Y<50", hi: false },
    { key: "q4", code: "Q4 · X≥50, Y<50", hi: false }
  ];
  document.getElementById("quad-cards").innerHTML = order.map(o => {
    const q = lens.quads[o.key];
    const matched = PRODUCTS.filter(p => (state.scope === "all" || p.core12) && getQuadKey(p) === o.key);
    const items = matched.map(p => p.name).join(" · ");
    const isAct = state.quadFilter === o.key;
    return `
      <article class="quad-card ${o.hi ? "highlight" : ""} ${isAct ? "active-quad" : ""}" data-quad="${o.key}" role="button" tabindex="0">
        <span class="quad-idx mono">
          <span>${o.code}</span>
          <span>${isAct ? (zh ? "点击取消筛选 ×" : "Clear ×") : `${matched.length}`}</span>
        </span>
        <h3>${zh ? q.titleZh : q.titleEn}</h3>
        <p>${zh ? q.subZh : q.subEn}</p>
        <p class="mono" style="font-size:12px;margin-top:auto;padding-top:8px;color:var(--ink)">${items || "—"}</p>
      </article>
    `;
  }).join("");

  document.querySelectorAll("#quad-cards .quad-card").forEach(card => {
    const toggleQuad = () => {
      const qk = card.dataset.quad;
      state.quadFilter = state.quadFilter === qk ? null : qk;
      const vis = PRODUCTS.filter(isVisible);
      if (vis.length && !vis.some(p => p.id === state.selectedId)) {
        state.selectedId = vis[0].id;
      }
      playTone(610, 0.055, 0.025);
      renderAll();
      document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    card.addEventListener("click", toggleQuad);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleQuad(); }
    });
  });
}

function renderTable() {
  const zh = state.lang === "zh";
  const rows = [...PRODUCTS].filter(p => state.scope === "all" || p.core12);
  rows.sort((a, b) => {
    const ca = getCoords(a), cb = getCoords(b);
    if (state.sortKey === "name") return a.name.localeCompare(b.name) * state.sortDir;
    if (state.sortKey === "x") return (ca.x - cb.x) * state.sortDir;
    return (ca.y - cb.y) * state.sortDir;
  });

  document.getElementById("ledger-body").innerHTML = rows.map(p => {
    const c = getCoords(p);
    const qCode = getQuadKey(p).toUpperCase();
    const isSel = p.id === state.selectedId;
    return `
      <tr class="row-item ${isSel ? "active-row" : ""}" data-id="${p.id}">
        <td>
          <strong>${p.name}</strong>
          ${p.id === "pmi" ? `<span class="badge-pmi">EVT Target</span>` : ""}
        </td>
        <td>${zh ? p.catLabelZh : p.catLabelEn}</td>
        <td class="mono">${qCode}</td>
        <td class="mono">${c.x}</td>
        <td class="mono">${c.y}</td>
        <td>${p.audioZh}</td>
        <td><a class="ext-link mono" href="${p.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${p.domain} ↗</a></td>
      </tr>
    `;
  }).join("");

  document.querySelectorAll("#ledger-body tr.row-item").forEach(tr => {
    tr.addEventListener("click", () => {
      state.selectedId = tr.dataset.id;
      state.hoveredId = null;
      playTone(580, 0.05, 0.025);
      renderAll();
      if (window.innerWidth < 1024) {
        document.getElementById("dossier-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
}

function syncChromeText() {
  const zh = state.lang === "zh";
  const heroH1 = document.querySelector(".hero h1");
  const heroLead = document.querySelector(".hero-lead");
  if (heroH1) {
    heroH1.textContent = zh
      ? "从记录工具，到可溯源的个人记忆基础设施。"
      : "From Episodic Recorders to Verifiable Personal Memory Infrastructure.";
  }
  if (heroLead) {
    heroLead.innerHTML = zh
      ? `重要的事情，往往发生在人尚未准备好点下“开始录音”的时刻。我们以两个核心轴拆解全球穿戴式 AI 硬件的真实分化：<strong>硬件如何自然在场（X）</strong>，以及<strong>留下的声音如何成为可核对、可跨时间复用的记忆（Y）</strong>。悬停或点击圆环可检视其机制并直达官网源头。`
      : `Meaningful moments rarely wait for you to press record. We map the global AI wearable landscape across two structural axes: <strong>how naturally the device stays present (X)</strong> and <strong>whether captured life becomes verifiable, longitudinal memory (Y)</strong>. Hover or click any ring to inspect its source architecture.`;
  }
  const lTabs = document.querySelectorAll("[data-lens]");
  if (lTabs[0]) lTabs[0].textContent = zh ? "01 · 主战略轴：采集在场 × 记忆深度" : "01 · Primary: Capture Presence × Memory Depth";
  if (lTabs[1]) lTabs[1].textContent = zh ? "02 · 信任深潜轴：首饰可见性 × 原声溯源" : "02 · Deep Dive: Jewelry Consent × Audio Provenance";

  const scopeBtn = document.getElementById("btn-scope");
  if (scopeBtn) scopeBtn.textContent = state.scope === "all"
    ? (zh ? "样本：全景 15 项" : "Scope: Full 15")
    : (zh ? "样本：核心 12 项" : "Scope: Core 12");

  const cmpBtn = document.getElementById("btn-compare");
  if (cmpBtn) cmpBtn.textContent = state.comparePmi
    ? (zh ? "PMi 差值连线：开" : "PMi Vector: On")
    : (zh ? "PMi 差值连线：关" : "PMi Vector: Off");
}

function renderAll() {
  syncChromeText();
  renderMatrix();
  renderDossier();
  renderQuadrantCards();
  renderTable();
}

document.addEventListener("DOMContentLoaded", () => {
  initMatrix();
  renderAll();

  document.querySelectorAll("[data-lens]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.lens = btn.dataset.lens;
      state.quadFilter = null;
      document.querySelectorAll("[data-lens]").forEach(b => b.classList.toggle("active", b === btn));
      playTone(state.lens === "provenance" ? 640 : 480, 0.08, 0.03);
      renderAll();
    });
  });

  document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      state.quadFilter = null;
      document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b === btn));
      playTone(540, 0.045, 0.02);
      renderAll();
    });
  });

  document.getElementById("btn-prev").addEventListener("click", () => stepSelection(-1));
  document.getElementById("btn-next").addEventListener("click", () => stepSelection(1));

  document.addEventListener("keydown", e => {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); stepSelection(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepSelection(1); }
    else if (e.key === "Escape" && state.quadFilter) {
      state.quadFilter = null;
      renderAll();
    }
  });

  document.getElementById("btn-scope").addEventListener("click", e => {
    state.scope = state.scope === "all" ? "core12" : "all";
    e.currentTarget.classList.toggle("active", state.scope === "core12");
    playTone(520, 0.05, 0.02);
    renderAll();
  });

  document.getElementById("btn-compare").addEventListener("click", e => {
    state.comparePmi = !state.comparePmi;
    e.currentTarget.classList.toggle("active", state.comparePmi);
    playTone(600, 0.05, 0.02);
    renderAll();
  });

  document.getElementById("btn-theme").addEventListener("click", e => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    e.currentTarget.textContent = dark ? "Film Dark" : "Paper Light";
    playTone(dark ? 620 : 420, 0.07, 0.025);
  });

  document.getElementById("btn-lang").addEventListener("click", e => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    e.currentTarget.textContent = state.lang === "zh" ? "EN" : "中文";
    playTone(560, 0.05, 0.02);
    renderAll();
  });

  document.getElementById("btn-sound").addEventListener("click", e => {
    state.sound = !state.sound;
    e.currentTarget.classList.toggle("sound-on", state.sound);
    e.currentTarget.classList.toggle("active", state.sound);
    e.currentTarget.querySelector(".sound-txt").textContent = state.sound ? "Sound · On" : "Sound · Off";
    if (state.sound) playTone(660, 0.08, 0.035);
  });

  document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir *= -1;
      else { state.sortKey = k; state.sortDir = -1; }
      playTone(500, 0.04, 0.02);
      renderTable();
    });
  });
});
