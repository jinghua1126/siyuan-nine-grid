const { Plugin, Dialog, showMessage, openTab, fetchSyncPost } = require("siyuan");

const TAB_TYPE = "nine-grid-tab";
const DOCK_TYPE = "nine-grid-dock";
const SETTINGS_FILE = "settings.json";
const META_FILE = "meta.json";
const ASSET_DIR = "data/assets/九宫格卡片";

const FALLBACK = {
  name: "九宫格卡片",
  open: "打开九宫格卡片",
  newBoard: "新建九宫格",
  renameBoard: "重命名九宫格",
  deleteBoard: "删除九宫格",
  openInSiyuan: "在思源中打开",
  exportImage: "导出图片",
  exportWhole: "导出整版 PNG",
  exportSingle: "导出当前卡片",
  saveToAssets: "同时写入素材库",
  settings: "设置",
  titlePlaceholder: "标题",
  contentPlaceholder: "写下想法…",
  centerTitle: "中心主题",
  hint: "单击卡片编辑，失焦自动保存；数据以文档属性为准，正文九宫格仅供查看",
  exportSuccess: "图片已导出",
  exportFail: "导出失败",
  saved: "已保存",
  needName: "请输入名称",
  nameExists: "同名九宫格已存在，请换一个名称",
  cancel: "取消",
  confirm: "确认",
  creating: "创建中…",
  deleteConfirm: "确定删除「${name}」对应的思源文档吗？文档会进入回收站，插件设置不受影响。",
  notebook: "笔记本",
  parentPath: "存放目录",
  parentPathTip: "这是思源文档树里真实存在的一个目录文档：每篇九宫格都作为它的子文档保存，插件不另存数据。改这里只影响之后新建的笔记，已有笔记不会被移动。",
  openDir: "在思源中打开该目录",
  dirMissing: "该目录还没创建：第一次新建九宫格时会自动建出来。",
  dupParent: "检测到 ${n} 个同名存放目录「${name}」。插件只使用有子文档的那一个，其余请在文档树里手动确认后删除，插件不会动你的文档。",
  loadingTip: "载入中…",
  dirDocNote: "这是九宫格卡片的存放目录：每篇九宫格都是它的子文档，分类是它下面的子目录。这里可以写索引或说明，删掉这条说明不影响卡片。",
  exportBg: "导出背景色",
  exportInk: "导出文字色",
  exportCenterBg: "中心格底色",
  fontSize: "导出字号",
  padding: "页边距",
  showIndex: "显示格子编号",
  outputScale: "输出倍率",
  refresh: "刷新",
  noBoard: "还没有九宫格，点「新建九宫格」开始",
  loadFail: "读取九宫格文档失败",
  saveFail: "保存失败：${msg}",
  docMissing: "找不到对应的思源文档，可能已被删除或移动。请点「刷新」重新载入。",
  docNote: "由九宫格卡片插件管理；卡片数据存于本文档属性，正文九宫格仅供查看。",
  clickToExportSingle: "请单击要导出的卡片",
  assetsSaved: "图片已写入素材库",
  assetsFail: "写入素材库失败",
  searchPlaceholder: "搜索标题或内容…",
  viewCat: "按分类",
  viewTime: "按时间",
  uncategorized: "未分类",
  categoryLabel: "分类（可留空）",
  categoryTip: "留空归入未分类；填新名称会在思源里建同名父文档当分类用",
  namePlaceholder: "例如 20261212",
  searchEmpty: "没有匹配的九宫格",
  sideToggle: "展开或收起列表",
  categoryDocNote: "由九宫格卡片插件当作分类目录使用，下面可以放多张九宫格。",
  timeUnknown: "未知时间",
  copyImage: "复制图片",
  copyOk: "图片已复制，可直接粘贴",
  copyFail: "复制图片失败（系统拒绝了剪贴板写入），请改点「保存到本地…」或「复制路径」",
  copyPath: "复制路径",
  pathCopied: "路径已复制，可粘贴到文件管理器地址栏",
  saveLocal: "保存到本地…",
  saveOk: "已保存到你选择的位置",
  saveDownload: "已发起下载；若没找到文件，请点「复制路径」到文件管理器打开",
  saveFail: "保存失败：${msg}",
  exportTip: "「保存到本地」会弹系统另存为对话框；素材库里同时留了一份，可用于文档引用和同步。",
  newCategory: "新建分类",
  categoryName: "分类名称",
  categoryPlaceholder: "例如 学习、工作、健康",
  newCategoryTip: "分类就是存放目录下的一个父文档：建好后左栏多一组，思源文档树里也能看到同名目录，拖动即改分类。",
  moveCurrentInto: "创建后把当前这篇九宫格移进该分类",
  categoryCreated: "分类「${name}」已创建",
  categoryReused: "分类「${name}」已存在，直接使用",
  categoryIsRoot: "这是存放目录本身的名称，请换一个分类名",
  newCategoryFail: "创建分类失败",
  movedOk: "已移入该分类",
  moveFail: "移动失败",
  newBoardHere: "在该分类下新建九宫格",
  exportSavedTo: "已保存到工作空间：${path}",
  exportNoFile: "图片未能写入磁盘，请点「复制图片」后粘贴使用",
  exportWriting: "正在写入素材库…（图片已生成，可直接保存或复制）",
  /* 存放目录这块要说清楚"它是什么"：它不是插件私有配置，而是思源文档树里真实存在的
     一个目录文档，所有九宫格都是它的子文档。用户看到文档树里多出一篇同名笔记时才知道自己在看什么。 */
  parentPathTip: "这是思源文档树里真实存在的一个目录文档：每篇九宫格都作为它的子文档保存，插件不另存数据。改这里只影响之后新建的笔记，已有笔记不会被移动。",
  openDir: "在思源中打开该目录",
  dirMissing: "该目录还没创建：第一次新建九宫格时会自动建出来。",
  dupParent: "检测到 ${n} 个同名存放目录「${name}」。插件只使用最早创建的那一个（已有的九宫格都在它下面），其余请在文档树里手动确认后删除，插件不会动你的文档。",
  loadingTip: "载入中…",
  closePanel: "返回",
  more: "更多",
  mobileExportTip: "长按上方图片保存到相册；也可点「打开原图」后再长按保存。",
  openOriginal: "打开原图",
  manageAssets: "管理导出图片",
  manageAssetsTip: "只列出本插件导出到素材库「九宫格卡片」目录里的 PNG/JPG 图片。勾选后批量删除；不会碰其他文件，也不会动你的九宫格笔记。删除不可恢复。",
  assetsScanning: "正在扫描…",
  assetsEmpty: "这个目录里没有导出图片，无需清理。",
  assetsSelectAll: "全选",
  assetsSelected: "已选 ${n} 张",
  assetsDeleteSelected: "删除选中",
  assetsConfirm: "确定删除选中的 ${n} 张图片吗？这些文件会被直接删除、不进回收站，且不可恢复。九宫格笔记本身不受影响。",
  assetsDeleting: "正在删除 ${done}/${total}…",
  assetsDeleted: "已删除 ${n} 张图片",
  assetsDeleteFail: "删除失败：${msg}",
  assetsPartial: "已删除 ${ok} 张，${fail} 张失败（失败的可重新打开再删）",
  assetsLoadFail: "读取素材库目录失败：${msg}",
  assetsUnit: "${kb} KB"
};

const DEFAULT_SETTINGS = {
  notebook: "",
  parentPath: "/九宫格卡片",
  parentDocId: "",
  boardIds: [],
  exportBg: "#ffffff",
  exportInk: "#1f2329",
  exportCenterBg: "#e8f0fe",
  fontSize: 18,
  padding: 48,
  showIndex: true,
  outputScale: 2,
  saveAssets: false,
  exportFormat: "png",
  listView: "cat",
  sideHidden: false
};

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function hex(s, fallback) {
  return /^#[0-9a-fA-F]{6}$/.test(s || "") ? s : fallback;
}

/* 思源的 updated 是 14 位 "yyyyMMddHHmmss"（不是毫秒），直接 Number() 会算成 2612 年。
   这里统一归一成毫秒时间戳；认不出的返回 0，由调用方归到「未知时间」。 */
function toMs(v) {
  const s = String(v == null ? "" : v).trim();
  if (!s) return 0;
  if (/^\d{14}$/.test(s)) {
    const d = new Date(
      Number(s.slice(0, 4)), Number(s.slice(4, 6)) - 1, Number(s.slice(6, 8)),
      Number(s.slice(8, 10)), Number(s.slice(10, 12)), Number(s.slice(12, 14))
    );
    return isNaN(d.getTime()) ? 0 : d.getTime();
  }
  if (/^\d{13}$/.test(s)) return Number(s);
  if (/^\d{10}$/.test(s)) return Number(s) * 1000;
  const t = Date.parse(s.replace(" ", "T"));
  return isNaN(t) ? 0 : t;
}

function sqlEsc(s) {
  return String(s || "").replace(/'/g, "''");
}

function safeName(s) {
  return String(s || "").replace(/[\\/:*?"<>|%_]/g, "_").replace(/\s+/g, " ").trim().slice(0, 80) || "未命名";
}

/* 判断一个文件名是否可能是"本插件导出到素材库的图片"。
   这是防误伤的第一道闸门，多重白名单，任何一条不满足都绝不碰：
   1) 只认 .png / .jpg —— 导出只有这两种格式；
   2) 不含路径分隔符、不含 .. 段、不是隐藏文件 —— 堵死路径穿越；
   3) 不含 Windows 非法字符与 % —— 与 safeName 的产出规则一致；
   4) 前后无空白、无控制字符、长度合理。
   注意：这里刻意做成独立纯函数（不依赖思源 API），自检脚本可直接加载验证。 */
function isExportAssetName(name) {
  const s = String(name == null ? "" : name);
  if (!s || s.length > 200) return false;
  if (s !== s.trim()) return false;
  if (/[\r\n\t\x00-\x1f]/.test(s)) return false;
  if (/[\\/]/.test(s)) return false;
  if (s.indexOf("..") >= 0) return false;
  if (s.charAt(0) === ".") return false;
  if (/%/.test(s)) return false;
  if (/[<>:"|?*]/.test(s)) return false;
  /* 只认小写扩展名：插件导出固定是 png/jpg 小写，大写的不可能是本插件产出，一律不碰 */
  const m = /^(.+)\.(png|jpg)$/.exec(s);
  return !!(m && m[1]);
}

/* 把 /api/file/readDir 的返回项过滤成"可安全删除的导出图片"列表。
   第二道闸门：显式排除子目录与符号链接，再套用文件名白名单。 */
function filterAssetEntries(entries) {
  if (!Array.isArray(entries)) return [];
  const out = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (!e || typeof e !== "object") continue;
    if (e.isDir || e.isSymlink) continue;
    if (!isExportAssetName(e.name)) continue;
    out.push({ name: String(e.name), size: Number(e.size) || 0, modTime: Number(e.modTime) || 0 });
  }
  return out;
}

function normalizePath(s) {
  let p = String(s || "").trim().replace(/\\/g, "/").replace(/\/+/g, "/").replace(/[%_]/g, "_");
  if (!p.startsWith("/")) p = "/" + p;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

function splitTableRow(line) {
  let s = String(line || "").trim();
  if (s.charAt(0) === "|") s = s.slice(1);
  if (s.charAt(s.length - 1) === "|" && s.charAt(s.length - 2) !== "\\") s = s.slice(0, -1);
  const out = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && s[i + 1] === "|") { cur += "|"; i++; continue; }
    if (s[i] === "|") { out.push(cur.trim()); cur = ""; continue; }
    cur += s[i];
  }
  out.push(cur.trim());
  return out;
}

function parseCell(raw) {
  let s = String(raw || "").replace(/\{:[^}]*\}\s*$/, "").trim();
  s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<strong>/gi, "**").replace(/<\/strong>/gi, "**");
  s = s.replace(/\\\|/g, "|");
  const cut = s.indexOf("\n");
  let title = cut >= 0 ? s.slice(0, cut) : s;
  let content = cut >= 0 ? s.slice(cut + 1) : "";
  title = title.replace(/^\*\*/, "").replace(/\*\*$/, "").replace(/&nbsp;/g, " ").trim();
  content = content.replace(/&nbsp;/g, " ").trim();
  return { title: title, content: content, color: "" };
}

/* 每个格子都渲染成一张有底色/边框的卡片。空格子也保留完整卡片外观，
   这样无论填了几格，正文始终是稳定的 3×3，不会因为空格子塌缩成两列。 */
function cellStyle(isCenter) {
  const base = "flex: 1 1 0; min-width: 0; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; min-height: 5.5em; ";
  return isCenter
    ? base + "background-color: var(--b3-card-info-background); border: 1px solid var(--b3-theme-primary);"
    : base + "background-color: var(--b3-theme-surface); border: 1px solid var(--b3-border-color);";
}

function cellMarkdown(cell, isCenter) {
  const title = String(cell && cell.title || "").replace(/\s+/g, " ").replace(/\|/g, "\\|").replace(/\*\*/g, "").trim();
  const content = String(cell && cell.content || "").replace(/\r?\n/g, "<br>").replace(/\|/g, "\\|").trim();
  const head = title ? "**" + title + "**" : "**&nbsp;**";
  const body = head + "<br>" + (content || "&nbsp;");
  /* 块级 IAL 必须独占紧贴的下一行，贴在行尾会被当成正文原样显示 */
  return body + '\n{: style="' + cellStyle(isCenter) + '"}';
}

/* 生成思源原生超级块九宫格：外层 row（3 行竖排），每行内层 col（3 格横排）；
   写入顺序与视觉顺序一致（行优先）：0/1/2 第一行，3/4/5 第二行，6/7/8 第三行，
   因此格 5（idx=4）位于正中。 */
function buildMarkdown(board, note, imageLine) {
  const parts = [];
  parts.push(note || "");
  parts.push("");
  parts.push("{{{row");
  for (let r = 0; r < 3; r++) {
    parts.push("{{{col");
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      parts.push(cellMarkdown(board.cells[idx], idx === 4));
    }
    parts.push("}}}");
  }
  parts.push("}}}");
  if (imageLine) { parts.push(""); parts.push(imageLine); }
  return parts.join("\n");
}

/* 解析九宫格：优先读超级块里 **标题**<br>正文 的段落（列优先写入，按列还原），
   并兼容旧版 3×3 表格。不依赖超级块 kramdown 的具体标记写法。 */
function parseMarkdown(kramdown) {
  const lines = String(kramdown || "").split(/\r?\n/);
  const imageLine = (lines.find(function (l) { return /^\s*!\[[^\]]*\]\(assets\//.test(l); }) || "").trim();
  const notes = lines.filter(function (l) { return /^\s*>/.test(l); }).map(function (l) { return l.trim(); });
  const cellTexts = lines.filter(function (l) { return /^\s*\*\*[^*]*\*\*<br>/.test(l); })
    .map(function (l) { return l.trim(); });
  const cells = [];
  for (let i = 0; i < 9; i++) cells.push({ title: "", content: "", color: "" });
  if (cellTexts.length) {
    /* 正文按行优先顺序写入，直接按下标还原（旧版按列优先的文档有属性数据优先，不会走到这里） */
    for (let i = 0; i < Math.min(9, cellTexts.length); i++) {
      cells[i] = parseCell(cellTexts[i]);
    }
  } else {
    const tableLines = lines.filter(function (l) {
      const t = l.trim();
      return /^\|/.test(t) && !/^\|[\s:\-|]+\|$/.test(t);
    });
    for (let i = 0; i < Math.min(3, tableLines.length); i++) {
      const seg = splitTableRow(tableLines[i]);
      for (let j = 0; j < 3; j++) cells[i * 3 + j] = parseCell(seg[j] || "");
    }
  }
  return { cells: cells, note: notes[0] || "", imageLine: imageLine };
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const paras = String(text || "").split(/\r?\n/);
  const lines = [];
  for (let p = 0; p < paras.length; p++) {
    const para = paras[p];
    if (!para) { lines.push(""); continue; }
    const tokens = para.match(/[\u3400-\u9fff]|[^\s\u3400-\u9fff]+|\s+/g) || [para];
    let line = "";
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      const test = line + tk;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line.replace(/\s+$/, ""));
        line = tk.replace(/^\s+/, "");
      } else {
        line = test;
      }
    }
    lines.push(line);
  }
  if (maxLines && lines.length > maxLines) {
    const cut = lines.slice(0, maxLines);
    let last = cut[maxLines - 1];
    while (last.length && ctx.measureText(last + "…").width > maxWidth) last = last.slice(0, -1);
    cut[maxLines - 1] = last + "…";
    return cut;
  }
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

class NineGridPlugin extends Plugin {
  constructor(options) {
    super(options);
    this.t = function (key, vars) {
      const dict = this.i18nData || {};
      let s = dict[key] || FALLBACK[key] || key;
      if (vars) Object.keys(vars).forEach(function (k) { s = s.split("${" + k + "}").join(vars[k]); });
      return s;
    };
  }

  async onload() {
    const plugin = this;
    this.views = new Set();
    this.dockRoot = null;
    this._panelRoot = null;
    this._panelOpen = false;
    this._dataReady = false;
    this._docIdKnown = {};
    this._parentBox = "";
    this.lastCardIndex = null;
    this._savedCache = {};
    this._boardCache = {};
    this.boards = [];
    this.currentId = null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS);
    this.settings.parentPath = normalizePath(DEFAULT_SETTINGS.parentPath);
    this.i18nData = Object.assign({}, FALLBACK, this.i18n || {});

    /* 入口注册全部是同步操作，且用 try/catch 兜住：任何一个注册失败都不能让
       onload 的 Promise reject，否则思源会把它当成插件加载失败，启动检查超时。 */
    try {
      this.addIcons('<symbol id="iconNineGrid" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/></symbol>');

      this.addTopBar({
        icon: "iconNineGrid",
        title: this.t("open"),
        position: "right",
        callback: function () { plugin.openGridTab(); }
      });

      this.addCommand({
        langKey: "openNineGrid",
        langText: this.t("open"),
        hotkey: "⌘⇧9",
        callback: function () { plugin.openGridTab(); }
      });

      /* 桌面端返回 tab model；移动端思源把 addTab 整段编译掉了，这里会是 undefined。
         返回值就是"当前环境能不能开自定义页签"的准确依据，不用猜 UA。 */
      this._tabModel = this.addTab({
        type: TAB_TYPE,
        init: function () {
          this.element.style.display = "flex";
          const root = document.createElement("div");
          root.className = "ng-root";
          this.element.appendChild(root);
          this._ngRoot = root;
          plugin.views.add(root);
          plugin.render(root);
        },
        destroy: function () {
          plugin.views.delete(this._ngRoot);
        }
      });
    } catch (e) {
      console.error("[nine-grid] register UI failed", e);
    }

    /* 只保留顶栏一个入口：右侧 Dock 已移除，避免重复图标造成困惑 */
  }

  onLayoutReady() {
    /* 启动阶段不做任何网络/索引操作：延后到空闲再读数据。
       之前在这里同步等 ensureParent + 列表查询，会拖慢启动检查
       /api/petal/loadPetals，严重时直接报"启动超时"。 */
    const plugin = this;
    setTimeout(function () {
      plugin.initData().catch(function (e) {
        console.error("[nine-grid] init data failed", e);
        plugin.boards = [];
        plugin.currentId = null;
        plugin._dataReady = true;
        plugin.refreshAll();
      });
    }, 0);
  }

  async initData() {
    try {
      this.settings = await this.loadSettings();
      if (!this.settings.notebook) {
        const notebooks = await this.listNotebooks();
        if (notebooks.length) {
          this.settings.notebook = notebooks[0].id;
          await this.safeSave(SETTINGS_FILE, this.settings);
        }
      }
      /* 不在启动时确保父文档存在：只有真正新建九宫格时才需要父文档，
         启动时创建文档会触发索引，是启动卡顿的来源之一。 */
      /* 迁移：老版本没有 boardIds，用旧 SQL 找回已建的文档 */
      if (!Array.isArray(this.settings.boardIds) || !this.settings.boardIds.length) {
        try {
          const parent = this.settings.parentPath;
          const stmt = "SELECT id FROM blocks WHERE type = 'd' AND box = '" + sqlEsc(this.settings.notebook) + "' AND (IAL LIKE '%custom-siyuan-nine-grid=\"1\"%' OR hpath LIKE '" + sqlEsc(parent) + "/%') ORDER BY updated DESC LIMIT 100";
          const found = await this.api("/api/query/sql", { stmt: stmt });
          if (found && found.code === 0 && Array.isArray(found.data)) {
            this.settings.boardIds = found.data.map(function (x) { return x.id; }).filter(Boolean);
            if (this.settings.boardIds.length) await this.safeSave(SETTINGS_FILE, this.settings);
          }
        } catch (e) { console.warn("[nine-grid] migrate boards failed", e); }
      }
      const boards = await this.listBoards();
      this.boards = Array.isArray(boards) ? boards : [];
      await this.loadCategories();
      if (this.boards.length) {
        const saved = this.boards.find(function (b) { return b.id === this.settings.currentId; }, this);
        this.currentId = saved ? saved.id : this.boards[0].id;
      } else {
        this.currentId = null;
      }
    } catch (e) {
      console.error("[nine-grid] init data failed", e);
      this.boards = [];
      this.currentId = null;
    }
    this._dataReady = true;
    this.refreshAll();
  }

  onunload() {
    /* 故意不在此保存数据：思源同步回滚时会用旧配置覆盖新配置 */
    /* 但面板要收掉：插件被停用后留着全屏覆盖层，界面就点不动了 */
    try {
      const panel = document.querySelector(".ng-panel");
      if (panel) panel.remove();
      document.body.classList.remove("ng-panel-open");
      this._panelRoot = null;
      const pop = document.querySelector(".ng-export-pop");
      if (pop) pop.remove();
    } catch (e) { console.warn("[nine-grid] cleanup panel failed", e); }
  }

  /* 统一请求入口：第 4 个参数 process=false，内核错误不会自动弹全局 toast，
     改由插件自己判断并给出用户能看懂的提示，避免 "block not found" 直接糊到脸上。 */
  api(url, data) {
    return fetchSyncPost(url, data, undefined, false);
  }

  async loadSettings() {
    let raw = null;
    try { raw = await this.loadData(SETTINGS_FILE); } catch (e) { raw = null; }
    const out = Object.assign({}, DEFAULT_SETTINGS, raw && typeof raw === "object" ? raw : {});
    out.parentPath = normalizePath(out.parentPath || DEFAULT_SETTINGS.parentPath);
    return out;
  }

  async safeSave(fileName, payload) {
    const current = JSON.stringify(payload);
    if (current === this._savedCache[fileName]) return false;
    try {
      const old = await this.loadData(fileName);
      if (old && typeof old === "object" && Object.keys(old).length) {
        let meta = await this.loadData(META_FILE);
        if (!meta || typeof meta !== "object") meta = { slot: 0 };
        const slot = (meta.slot || 0) % 5;
        await this.saveData(fileName + ".bak." + slot + ".json", old);
        meta.slot = slot + 1;
        await this.saveData(META_FILE, meta);
      }
    } catch (e) {
      console.warn("[nine-grid] backup failed", e);
    }
    await this.saveData(fileName, payload);
    this._savedCache[fileName] = current;
    return true;
  }

  async listNotebooks() {
    const res = await this.api("/api/notebook/lsNotebooks", {});
    if (!res || res.code !== 0 || !res.data || !Array.isArray(res.data.notebooks)) return [];
    return res.data.notebooks.filter(function (n) { return !n.closed; });
  }

  /* 按 hpath 查出所有同名文档，按创建时间正序。
     返回数组而不是单个 ID，是为了能发现"同一个路径下有两篇同名文档"——
     这种情况以前只是被 LIMIT 1 悄悄盖住，界面上完全看不出来。 */
  async findDocsByHpath(hpath) {
    if (!this.settings.notebook || !hpath) return [];
    const stmt = "SELECT id, created FROM blocks WHERE type = 'd' AND box = '" + sqlEsc(this.settings.notebook) +
      "' AND hpath = '" + sqlEsc(hpath) + "' ORDER BY created ASC";
    try {
      const res = await this.api("/api/query/sql", { stmt: stmt });
      if (res && res.code === 0 && Array.isArray(res.data)) {
        return res.data.map(function (r) { return r.id; }).filter(Boolean);
      }
    } catch (e) { console.warn("[nine-grid] findDocsByHpath failed", e); }
    return [];
  }

  /* 多篇同名存放目录时选哪一篇：优先有子文档的那一篇（已有九宫格就挂在它下面，
     选它能保证文档树里的结构对得上），其次用设置里记着的，最后用最早创建的。
     只做选择，不删除任何文档——那是用户自己的笔记。 */
  async chooseParentId(ids) {
    if (!ids.length) return "";
    if (ids.length === 1) return ids[0];
    let best = "", bestN = -1;
    try {
      const quoted = ids.map(function (x) { return "'" + sqlEsc(x) + "'"; }).join(",");
      const sql = "SELECT parent_id, COUNT(*) AS n FROM blocks WHERE type = 'd' AND box = '" +
        sqlEsc(this.settings.notebook) + "' AND parent_id IN (" + quoted + ") GROUP BY parent_id";
      const res = await this.api("/api/query/sql", { stmt: sql });
      if (res && res.code === 0 && Array.isArray(res.data)) {
        res.data.forEach(function (r) {
          const n = Number(r.n) || 0;
          if (n > bestN) { bestN = n; best = r.parent_id; }
        });
      }
    } catch (e) { console.warn("[nine-grid] count children failed", e); }
    if (best && bestN > 0) return best;
    if (this.settings.parentDocId && ids.indexOf(this.settings.parentDocId) >= 0) return this.settings.parentDocId;
    return ids[0];
  }

  /* 存放目录 = 思源文档树里一个真实目录文档。
     三个坑必须同时堵住，否则文档树里会出现多篇同名目录：
     ① 缓存必须记住"这个 ID 属于哪个笔记本"，换笔记本后旧 ID 是另一个库的，不能复用；
     ② 并发单飞：设置页保存与新建对话框可能同时进到这里，两边都查到"不存在"就会各建一篇；
     ③ 建之前先看同名文档有几篇；多于一篇时按 chooseParentId 选（有子文档的优先），
        并如实告知用户，绝不删除用户文档。 */
  async ensureParent(force) {
    if (!this.settings.notebook) return "";
    const parentPath = this.settings.parentPath;
    if (force) {
      this._parentId = "";
      this._parentCachedAt = 0;
      this._parentBox = "";
    }
    const sameBox = this._parentBox === this.settings.notebook;
    /* 60 秒内复用上次确认过的 ID。新建流程里每次重查 hpath 是纯额外延迟，
       而存放目录不会在这几秒内被删或改名；设置页改路径后传 force 强制重查。 */
    const cached = this._parentId || (sameBox ? this.settings.parentDocId : "");
    if (cached && this._parentCachedAt && Date.now() - this._parentCachedAt < 60000) return cached;
    if (this._parentPending) return this._parentPending;

    const self = this;
    this._parentPending = (async function () {
      let ids = await self.findDocsByHpath(parentPath);
      let id = "";
      if (ids.length) {
        id = await self.chooseParentId(ids);
        self._parentDupCount = ids.length > 1 ? ids.length : 0;
        self._parentDupName = parentPath.split("/").pop();
        if (ids.length > 1) console.warn("[nine-grid] duplicate parent docs", ids);
      } else {
        /* 不再自动创建存放目录文档。用户从没要求建一篇「九宫格卡片」说明文档，
           它既当不了分类的父级（分类建在根级），只是文档树里一篇没人用的空笔记。
           目录不存在时返回空 ID：分类/卡片改用笔记本根作父级，绝不误建文档。 */
        id = "";
      }
      if (!id) return "";
      const changed = self.settings.parentDocId !== id;
      self.settings.parentDocId = id;
      self._parentId = id;
      self._parentCachedAt = Date.now();
      self._parentBox = self.settings.notebook;
      self._docIdKnown = self._docIdKnown || {};
      self._docIdKnown[id] = Date.now();
      if (changed) await self.safeSave(SETTINGS_FILE, self.settings);
      return id;
    })();

    try {
      return await this._parentPending;
    } finally {
      this._parentPending = null;
    }
  }

  /* 分类＝建在存放目录下的同名父文档。已存在就复用，不存在才建；
     建失败时退化为存放目录本身，不阻断新建九宫格。 */
  async ensureCategory(name) {
    const key = safeName(name);
    if (!key) return this.ensureParent();
    /* 1) 内存里已有同名分类就直接用：连续新建两个分类时省掉整轮 SQL，
       否则每次都要串行查 2~3 次，点确认要等一两秒。 */
    const self = this;
    const mem = (this._catDocs || []).find(function (c) { return c.name === key; });
    if (mem && mem.id) return mem.id;
    const parentId = await this.ensureParent();
    /* 2) 一次 SQL 同时覆盖「父文档 + 同名」和 hpath，两条都不中才算真的没有 */
    const found = await this.findCategory(key, parentId);
    if (found) {
      this._rememberCategory(key, found);
      /* 老分类补打标记（幂等、不阻塞）：让它以后不依赖存放目录也能被列出来 */
      this.writeAttrs(found, { "custom-ng-category": "1" }).catch(function () {});
      return found;
    }
    try {
      const body = {
        notebook: this.settings.notebook,
        path: "/" + key,
        markdown: "> " + this.t("categoryDocNote"),
        title: key
      };
      if (parentId) body.parentID = parentId;
      const res = await this.api("/api/filetree/createDocWithMd", body);
      if (res && res.code === 0) {
        const id = typeof res.data === "string" ? res.data : (res.data && (res.data.id || res.data.rootID)) || "";
        /* 不等 SQL 索引：createDocWithMd 走的是文档树，拿到 ID 就能当 parentID 继续建九宫格，
           同时记进内存分类表，左栏与新对话框立刻能看到这个名字。 */
        if (id) {
          this._rememberCategory(key, id);
          /* 分类标记：写在文档自己的属性上，取代"挂在存放目录下"这个隐含条件。
             空分类、根级分类都能被 loadCategories 稳定列出，不再依赖目录层级。 */
          this.writeAttrs(id, { "custom-ng-category": "1" }).catch(function () {});
          return id;
        }
      }
      console.warn("[nine-grid] create category failed", res && res.msg);
    } catch (e) {
      console.warn("[nine-grid] create category failed", e);
    }
    return parentId;
  }

  /* 只读地取存放目录的文档 ID：不建文档，供渲染/列分类时用。
     设置里存的 parentDocId 只在"同一个笔记本"下才可信：换笔记本后那个 ID
     属于另一个库，拿去当 parentID 会让内核建到根目录，文档树里就多出一篇同名空笔记。 */
  async resolveParentDocId() {
    const sameBox = this._parentBox === this.settings.notebook;
    if (this._parentId && sameBox) return this._parentId;
    const ids = await this.findDocsByHpath(this.settings.parentPath);
    if (!ids.length) return "";
    const id = await this.chooseParentId(ids);
    this.settings.parentDocId = id;
    this._parentId = id;
    this._parentBox = this.settings.notebook;
    this._parentCachedAt = Date.now();
    this._parentDupCount = ids.length > 1 ? ids.length : 0;
    this._parentDupName = String(this.settings.parentPath || "").split("/").pop();
    return id;
  }

  /* 列出存放目录下真实存在的分类文档。
     关键：分类不能只从「有哪些九宫格」推导 —— 那样空分类会直接消失，
     新建第二个分类时第一个看着就像被覆盖了。这里以文档树为准。 */
  async loadCategories() {
    let docs = [];
    const seen = {};
    const add = function (rows) {
      if (!Array.isArray(rows)) return;
      rows.forEach(function (d) {
        if (!d || !d.id || seen[d.id]) return;
        seen[d.id] = 1;
        docs.push(d);
      });
    };
    try {
      if (this.settings.notebook) {
        const box = sqlEsc(this.settings.notebook);
        /* 主路径：认文档属性 custom-ng-category，不再要求它必须挂在存放目录下。
           这样分类建在笔记本根下、或用户手动拖动后，都照样列得出来。 */
        const byAttr = "SELECT id, content, hpath FROM blocks WHERE type = 'd' AND box = '" + box +
          "' AND IAL LIKE '%custom-ng-category=\"1\"%' ORDER BY updated DESC LIMIT 500";
        const r1 = await this.api("/api/query/sql", { stmt: byAttr });
        if (r1 && r1.code === 0) add(r1.data);
        /* 兜底：老版本建在存放目录下的分类还没补上标记时，按父文档再查一遍；
           排除九宫格卡片本身（它带 custom-siyuan-nine-grid 标记），避免把卡片当成分类。 */
        const parentId = await this.resolveParentDocId();
        if (parentId) {
          const byParent = "SELECT id, content, hpath FROM blocks WHERE type = 'd' AND box = '" + box +
            "' AND parent_id = '" + sqlEsc(parentId) +
            "' AND IAL NOT LIKE '%custom-siyuan-nine-grid=\"1\"%' ORDER BY updated DESC LIMIT 500";
          const r2 = await this.api("/api/query/sql", { stmt: byParent });
          if (r2 && r2.code === 0) add(r2.data);
        }
      }
    } catch (e) { console.warn("[nine-grid] load categories failed", e); }
    this._catDocs = docs.map(function (d) {
      return { id: d.id, name: String(d.content || ""), hpath: String(d.hpath || "") };
    }).filter(function (c) { return !!c.name; });
    return this._catDocs;
  }

  /* 一次查询同时按「父文档 + 同名」和 hpath 找分类，替代原先的两次串行 SQL。
     防的是索引没跟上时重复 createDocWithMd（同名路径会被内核当成同一篇处理）。 */
  async findCategory(key, parentId) {
    if (!key || !this.settings.notebook) return "";
    /* 分类可能建在两处：老数据在存放目录下，新数据在笔记本根下（存放目录不存在时）。
       两条 hpath 都查，避免同一分类名被重复建成两篇。 */
    const hpaths = ["/" + key, normalizePath(String(this.settings.parentPath || "") + "/" + key)];
    const conds = hpaths.map(function (h) { return "hpath = '" + sqlEsc(h) + "'"; });
    if (parentId) conds.push("(parent_id = '" + sqlEsc(parentId) + "' AND content = '" + sqlEsc(key) + "')");
    const sql = "SELECT id FROM blocks WHERE type = 'd' AND box = '" + sqlEsc(this.settings.notebook) +
      "' AND (" + conds.join(" OR ") + ") LIMIT 1";
    try {
      const res = await this.api("/api/query/sql", { stmt: sql });
      if (res && res.code === 0 && Array.isArray(res.data) && res.data.length) return res.data[0].id || "";
    } catch (e) { console.warn("[nine-grid] find category failed", e); }
    return "";
  }

  /* 把刚建/刚查到的分类记进内存表：新建后左栏与联想立刻可见，不必等下一次 SQL 刷新 */
  _rememberCategory(name, id) {
    if (!name || !id) return;
    if (!Array.isArray(this._catDocs)) this._catDocs = [];
    if (this._catDocs.some(function (c) { return c.id === id; })) return;
    this._catDocs.push({
      id: id,
      name: name,
      hpath: normalizePath(String(this.settings.parentPath || "") + "/" + name)
    });
  }

  /* 把任意块 ID 归一化到文档根 ID：新建文档后索引可能还没就绪，
     直接拿返回的 ID 写属性会遇到 "block not found"。返回空字符串表示文档确实不存在。 */
  async resolveDocId(id) {
    if (!id) return "";
    /* 已知是文档根块就直接返回：手机端一次面板打开能省掉一整轮网络往返。
       5 分钟内不重复校验——文档被删时 getBlockAttrs 会报错，错误路径照样能兜住。 */
    const known = this._docIdKnown && this._docIdKnown[id];
    if (known && Date.now() - known < 300000) return id;
    const res = await this.api("/api/query/sql", {
      stmt: "SELECT id, type, root_id FROM blocks WHERE id = '" + sqlEsc(id) + "' LIMIT 1"
    });
    if (!res || res.code !== 0 || !Array.isArray(res.data) || !res.data.length) return "";
    const row = res.data[0];
    const outId = row.type === "d" ? row.id : (row.root_id || "");
    if (outId) {
      if (!this._docIdKnown) this._docIdKnown = {};
      this._docIdKnown[outId] = Date.now();
    }
    return outId;
  }

  /* 新建后写属性：createDocWithMd 返回的 ID 已经是文档根块，正常情况一次成功。
     只有内核索引还没跟上时才报 "block not found"，此时短暂重试（最坏 350ms），
     不再用过去那种轮询 20 次、最长阻塞 4 秒的做法。 */
  async writeAttrs(id, attrs) {
    let last = null;
    for (let i = 0; i < 3; i++) {
      const res = await this.api("/api/attr/setBlockAttrs", { id: id, attrs: attrs });
      if (res && res.code === 0) return true;
      last = res;
      /* 只有 block not found 值得等索引；其他错误（非法属性等）立刻放弃 */
      if (!/not\s*found/i.test(String((res && res.msg) || ""))) break;
      await new Promise(function (resolve) { setTimeout(resolve, 100 + i * 150); });
    }
    console.warn("[nine-grid] set attrs failed", last && last.msg);
    return false;
  }

  async listBoards() {
    if (!this.settings.notebook) return [];
    const ids = Array.isArray(this.settings.boardIds) ? this.settings.boardIds.slice() : [];
    const byId = {};
    if (ids.length) {
      const quoted = ids.map(function (x) { return "'" + sqlEsc(x) + "'"; }).join(",");
      /* 必须带 box 条件：换笔记本后 boardIds 里还留着旧库的 ID，
         不加这一条左栏会列出别的笔记本里的九宫格，看着像"笔记被带过来了"。 */
      const sql = "SELECT id, content, hpath, box, updated FROM blocks WHERE box = '" + sqlEsc(this.settings.notebook) +
        "' AND id IN (" + quoted + ")";
      const res = await this.api("/api/query/sql", { stmt: sql });
      if (res && res.code === 0 && Array.isArray(res.data)) {
        res.data.forEach(function (b) { byId[b.id] = b; });
      }
    }
    /* 按保存顺序输出；查不到（被删或索引尚未就绪）的自动跳过。
       注意：这里不再回写 boardIds。索引短暂滞后时把 ID 从设置里删掉，
       会把刚建好的文档彻底变成孤儿，之后再也打不开。 */
    const out = [];
    for (let i = 0; i < ids.length; i++) {
      const b = byId[ids[i]];
      if (!b) continue;
      /* 这一批 ID 刚从 blocks 表查出来（type='d'），就是文档根块，
         直接记成"已验证"，readBoard 就不用再为它单独跑一次 SQL。 */
      if (!this._docIdKnown) this._docIdKnown = {};
      this._docIdKnown[b.id] = Date.now();
      /* 重命名后 SQL 索引更新有延迟：短时间内用本地记下的新名盖住查到的旧名，
         否则后台对齐会把刚改好的名字改回去。10 秒后索引早该跟上，自动失效。 */
      const renamed = this._renamedNames && this._renamedNames[b.id];
      const name = (renamed && Date.now() - renamed.at < 10000)
        ? renamed.name : (b.content || "未命名");
      out.push({ id: b.id, name: name, hpath: b.hpath || "", box: b.box, updated: b.updated });
    }
    return out;
  }

  currentBoard() {
    const self = this;
    return this.boards.find(function (b) { return b.id === self.currentId; }) || null;
  }

  /* 权威数据放在文档根块属性 custom-ng-data（JSON 字符串），
     文档正文的超级块九宫格只是给人看的呈现，读写都不依赖 kramdown 格式。 */
  async readBoard(meta) {
    /* 先把 ID 归一化到真实文档根块：旧设置里可能残留失效 ID，
       不校验就调用 getBlockAttrs 会直接触发 "block not found"。 */
    const docId = await this.resolveDocId(meta.id);
    if (!docId) throw new Error(this.t("docMissing"));
    if (docId !== meta.id) {
      const oldId = meta.id;
      this.boards.forEach(function (b) { if (b.id === oldId) b.id = docId; });
      if (this.currentId === oldId) this.currentId = docId;
      if (this.settings.currentId === oldId) this.settings.currentId = docId;
      if (Array.isArray(this.settings.boardIds)) {
        this.settings.boardIds = this.settings.boardIds.map(function (x) { return x === oldId ? docId : x; });
      }
      meta = Object.assign({}, meta, { id: docId });
    }

    let cells = null, note = "", imageLine = "";
    let needBodyRepair = false;
    try {
      const attr = await this.api("/api/attr/getBlockAttrs", { id: meta.id });
      if (attr && attr.code === 0 && attr.data && attr.data["custom-ng-data"]) {
        const raw = JSON.parse(attr.data["custom-ng-data"]);
        if (raw && Array.isArray(raw.cells) && raw.cells.length === 9) {
          cells = raw.cells.map(function (c) { return { title: c.title || "", content: c.content || "", color: "" }; });
          note = raw.note || "";
          imageLine = raw.imageLine || "";
          /* 0.1.1 之前建的文档正文是按列优先的旧结构，第一次打开时静默重建一次 */
          needBodyRepair = attr.data["custom-ng-body-ver"] !== "2";
        }
      }
    } catch (e) { console.warn("[nine-grid] read attrs failed", e); }
    /* 属性里没有（旧文档/手动建的文档）才回退解析正文 */
    if (!cells) {
      const res = await this.api("/api/block/getBlockKramdown", { id: meta.id });
      if (!res || res.code !== 0 || !res.data) throw new Error(this.t("loadFail"));
      const parsed = parseMarkdown(res.data.kramdown);
      cells = parsed.cells; note = parsed.note; imageLine = parsed.imageLine;
    }
    const board = {
      id: meta.id,
      name: meta.name,
      hpath: meta.hpath,
      box: meta.box,
      cells: cells,
      note: note,
      imageLine: imageLine
    };
    if (!this._boardCache) this._boardCache = {};
    this._boardCache[meta.id] = board;
    /* 旧结构文档：后台静默重建正文，用户下次在思源里打开就是正确的 3×3 */
    if (needBodyRepair) {
      this.saveBoard(board).catch(function (e) {
        console.warn("[nine-grid] body repair failed", e);
      });
    }
    return board;
  }

  async saveBoard(board) {
    /* 1) 先确认目标文档还在，并归一化到根块 ID */
    const docId = await this.resolveDocId(board.id);
    if (!docId) throw new Error(this.t("docMissing"));
    if (docId !== board.id) {
      const oldId = board.id;
      board.id = docId;
      if (Array.isArray(this.settings.boardIds)) {
        this.settings.boardIds = this.settings.boardIds.map(function (x) { return x === oldId ? docId : x; });
      }
      if (this.settings.currentId === oldId) this.settings.currentId = docId;
      if (this.currentId === oldId) this.currentId = docId;
      if (this._boardCache && this._boardCache[oldId]) {
        this._boardCache[docId] = this._boardCache[oldId];
        delete this._boardCache[oldId];
      }
    }

    const data = JSON.stringify({ cells: board.cells, note: board.note || "", imageLine: board.imageLine || "" });
    /* 2) 权威数据写入块属性：这一步必须成功，失败才算保存失败 */
    const res = await this.api("/api/attr/setBlockAttrs", {
      id: docId,
      attrs: {
        "custom-siyuan-nine-grid": "1",
        "custom-ng-body-ver": "2",
        "custom-ng-data": data
      }
    });
    if (!res || res.code !== 0) {
      throw new Error(this.t("saveFail", { msg: (res && res.msg) || "" }));
    }
    /* 3) 尽力重建文档正文，让主程序能搜索/反链/直接读到真实卡片内容。
       updateBlock 作用于文档根块（NodeDocument）时，官方语义是"删除全部子块后
       追加新内容"，正好用于整体刷新九宫格。
       本步失败只记日志，绝不影响已写入属性的权威数据。 */
    try {
      const md = buildMarkdown(board, board.note || "> " + this.t("docNote"), board.imageLine || "");
      const doc = await this.api("/api/block/updateBlock", {
        id: docId,
        dataType: "markdown",
        data: md
      });
      if (!doc || doc.code !== 0) console.warn("[nine-grid] doc body refresh failed", doc && doc.msg);
    } catch (e) { console.warn("[nine-grid] doc body refresh error", e); }
  }

  /* 桌面端走自定义页签；移动端（手机 App / 手机浏览器）没有自定义页签，
     同一个界面改成挂在全屏面板里，入口和操作保持一致。 */
  openGridTab() {
    if (typeof this._tabModel === "function") {
      try {
        openTab({
          app: this.app,
          custom: {
            title: this.t("name"),
            icon: "iconNineGrid",
            id: this.name + TAB_TYPE
          }
        });
        return;
      } catch (e) {
        console.warn("[nine-grid] open tab failed, use panel instead", e);
      }
    }
    this.openPanel();
  }

  /* 打开一篇思源文档：桌面走页签；手机端先收起全屏面板，否则文档被面板盖住 */
  openDocById(id) {
    if (!id) return;
    this.closePanel();
    openTab({ app: this.app, doc: { id: id } });
  }

  /* 移动端全屏面板：用纯 DOM 覆盖层承载同一套 .ng-root，不依赖页签能力。
     面板只在第一次打开时创建，之后只切换显隐——手机上每次重建整棵树有明显延迟。 */
  openPanel() {
    const plugin = this;
    let panel = document.querySelector(".ng-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "ng-panel";
      panel.innerHTML =
        '<div class="ng-panel-head">' +
          '<button type="button" class="ng-panel-btn" data-act="close" title="' + esc(this.t("closePanel")) + '" aria-label="' + esc(this.t("closePanel")) + '">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>' +
          '</button>' +
          '<span class="ng-panel-title">' + esc(this.t("name")) + '</span>' +
        '</div>' +
        '<div class="ng-panel-body"></div>';
      document.body.appendChild(panel);
      panel.querySelector('[data-act="close"]').addEventListener("click", function () { plugin.closePanel(); });
    }
    let root = panel.querySelector(".ng-panel-body > .ng-root");
    if (!root) {
      root = document.createElement("div");
      root.className = "ng-root ng-mobile";
      panel.querySelector(".ng-panel-body").appendChild(root);
      this._panelRoot = root;
      /* 首次打开：同步绘出工具栏/左栏/卡片，不等任何网络请求。
         卡片数据走 _boardCache，没有缓存时先显示"载入中"。 */
      this.render(root);
    } else {
      this._panelRoot = root;
      /* 复用面板：当前九宫格没变就只重画卡片区（有缓存时是同步绘制），
         工具栏与左栏保持不动；变了才整块重画，否则面包屑会停在上一篇 */
      if (root._ngCurrentId !== (this.currentId || "")) this.render(root);
      else this.refreshGridArea(root);
    }
    panel.classList.add("is-open");
    /* body 上的 class 只用来抬对话框层级；用普通 class 而非 :has()，
       避免面板内每次 DOM 变化都触发一次全树祖先匹配（手机卡顿来源） */
    document.body.classList.add("ng-panel-open");
    this._panelOpen = true;
  }

  closePanel() {
    const panel = document.querySelector(".ng-panel");
    this._panelOpen = false;
    /* 隐藏而不销毁：下次打开省掉整棵树的创建，关闭时也省掉一次 GC。
       只切 class，不碰 hidden 属性——hidden 等价于 display:none!important，
       会把面板的 display:flex 顶掉，开合时又变回整树重排。 */
    if (panel) panel.classList.remove("is-open");
    document.body.classList.remove("ng-panel-open");
  }

  refreshAll() {
    const self = this;
    this.views.forEach(function (root) { self.render(root); });
    if (this.dockRoot) this.render(this.dockRoot);
    /* 面板收着的时候不重画：看不见的界面没必要付渲染成本 */
    if (this._panelOpen && this._panelRoot && this._panelRoot.isConnected) this.render(this._panelRoot);
  }

  render(root) {
    if (root.classList.contains("ng-dock")) this.renderDock(root);
    else this.renderGrid(root);
  }

  renderDock(root) {
    const plugin = this;
    root.innerHTML = '<div class="ng-dock-head"><span>' + esc(this.t("name")) + '</span><span class="ng-dock-actions"><button type="button" data-act="refresh" title="' + esc(this.t("refresh")) + '">↻</button></span></div>' +
      '<button type="button" class="ng-dock-new" data-act="new">＋ ' + esc(this.t("newBoard")) + '</button>' +
      '<div class="ng-dock-list"></div>';
    const list = root.querySelector(".ng-dock-list");
    if (!this.boards.length) {
      list.innerHTML = '<div class="ng-empty">' + esc(this.t("noBoard")) + '</div>';
    } else {
      this.boards.forEach(function (b) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ng-dock-item" + (b.id === plugin.currentId ? " is-active" : "");
        btn.textContent = b.name;
        btn.addEventListener("click", function () {
          plugin.currentId = b.id;
          plugin.settings.currentId = b.id;
          plugin.safeSave(SETTINGS_FILE, plugin.settings);
          plugin.openGridTab();
          plugin.refreshAll();
        });
        list.appendChild(btn);
      });
    }
    root.querySelector('[data-act="refresh"]').addEventListener("click", function () { plugin.reloadBoards(); });
    root.querySelector('[data-act="new"]').addEventListener("click", function () { plugin.askNewBoard(); });
  }

  /* 单张卡片的内部 HTML（不含 .ng-card 外壳） */
  cardViewHtml(cells, i) {
    const title = esc(cells[i].title);
    const body = esc(cells[i].content);
    return '<span class="ng-num">' + (i + 1) + '</span>' +
      '<div class="ng-card-title">' + (title || '<span class="ng-ph">' + esc(this.t("titlePlaceholder")) + '</span>') + '</div>' +
      '<div class="ng-card-body">' + (body ? body.replace(/\r?\n/g, "<br>") : '<span class="ng-ph">' + esc(this.t("contentPlaceholder")) + '</span>') + '</div>';
  }

  /* 给一张卡片绑定单击编辑；click 绑在 card 节点上，不受 innerHTML 替换影响 */
  attachCard(card, i, board, root) {
    const plugin = this;
    card.addEventListener("click", function () {
      /* 编辑态里点输入框会冒泡到卡片：不拦会把正在编辑的内容重画掉 */
      if (card.classList.contains("is-editing")) return;
      plugin.lastCardIndex = i;
      const grid = card.parentNode;
      if (grid) grid.querySelectorAll(".ng-card").forEach(function (el) { el.classList.remove("is-selected"); });
      card.classList.add("is-selected");
      plugin.editCard(card, i, board, root);
    });
  }

  /* 一次性绘制 9 张卡片：用 fragment 整体替换，浏览器只重绘一次，无逐张 append 的空帧 */
  paintCards(root, board) {
    const grid = root.querySelector(".ng-grid");
    if (!grid) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 9; i++) {
      const card = document.createElement("div");
      card.className = "ng-card" + (i === 4 ? " is-center" : "") + (i === this.lastCardIndex ? " is-selected" : "");
      card.setAttribute("data-i", String(i));
      card.setAttribute("tabindex", "0");
      card.innerHTML = this.cardViewHtml(board.cells, i);
      this.attachCard(card, i, board, root);
      frag.appendChild(card);
    }
    grid.replaceChildren(frag);
  }

  /* 把某张卡片从编辑态还原为显示态：只换这张卡片的内部，整块界面与其它卡片都不动 */
  restoreCard(card, i, board) {
    card.classList.remove("is-editing");
    card.innerHTML = this.cardViewHtml(board.cells, i);
  }

  /* 切换九宫格时只重画卡片区，工具栏 select 保持用户当前选择，整块界面不重建 */
  refreshGridArea(root) {
    const plugin = this;
    root._ngRenderId = (root._ngRenderId || 0) + 1;
    const renderId = root._ngRenderId;
    const grid = root.querySelector(".ng-grid");
    if (!grid) return;
    const current = this.currentBoard();
    if (!current) {
      grid.innerHTML = this.emptyMainHtml();
      const btn = grid.querySelector('[data-act="new-main"]');
      if (btn) btn.addEventListener("click", function () { plugin.askNewBoard(); });
      return;
    }
    const cached = plugin._boardCache[current.id];
    if (cached) {
      plugin.paintCards(root, cached);
    } else {
      /* 没有缓存时卡片要等一次网络往返：先给占位文案，
         留白会让人以为点了没反应（手机端尤其明显） */
      grid.innerHTML = '<div class="ng-empty ng-loading">' + esc(this.t("loadingTip")) + '</div>';
      plugin.readBoard(current).then(function (board) {
        if (!root.isConnected || renderId !== root._ngRenderId) return;
        plugin.paintCards(root, board);
      }).catch(function (e) {
        grid.innerHTML = '<div class="ng-empty ng-empty-main">' + esc(String(e && e.message || plugin.t("loadFail"))) + '</div>';
      });
    }
  }

  /* 没有当前九宫格时的占位：数据还没加载完就说"载入中"，
     不能直接说"还没有九宫格"——启动瞬间那是句假话。 */
  emptyMainHtml() {
    if (!this._dataReady) return '<div class="ng-empty ng-loading">' + esc(this.t("loadingTip")) + '</div>';
    return '<div class="ng-empty-main"><div class="ng-empty-title">' + esc(this.t("noBoard")) + '</div>' +
      '<button type="button" class="ng-big-new" data-act="new-main">＋ ' + esc(this.t("newBoard")) + '</button></div>';
  }

  renderGrid(root) {
    const plugin = this;
    root._ngRenderId = (root._ngRenderId || 0) + 1;
    const renderId = root._ngRenderId;
    const current = this.currentBoard();
    /* 移动端：左栏是抽屉，默认收起；桌面端沿用用户上次的显隐设置 */
    const mobile = root.classList.contains("ng-mobile");
    const sideHidden = mobile ? true : !!this.settings.sideHidden;
    const hamburger = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';

    const toolbar = mobile
      ? '<div class="ng-toolbar ng-toolbar-mobile">' +
          '<button type="button" class="ng-icon-btn" data-act="side" title="' + esc(this.t("sideToggle")) + '">' + hamburger + '</button>' +
          '<span class="ng-crumb">' + this.crumbHtml(current) + '</span>' +
          '<span class="ng-spacer"></span>' +
          '<button type="button" class="ng-new-mini" data-act="new">＋</button>' +
          '<button type="button" class="ng-icon-btn" data-act="more" title="' + esc(this.t("more")) + '">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>' +
          '</button>' +
          '<div class="ng-more-pop" hidden>' +
            '<button type="button" data-act="rename"' + (current ? "" : " disabled") + '>' + esc(this.t("renameBoard")) + '</button>' +
            '<button type="button" data-act="delete"' + (current ? "" : " disabled") + '>' + esc(this.t("deleteBoard")) + '</button>' +
            '<button type="button" data-act="open"' + (current ? "" : " disabled") + '>' + esc(this.t("openInSiyuan")) + '</button>' +
            '<button type="button" data-act="export"' + (current ? "" : " disabled") + '>' + esc(this.t("exportImage")) + '</button>' +
            '<button type="button" data-act="refresh">' + esc(this.t("refresh")) + '</button>' +
            '<button type="button" data-act="settings">' + esc(this.t("settings")) + '</button>' +
          '</div>' +
        '</div>'
      : '<div class="ng-toolbar">' +
          '<button type="button" class="ng-icon-btn" data-act="side" title="' + esc(this.t("sideToggle")) + '">' + hamburger + '</button>' +
          '<span class="ng-brand">' + esc(this.t("name")) + '</span>' +
          '<span class="ng-crumb">' + this.crumbHtml(current) + '</span>' +
          '<span class="ng-spacer"></span>' +
          '<button type="button" data-act="new">' + esc(this.t("newBoard")) + '</button>' +
          '<button type="button" data-act="rename"' + (current ? "" : " disabled") + '>' + esc(this.t("renameBoard")) + '</button>' +
          '<button type="button" data-act="delete"' + (current ? "" : " disabled") + '>' + esc(this.t("deleteBoard")) + '</button>' +
          '<button type="button" data-act="open"' + (current ? "" : " disabled") + '>' + esc(this.t("openInSiyuan")) + '</button>' +
          '<button type="button" data-act="refresh">' + esc(this.t("refresh")) + '</button>' +
          '<button type="button" data-act="export"' + (current ? "" : " disabled") + '>' + esc(this.t("exportImage")) + '</button>' +
          '<button type="button" data-act="settings">' + esc(this.t("settings")) + '</button>' +
        '</div>';

    root.innerHTML =
      toolbar +
      '<div class="ng-layout' + (sideHidden ? " is-side-hidden" : "") + '">' +
        (mobile ? '<div class="ng-scrim"></div>' : '') +
        '<aside class="ng-side">' +
          '<input type="text" class="ng-search" placeholder="' + esc(this.t("searchPlaceholder")) + '">' +
          '<div class="ng-views">' +
            '<button type="button" class="ng-view-btn" data-view="cat">' + esc(this.t("viewCat")) + '</button>' +
            '<button type="button" class="ng-view-btn" data-view="time">' + esc(this.t("viewTime")) + '</button>' +
          '</div>' +
          '<div class="ng-list"></div>' +
          '<div class="ng-side-actions">' +
            '<button type="button" class="ng-side-new" data-act="new-side">＋ ' + esc(this.t("newBoard")) + '</button>' +
            '<button type="button" class="ng-side-cat" data-act="new-cat">＋ ' + esc(this.t("newCategory")) + '</button>' +
          '</div>' +
        '</aside>' +
        '<main class="ng-main">' +
          '<div class="ng-grid"></div>' +
          '<div class="ng-hint">' + esc(this.t("hint")) + '</div>' +
        '</main>' +
      '</div>';

    const grid = root.querySelector(".ng-grid");
    if (!current) {
      grid.innerHTML = this.emptyMainHtml();
      const btn = grid.querySelector('[data-act="new-main"]');
      if (btn) btn.addEventListener("click", function () { plugin.askNewBoard(); });
    } else {
      /* 缓存命中：同步绘制，切换/返回时不出现空网格的那一帧 */
      const cached = plugin._boardCache[current.id];
      if (cached) {
        plugin.paintCards(root, cached);
      } else {
        grid.innerHTML = '<div class="ng-empty ng-loading">' + esc(this.t("loadingTip")) + '</div>';
        plugin.readBoard(current).then(function (board) {
          if (!root.isConnected || renderId !== root._ngRenderId) return;
          plugin.paintCards(root, board);
        }).catch(function (e) {
          grid.innerHTML = '<div class="ng-empty ng-empty-main">' + esc(String(e && e.message || plugin.t("loadFail"))) + '</div>';
        });
      }
    }

    /* 分组视图切换：只重画左栏列表 */
    const view = this.settings.listView === "time" ? "time" : "cat";
    root.querySelectorAll(".ng-view-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === view);
      btn.addEventListener("click", function () {
        plugin.settings.listView = btn.getAttribute("data-view");
        plugin.safeSave(SETTINGS_FILE, plugin.settings);
        root.querySelectorAll(".ng-view-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        plugin.renderSide(root);
      });
    });

    /* 搜索：标题/分类即时过滤，正文命中由 SQL 异步补（九格内容会回写到正文，所以能搜到卡片文字） */
    const search = root.querySelector(".ng-search");
    search.value = this._query || "";
    let timer = 0;
    search.addEventListener("input", function () {
      const q = search.value;
      plugin._query = q;
      plugin.renderSide(root);
      clearTimeout(timer);
      timer = setTimeout(function () { plugin.searchContent(root, q); }, 260);
    });

    root.querySelector('[data-act="side"]').addEventListener("click", function () {
      const hidden = root.querySelector(".ng-layout").classList.toggle("is-side-hidden");
      /* 移动端抽屉开合只是临时状态，不写进设置，免得影响桌面端布局 */
      if (mobile) return;
      plugin.settings.sideHidden = hidden;
      plugin.safeSave(SETTINGS_FILE, plugin.settings);
    });

    /* 移动端：点遮罩收起抽屉 */
    const scrim = root.querySelector(".ng-scrim");
    if (scrim) {
      scrim.addEventListener("click", function () {
        root.querySelector(".ng-layout").classList.add("is-side-hidden");
      });
    }

    /* 移动端「更多」菜单：点按钮切换，点菜单项或点空白处收起。
       注意顺序——菜单项的动作先执行（导出浮层要按按钮实时位置定位），
       再冒泡到这里收起菜单，不能先隐藏否则取到的是 0 尺寸。 */
    const morePop = root.querySelector(".ng-more-pop");
    const moreBtn = root.querySelector('[data-act="more"]');
    if (morePop && moreBtn) {
      moreBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        morePop.hidden = !morePop.hidden;
      });
      root.addEventListener("click", function (ev) {
        if (morePop.hidden) return;
        if (ev.target === moreBtn || moreBtn.contains(ev.target)) return;
        morePop.hidden = true;
      });
    }

    root.querySelector('[data-act="new"]').addEventListener("click", function () { plugin.askNewBoard(); });
    root.querySelector('[data-act="new-side"]').addEventListener("click", function () { plugin.askNewBoard(); });
    root.querySelector('[data-act="new-cat"]').addEventListener("click", function () { plugin.askNewCategory(); });
    root.querySelector('[data-act="rename"]').addEventListener("click", function () { plugin.askRenameBoard(); });
    root.querySelector('[data-act="delete"]').addEventListener("click", function () { plugin.askDeleteBoard(); });
    root.querySelector('[data-act="open"]').addEventListener("click", function () {
      const b = plugin.currentBoard();
      if (b) plugin.openDocById(b.id);
    });
    root.querySelector('[data-act="refresh"]').addEventListener("click", function () { plugin.reloadBoards(); });
    root.querySelector('[data-act="settings"]').addEventListener("click", function () { plugin.openSettings(); });
    const exportBtn = root.querySelector('[data-act="export"]');
    exportBtn.addEventListener("click", function (ev) { plugin.showExportMenu(ev, root); });

    this.renderSide(root);
    /* 记住这次画的是哪一篇：面板复用时要靠它判断是重画卡片还是整块重画 */
    root._ngCurrentId = current ? current.id : "";
  }

  /* 文档所属分类：取文档路径的父级标题；与存放目录同名（或没有父级）即未分类。
     分类就是思源里的父文档，不另存字段，拖到别的父级下刷新就跟着变。 */
  categoryOf(meta) {
    const rootName = String(this.settings.parentPath || "").split("/").filter(Boolean).pop() || "";
    const segs = String((meta && meta.hpath) || "").split("/").filter(Boolean);
    if (segs.length < 2) return "";
    const parent = segs[segs.length - 2];
    return parent && parent !== rootName ? parent : "";
  }

  crumbHtml(meta) {
    if (!meta) return '<span class="ng-crumb-muted">' + esc(this.t("noBoard")) + '</span>';
    const cat = this.categoryOf(meta);
    return (cat ? '<span class="ng-crumb-cat">' + esc(cat) + ' / </span>' : "") +
      '<span class="ng-crumb-name">' + esc(meta.name) + '</span>';
  }

  knownCategories() {
    const self = this;
    const set = {};
    /* 先用文档树里的真实分类（含空分类），再用文档路径推导补漏，后者兼容旧数据 */
    (this._catDocs || []).forEach(function (c) { if (c.name) set[c.name] = 1; });
    this.boards.forEach(function (b) { const c = self.categoryOf(b); if (c) set[c] = 1; });
    return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, "zh"); });
  }

  /* 按分类或按更新时间出分组；组内一律更新时间倒序，保证新写的排在最前 */
  groupBoards(boards, view) {
    const self = this;
    const map = {};
    const push = function (k, b) { (map[k] = map[k] || []).push(b); };
    /* 分类视图先铺一遍所有真实分类：没有文档的分类也要出现（否则新建第二个分类时
       前面那个就从列表里消失，看着像被覆盖） */
    if (view !== "time") {
      (this._catDocs || []).forEach(function (c) { if (c.name) map[c.name] = map[c.name] || []; });
    }
    boards.forEach(function (b) {
      if (view === "time") {
        const t = toMs(b.updated);
        const d = t ? new Date(t) : null;
        const ok = d && !isNaN(d.getTime());
        push(ok ? d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") : "__", b);
      } else {
        push(self.categoryOf(b), b);
      }
    });
    const keys = Object.keys(map).sort(function (a, b) {
      if (view === "time") return b.localeCompare(a);
      if (!a) return 1;
      if (!b) return -1;
      return a.localeCompare(b, "zh");
    });
    return keys.map(function (k) {
      const items = map[k].slice().sort(function (a, b) {
        return toMs(b.updated) - toMs(a.updated);
      });
      let label;
      if (view === "time") {
        label = /^\d{4}-\d{2}$/.test(k) ? k.slice(0, 4) + " 年 " + Number(k.slice(5)) + " 月" : self.t("timeUnknown");
      } else {
        label = k || self.t("uncategorized");
      }
      return { key: k, label: label, items: items };
    });
  }

  filterBoards(q) {
    const kw = String(q || "").trim().toLowerCase();
    if (!kw) return this.boards;
    const hits = this._contentHits || {};
    return this.boards.filter(function (b) {
      return String(b.name || "").toLowerCase().indexOf(kw) >= 0 || !!hits[b.id];
    });
  }

  /* 只重画左栏，不动卡片区，避免搜索/切组时右侧闪一下 */
  renderSide(root) {
    const plugin = this;
    const list = root.querySelector(".ng-list");
    if (!list || !list.isConnected) return;
    const q = this._query || "";
    const view = this.settings.listView === "time" ? "time" : "cat";
    let groups = this.groupBoards(this.filterBoards(q), view);
    /* 搜索时把「零命中」的分类组收起来，否则结果里全是空组 */
    if (q) groups = groups.filter(function (g) { return g.items.length > 0; });

    list.innerHTML = "";
    if (!groups.length) {
      const empty = document.createElement("div");
      empty.className = "ng-list-empty";
      empty.textContent = q ? this.t("searchEmpty") : this.t("noBoard");
      list.appendChild(empty);
      return;
    }
    groups.forEach(function (g) {
      const head = document.createElement("div");
      head.className = "ng-group" + (g.items.length ? "" : " is-empty");
      const canAdd = view === "cat" && !g.items.length && g.key;
      head.innerHTML = '<span class="ng-group-name">' + esc(g.label) + '</span>' +
        (canAdd ? '<button type="button" class="ng-group-add" title="' + esc(plugin.t("newBoardHere")) + '">＋</button>' : "") +
        '<span class="ng-group-count">' + g.items.length + '</span>';
      if (canAdd) {
        head.querySelector(".ng-group-add").addEventListener("click", function (ev) {
          ev.stopPropagation();
          plugin.askNewBoard(g.key);
        });
      }
      list.appendChild(head);
      g.items.forEach(function (b) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "ng-item" + (b.id === plugin.currentId ? " is-active" : "");
        item.setAttribute("data-id", b.id);
        item.title = b.name;
        item.innerHTML = '<span class="ng-item-name">' + esc(b.name) + '</span>';
        item.addEventListener("click", function () { plugin.selectBoard(root, b.id); });
        list.appendChild(item);
      });
    });

    /* 选中项可能在第 100 条之外，渲染后把它带进可视区；只在列表本身可滚动时做，避免带动整页 */
    const active = list.querySelector(".ng-item.is-active");
    if (active && list.scrollHeight > list.clientHeight + 4) active.scrollIntoView({ block: "nearest" });
  }

  selectBoard(root, id) {
    /* 移动端点完列表项立刻收起抽屉；同一个也算，否则点了当前项没反应 */
    if (root.classList.contains("ng-mobile")) {
      const layout = root.querySelector(".ng-layout");
      if (layout) layout.classList.add("is-side-hidden");
    }
    if (!id || id === this.currentId) return;
    this.currentId = id;
    this.settings.currentId = id;
    this.lastCardIndex = null;
    this.safeSave(SETTINGS_FILE, this.settings);
    /* 列表只切选中态，不重排不重建：否则点击后条目会跳位置 */
    root.querySelectorAll(".ng-item").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-id") === id);
    });
    const crumb = root.querySelector(".ng-crumb");
    if (crumb) crumb.innerHTML = this.crumbHtml(this.currentBoard());
    root._ngCurrentId = id;
    this.refreshGridArea(root);
  }

  /* 正文搜索：保存时九格内容会回写进正文，所以查块内容就能命中卡片里的字。
     结果只参与过滤，不改任何权威数据；失败就当没有额外命中，不影响标题过滤。 */
  async searchContent(root, q) {
    const kw = String(q || "").trim();
    const token = this._searchToken = (this._searchToken || 0) + 1;
    if (kw.length < 2 || !this.settings.notebook || !this.boards.length) {
      /* 关键词变短时要把上一次的正文命中清掉并重画，否则列表还挂着上次的搜索结果 */
      const had = this._contentHits && Object.keys(this._contentHits).length > 0;
      this._contentHits = {};
      if (had && root.isConnected) this.renderSide(root);
      return;
    }
    const like = "%" + kw.replace(/[\\%_]/g, function (c) { return "\\" + c; }) + "%";
    const sql = "SELECT DISTINCT root_id FROM blocks WHERE box = '" + sqlEsc(this.settings.notebook) +
      "' AND type <> 'd' AND content LIKE '" + sqlEsc(like) + "' ESCAPE '\\' LIMIT 500";
    try {
      const res = await this.api("/api/query/sql", { stmt: sql });
      if (token !== this._searchToken || !root.isConnected) return;
      const hits = {};
      if (res && res.code === 0 && Array.isArray(res.data)) {
        res.data.forEach(function (r) { if (r && r.root_id) hits[r.root_id] = 1; });
      }
      this._contentHits = hits;
      this.renderSide(root);
    } catch (e) {
      console.warn("[nine-grid] content search failed", e);
    }
  }

  async reloadBoards() {
    const prev = this.currentId;
    const prevMeta = this.boards.find(function (b) { return b.id === prev; });
    /* 显式刷新要丢弃缓存，重新从思源文档读取（切换/保存走缓存，不走这里） */
    this._boardCache = {};
    this.boards = await this.listBoards();
    await this.loadCategories();
    const exists = this.boards.some(function (b) { return b.id === prev; });
    if (!exists && prev && await this.resolveDocId(prev)) {
      /* SQL 索引还没跟上新建文档时，列表会暂时漏掉它。
         文档确实存在就保留当前选中项，不让界面突然回到「还没有九宫格」。 */
      this.boards.unshift(prevMeta || { id: prev, name: "未命名", hpath: "", box: this.settings.notebook, updated: "" });
      this.currentId = prev;
    } else if (!exists) {
      this.currentId = this.boards.length ? this.boards[0].id : null;
    } else {
      this.currentId = prev;
    }
    this.refreshAll();
  }

  editCard(card, i, board, root) {
    const plugin = this;
    const title = card.querySelector(".ng-card-title").textContent;
    const phTitle = this.t("titlePlaceholder");
    const phBody = this.t("contentPlaceholder");
    /* 不再放「确认」按钮：失焦即保存，按钮没有实际作用，只会挡住正文并让人误以为必须点它 */
    card.innerHTML =
      '<input class="ng-t-input" type="text" value="' + esc(title === phTitle ? "" : title) + '" placeholder="' + esc(phTitle) + '">' +
      '<textarea class="ng-c-input" placeholder="' + esc(phBody) + '">' + esc(board.cells[i].content) + '</textarea>';
    const titleInput = card.querySelector(".ng-t-input");
    const bodyInput = card.querySelector(".ng-c-input");
    card.classList.add("is-editing");
    let done = false;
    titleInput.focus();

    const commit = async function () {
      if (done) return;
      done = true;
      /* 先还原这张卡片为显示态，立刻消除编辑框消失时的闪动；保存是后台异步的 */
      const newTitle = titleInput.value.trim();
      const newContent = bodyInput.value.trim();
      board.cells[i].title = newTitle;
      board.cells[i].content = newContent;
      plugin.restoreCard(card, i, board);
      try {
        await plugin.saveBoard(board);
      } catch (e) {
        showMessage(String(e && e.message || plugin.t("loadFail")));
      }
    };
    const cancel = function () { if (done) return; done = true; plugin.restoreCard(card, i, board); };

    /* 保存由失焦触发；Ctrl/⌘+Enter 与 Esc 保留为键盘快捷方式 */
    card.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); cancel(); }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); commit(); }
    });
    card.addEventListener("focusout", function () {
      setTimeout(function () {
        if (!done && !card.contains(document.activeElement)) commit();
      }, 0);
    });
  }

  promptDialog(titleText, label, defaultValue, onConfirm, wide) {
    const plugin = this;
    const dialog = new Dialog({
      title: titleText,
      content:
        '<div class="b3-dialog__content">' +
          '<label class="ng-field"><span>' + esc(label) + '</span><input class="b3-text-field fn__block ng-name-input" type="text" value="' + esc(defaultValue || "") + '"></label>' +
        '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-ok">' + esc(this.t("confirm")) + '</button>' +
        '</div>',
      width: wide || "440px"
    });
    const input = dialog.element.querySelector(".ng-name-input");
    const okBtn = dialog.element.querySelector(".ng-ok");
    const cancelBtn = dialog.element.querySelector(".b3-button--cancel");
    input.focus();
    input.select();
    cancelBtn.addEventListener("click", function () { dialog.destroy(); });
    /* 提交期间禁用两个按钮并加锁：连点确认/连按回车只会执行一次，
       否则每点一次就发一轮请求，重命名会被重复提交 */
    let busy = false;
    const ok = async function () {
      if (busy) return;
      const value = input.value.trim();
      if (!value) { showMessage(plugin.t("needName")); return; }
      busy = true;
      okBtn.disabled = true;
      cancelBtn.disabled = true;
      try {
        const result = await onConfirm(value, dialog);
        if (result !== false) { dialog.destroy(); return; }
      } catch (e) {
        showMessage(String((e && e.message) || plugin.t("loadFail")));
      }
      busy = false;
      okBtn.disabled = false;
      cancelBtn.disabled = false;
    };
    okBtn.addEventListener("click", ok);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); ok(); } });
    return dialog;
  }

  /* 新建对话框带「分类」：留空进未分类；填已有名字复用同名父文档，填新名字会顺带建分类文档。
     这样分类在思源文档树里是真实存在的，不依赖插件里的私有字段。 */
  async askNewBoard(presetCat) {
    const plugin = this;
    const current = this.currentBoard();
    const defaultCat = presetCat || (current ? this.categoryOf(current) : "");
    const cats = this.knownCategories();
    const listId = "ng-cat-" + String(Date.now());
    const dialog = new Dialog({
      title: this.t("newBoard"),
      content:
        '<div class="b3-dialog__content">' +
          '<label class="ng-field"><span>' + esc(this.t("name")) + '</span>' +
            '<input class="b3-text-field fn__block ng-name-input" type="text" placeholder="' + esc(this.t("namePlaceholder")) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("categoryLabel")) + '</span>' +
            '<input class="b3-text-field fn__block ng-cat-input" type="text" list="' + listId + '" value="' + esc(defaultCat) + '">' +
            '<datalist id="' + listId + '">' + cats.map(function (c) {
              return '<option value="' + esc(c) + '"></option>';
            }).join("") + '</datalist></label>' +
          '<div class="ng-field-tip">' + esc(this.t("categoryTip")) + '</div>' +
        '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-ok">' + esc(this.t("confirm")) + '</button>' +
        '</div>',
      width: "480px"
    });
    const nameInput = dialog.element.querySelector(".ng-name-input");
    const catInput = dialog.element.querySelector(".ng-cat-input");
    const okBtn = dialog.element.querySelector(".ng-ok");
    const cancelBtn = dialog.element.querySelector(".b3-button--cancel");
    nameInput.focus();
    cancelBtn.addEventListener("click", function () { dialog.destroy(); });

    /* 关键防重：确认按钮在请求期间禁用，并用 busy 挡住连点与连按回车。
       之前没有这层保护，每点一次就发一轮 createDocWithMd，所以会重复建出多篇。 */
    let busy = false;
    const ok = async function () {
      if (busy) return;
      const name = nameInput.value.trim();
      const cat = catInput.value.trim();
      if (!name) { showMessage(plugin.t("needName")); return; }
      if (plugin.boards.some(function (b) { return b.name === name; })) { showMessage(plugin.t("nameExists")); return; }
      busy = true;
      okBtn.disabled = true;
      cancelBtn.disabled = true;
      okBtn.textContent = plugin.t("creating");
      const board = {
        name: name,
        cells: Array.from({ length: 9 }, function (_, i) {
          return { title: i === 4 ? plugin.t("centerTitle") : "", content: "", color: "" };
        }),
        note: "> " + plugin.t("docNote"),
        imageLine: ""
      };
      try {
        const md = buildMarkdown(board, board.note, "");
        /* 3.8+ 必须用 parentID 消歧，path 只传末级标题，不能再传多层 hpath */
        const createDoc = async function () {
          const parentId = cat ? await plugin.ensureCategory(cat) : await plugin.ensureParent();
          const body = {
            notebook: plugin.settings.notebook,
            path: "/" + safeName(name),
            markdown: md,
            title: name
          };
          if (parentId) body.parentID = parentId;
          return plugin.api("/api/filetree/createDocWithMd", body);
        };
        let res = await createDoc();
        /* 父目录走 60 秒缓存（避免每次新建都查一次 SQL）；万一这篇存放目录被删或改名，
           缓存的 parentID 会失效，此时清掉缓存重建父目录并重试一次。 */
        if (res && res.code !== 0 && /not\s*found/i.test(String(res.msg || ""))) {
          plugin._parentId = "";
          plugin._parentCachedAt = 0;
          plugin._parentBox = "";
          plugin.settings.parentDocId = "";
          plugin._catDocs = [];
          res = await createDoc();
        }
        if (!res || res.code !== 0) throw new Error(res && res.msg ? res.msg : plugin.t("loadFail"));
        let id = typeof res.data === "string" ? res.data : (res.data && res.data.id) || (res.data && res.data.rootID);
        if (!id && res.data && res.data.docId) id = res.data.docId;
        if (!id) throw new Error(plugin.t("loadFail"));

        /* 打上识别标记 + 写入权威数据，供 listBoards/readBoard 可靠使用。
           直接用 createDocWithMd 返回的根 ID 写，索引没跟上时 writeAttrs 内部短暂重试；
           属性写失败不阻断新建：正文已由 createDocWithMd 生成，下次保存会补写。 */
        await plugin.writeAttrs(id, {
          "custom-siyuan-nine-grid": "1",
          "custom-ng-body-ver": "2",
          "custom-ng-data": JSON.stringify({ cells: board.cells, note: board.note || "", imageLine: "" })
        });

        /* 不依赖 SQL 反查时序：直接把新文档加入列表并选中；hpath 要带上分类，否则左栏会归到未分类 */
        const safeCat = cat ? safeName(cat) : "";
        const hpath = String(plugin.settings.parentPath || "") + (safeCat ? "/" + safeCat : "") + "/" + name;
        plugin._docIdKnown = plugin._docIdKnown || {};
        plugin._docIdKnown[id] = Date.now();
        plugin.boards.push({ id: id, name: name, hpath: hpath, box: plugin.settings.notebook, updated: String(Date.now()) });
        if (!Array.isArray(plugin.settings.boardIds)) plugin.settings.boardIds = [];
        if (plugin.settings.boardIds.indexOf(id) < 0) plugin.settings.boardIds.push(id);
        plugin.currentId = id;
        plugin.settings.currentId = id;
        plugin._query = "";
        plugin._contentHits = {};
        await plugin.safeSave(SETTINGS_FILE, plugin.settings);
        dialog.destroy();
        plugin.refreshAll();
        /* 后台静默对齐一次真实列表（补 updated / hpath）；不阻塞这次新建 */
        setTimeout(function () { plugin.reloadBoards(); }, 600);
      } catch (e) {
        busy = false;
        okBtn.disabled = false;
        cancelBtn.disabled = false;
        okBtn.textContent = plugin.t("confirm");
        showMessage(String((e && e.message) || plugin.t("loadFail")));
      }
    };
    okBtn.addEventListener("click", ok);
    nameInput.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); ok(); } });
  }

  /* 「新建分类」的显式入口：分类＝存放目录下的一个真实父文档，
     建好后插件左栏出现该分组，思源文档树里也是同一个目录（不是插件私有字段）。 */
  askNewCategory() {
    const plugin = this;
    const current = this.currentBoard();
    const cats = this.knownCategories();
    const listId = "ng-newcat-" + String(Date.now());
    const dialog = new Dialog({
      title: this.t("newCategory"),
      content:
        '<div class="b3-dialog__content">' +
          '<label class="ng-field"><span>' + esc(this.t("categoryName")) + '</span>' +
            '<input class="b3-text-field fn__block ng-cat-name" type="text" list="' + listId + '" placeholder="' + esc(this.t("categoryPlaceholder")) + '">' +
            '<datalist id="' + listId + '">' + cats.map(function (c) {
              return '<option value="' + esc(c) + '"></option>';
            }).join("") + '</datalist>' +
          '</label>' +
          '<div class="ng-field-tip">' + esc(this.t("newCategoryTip")) + '</div>' +
          '<label class="ng-check ng-move-check"' + (current ? "" : ' style="display:none"') + '>' +
            '<input class="ng-move-now" type="checkbox">' +
            '<span>' + esc(this.t("moveCurrentInto")) + '</span>' +
          '</label>' +
        '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-ok">' + esc(this.t("confirm")) + '</button>' +
        '</div>',
      width: "480px"
    });
    const input = dialog.element.querySelector(".ng-cat-name");
    const moveBox = dialog.element.querySelector(".ng-move-now");
    const okBtn = dialog.element.querySelector(".ng-ok");
    const cancelBtn = dialog.element.querySelector(".b3-button--cancel");
    input.focus();
    cancelBtn.addEventListener("click", function () { dialog.destroy(); });

    /* 与新建九宫格同一套防重：按钮禁用 + busy 挡住回车重复提交 */
    let busy = false;
    const ok = async function () {
      if (busy) return;
      const name = input.value.trim();
      if (!name) { showMessage(plugin.t("needName")); return; }
      const rootName = String(plugin.settings.parentPath || "").split("/").filter(Boolean).pop() || "";
      if (name === rootName) { showMessage(plugin.t("categoryIsRoot")); return; }
      const existed = cats.indexOf(name) >= 0;
      busy = true;
      okBtn.disabled = true;
      cancelBtn.disabled = true;
      okBtn.textContent = plugin.t("creating");
      try {
        const id = await plugin.ensureCategory(name);
        const rootId = plugin.settings.parentDocId || "";
        if (!id || (rootId && id === rootId)) throw new Error(plugin.t("newCategoryFail"));
        let moved = false;
        if (current && moveBox && moveBox.checked) {
          moved = await plugin.moveIntoCategory(current, name);
        }
        plugin.settings.listView = "cat";
        await plugin.safeSave(SETTINGS_FILE, plugin.settings);
        dialog.destroy();
        await plugin.reloadBoards();
        showMessage(existed
          ? plugin.t("categoryReused", { name: name }) + (moved ? "，" + plugin.t("movedOk") : "")
          : plugin.t("categoryCreated", { name: name }) + (moved ? "，" + plugin.t("movedOk") : ""));
      } catch (e) {
        busy = false;
        okBtn.disabled = false;
        cancelBtn.disabled = false;
        okBtn.textContent = plugin.t("confirm");
        showMessage(String((e && e.message) || plugin.t("newCategoryFail")));
      }
    };
    okBtn.addEventListener("click", ok);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); ok(); } });
  }

  /* 把一篇九宫格文档移动到某个分类（父文档）下面。
     主路径用 moveDocsByID；旧内核不认时退回按路径的 moveDocs。 */
  async moveIntoCategory(meta, catName) {
    const target = await this.ensureCategory(catName);
    const rootId = this.settings.parentDocId || "";
    if (!target || (rootId && target === rootId)) { showMessage(this.t("moveFail")); return false; }
    const docId = await this.resolveDocId(meta && meta.id);
    if (!docId) { showMessage(this.t("docMissing")); return false; }
    let res = await this.api("/api/filetree/moveDocsByID", { fromIDs: [docId], toID: target });
    if (!res || res.code !== 0) {
      const hpath = meta && meta.hpath ? meta.hpath : "";
      if (hpath) res = await this.api("/api/filetree/moveDocs", { fromPaths: [hpath], toID: target });
    }
    if (!res || res.code !== 0) {
      showMessage((res && res.msg) || this.t("moveFail"));
      return false;
    }
    return true;
  }

  async askRenameBoard() {
    const plugin = this;
    const meta = this.currentBoard();
    if (!meta) return;
    this.promptDialog(this.t("renameBoard"), this.t("name"), meta.name, async function (name) {
      if (name === meta.name) return true;
      if (plugin.boards.some(function (b) { return b.name === name; })) { showMessage(plugin.t("nameExists")); return false; }
      const docId = await plugin.resolveDocId(meta.id);
      if (!docId) { showMessage(plugin.t("docMissing")); return false; }
      /* 3.8+ 用 ByID 接口，避免 renameDoc 按路径定位触发歧义 */
      const res = await plugin.api("/api/filetree/renameDocByID", {
        id: docId,
        title: name
      });
      if (!res || res.code !== 0) { showMessage(plugin.t("saveFail", { msg: (res && res.msg) || "" })); return false; }
      /* 立即用新名更新内存并重画，不等 SQL 索引——renameDocByID 成功后 blocks 表的
         content 更新有延迟，旧代码立刻 reloadBoards 取回旧名，用户要手点刷新才看到新名。 */
      if (!plugin._renamedNames) plugin._renamedNames = {};
      plugin._renamedNames[docId] = { name: name, at: Date.now() };
      meta.name = name;
      const cached = plugin._boardCache && plugin._boardCache[meta.id];
      if (cached) cached.name = name;
      /* hpath 末段同步成新名，面包屑、分类归属立刻正确 */
      if (meta.hpath) {
        const parts = String(meta.hpath).split("/");
        if (parts.length > 1) { parts[parts.length - 1] = name; meta.hpath = parts.join("/"); }
        if (cached) cached.hpath = meta.hpath;
      }
      plugin.refreshAll();
      showMessage(plugin.t("saved"));
      /* 后台静默对齐 hpath / updated；_renamedNames 保证查到的旧名不会覆盖界面 */
      setTimeout(function () { plugin.reloadBoards(); }, 600);
      return true;
    });
  }

  askDeleteBoard() {
    const plugin = this;
    const meta = this.currentBoard();
    if (!meta) return;
    const dialog = new Dialog({
      title: this.t("deleteBoard"),
      content:
        '<div class="b3-dialog__content ft__breakword">' + esc(this.t("deleteConfirm", { name: meta.name })) + '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-ok">' + esc(this.t("confirm")) + '</button>' +
        '</div>',
      width: "440px"
    });
    dialog.element.querySelector(".b3-button--cancel").addEventListener("click", function () { dialog.destroy(); });
    dialog.element.querySelector(".ng-ok").addEventListener("click", async function () {
      const docId = await plugin.resolveDocId(meta.id);
      if (!docId) { showMessage(plugin.t("docMissing")); dialog.destroy(); return; }
      /* 3.8+ 用 ByID 接口，避免 removeDoc 按路径定位触发歧义 */
      const res = await plugin.api("/api/filetree/removeDocByID", {
        id: docId
      });
      if (!res || res.code !== 0) { showMessage(plugin.t("saveFail", { msg: (res && res.msg) || "" })); return; }
      if (Array.isArray(plugin.settings.boardIds)) {
        plugin.settings.boardIds = plugin.settings.boardIds.filter(function (x) { return x !== docId && x !== meta.id; });
        await plugin.safeSave(SETTINGS_FILE, plugin.settings);
      }
      plugin.currentId = null;
      plugin.lastCardIndex = null;
      dialog.destroy();
      await plugin.reloadBoards();
    });
  }

  /* 扫描导出图片目录。返回已经过双重白名单过滤的列表，
     只有符合导出命名规则的普通图片文件才会进入，目录/软链/其他文件全部排除。 */
  async listAssetFiles() {
    const res = await this.api("/api/file/readDir", { path: ASSET_DIR });
    if (!res || res.code !== 0) {
      throw new Error((res && res.msg) || this.t("assetsLoadFail", { msg: "" }));
    }
    return filterAssetEntries(res.data);
  }

  /* 删除导出图片的独立对话框：只列出白名单文件，默认一个都不勾选，
     用户主动勾选 → 弹窗确认 → 逐个真实删除 → 实时反馈，失败项保留可重试。 */
  openAssetManager() {
    const plugin = this;
    const dialog = new Dialog({
      title: this.t("manageAssets"),
      content:
        '<div class="b3-dialog__content ng-assets">' +
          '<div class="ng-field-tip">' + esc(this.t("manageAssetsTip")) + '</div>' +
          '<label class="ng-check ng-assets-all"><input type="checkbox" class="ng-assets-all-box"><span>' + esc(this.t("assetsSelectAll")) + '</span></label>' +
          '<div class="ng-assets-list"><div class="ng-field-tip ng-assets-status">' + esc(this.t("assetsScanning")) + '</div></div>' +
        '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-assets-del" disabled>' + esc(this.t("assetsDeleteSelected")) + '</button>' +
        '</div>',
      width: "520px"
    });
    const listEl = dialog.element.querySelector(".ng-assets-list");
    const allBox = dialog.element.querySelector(".ng-assets-all-box");
    const delBtn = dialog.element.querySelector(".ng-assets-del");
    dialog.element.querySelector(".b3-button--cancel").addEventListener("click", function () { dialog.destroy(); });

    const updateState = function () {
      const boxes = Array.prototype.slice.call(listEl.querySelectorAll(".ng-assets-box"));
      const checked = boxes.filter(function (b) { return b.checked; });
      delBtn.disabled = checked.length === 0;
      allBox.checked = boxes.length > 0 && checked.length === boxes.length;
      allBox.indeterminate = checked.length > 0 && checked.length < boxes.length;
      const status = listEl.querySelector(".ng-assets-status");
      if (status) status.textContent = plugin.t("assetsSelected", { n: String(checked.length) });
    };

    allBox.addEventListener("change", function () {
      listEl.querySelectorAll(".ng-assets-box").forEach(function (b) { b.checked = allBox.checked; });
      updateState();
    });

    const renderList = function (files) {
      if (!files.length) {
        listEl.innerHTML = '<div class="ng-field-tip">' + esc(plugin.t("assetsEmpty")) + '</div>';
        return;
      }
      const html = files.map(function (f) {
        const kb = Math.max(1, Math.round(f.size / 1024));
        return '<label class="ng-check ng-assets-row" title="' + esc(f.name) + '">' +
          '<input type="checkbox" class="ng-assets-box" value="' + esc(f.name) + '">' +
          '<span class="ng-assets-name">' + esc(f.name) + '</span>' +
          '<span class="ng-assets-size">' + esc(plugin.t("assetsUnit", { kb: String(kb) })) + '</span>' +
          '</label>';
      }).join("");
      listEl.innerHTML = html;
      listEl.querySelectorAll(".ng-assets-box").forEach(function (b) {
        b.addEventListener("change", updateState);
      });
      updateState();
    };

    plugin.listAssetFiles().then(function (files) {
      if (!dialog.element.isConnected) return;
      renderList(files);
    }).catch(function (e) {
      if (!dialog.element.isConnected) return;
      listEl.innerHTML = '<div class="ng-field-tip">' + esc(plugin.t("assetsLoadFail", { msg: String(e && e.message || "") })) + '</div>';
      delBtn.disabled = true;
    });

    delBtn.addEventListener("click", function () {
      const names = Array.prototype.slice.call(listEl.querySelectorAll(".ng-assets-box"))
        .filter(function (b) { return b.checked; })
        .map(function (b) { return b.value; });
      /* 第三道闸门：删除前再过一次白名单，任何非法名字直接拦下，绝不发删除请求 */
      const safe = names.filter(isExportAssetName);
      if (!safe.length) { showMessage(plugin.t("assetsLoadFail", { msg: "invalid selection" })); return; }

      const confirmDlg = new Dialog({
        title: plugin.t("manageAssets"),
        content:
          '<div class="b3-dialog__content ft__breakword">' + esc(plugin.t("assetsConfirm", { n: String(safe.length) })) + '</div>' +
          '<div class="b3-dialog__action">' +
            '<button type="button" class="b3-button b3-button--cancel">' + esc(plugin.t("cancel")) + '</button>' +
            '<span class="fn__space"></span>' +
            '<button type="button" class="b3-button b3-button--text ng-assets-ok">' + esc(plugin.t("confirm")) + '</button>' +
          '</div>',
        width: "440px"
      });
      confirmDlg.element.querySelector(".b3-button--cancel").addEventListener("click", function () { confirmDlg.destroy(); });
      confirmDlg.element.querySelector(".ng-assets-ok").addEventListener("click", async function () {
        confirmDlg.destroy();
        delBtn.disabled = true;
        let ok = 0, fail = 0;
        const total = safe.length;
        for (let i = 0; i < total; i++) {
          const name = safe[i];
          const status = listEl.querySelector(".ng-assets-status");
          if (status) status.textContent = plugin.t("assetsDeleting", { done: String(i + 1), total: String(total) });
          /* 第四次校验：路径由插件固定目录 + 已白名单文件名拼成，不接受任何外部路径 */
          const res = await plugin.api("/api/file/removeFile", { path: ASSET_DIR + "/" + name });
          if (res && res.code === 0) {
            ok++;
            const row = listEl.querySelector('.ng-assets-box[value="' + CSS.escape(name) + '"]');
            if (row) row.closest(".ng-assets-row").remove();
          } else {
            fail++;
            showMessage(plugin.t("assetsDeleteFail", { msg: (res && res.msg) || "" }));
          }
        }
        const finalStatus = listEl.querySelector(".ng-assets-status");
        if (finalStatus) {
          finalStatus.textContent = fail === 0
            ? plugin.t("assetsDeleted", { n: String(ok) })
            : plugin.t("assetsPartial", { ok: String(ok), fail: String(fail) });
        }
        allBox.checked = false;
        allBox.indeterminate = false;
        updateState();
        const left = listEl.querySelectorAll(".ng-assets-box").length;
        if (left === 0) listEl.innerHTML = '<div class="ng-field-tip">' + esc(plugin.t("assetsEmpty")) + '</div>';
      });
    });
  }

  openSettings() {
    const plugin = this;
    const s = this.settings;
    const dialog = new Dialog({
      title: this.t("settings"),
      content:
        '<div class="b3-dialog__content ng-settings">' +
          '<label class="ng-field"><span>' + esc(this.t("notebook")) + '</span><select class="b3-select fn__block ng-s-notebook"></select></label>' +
          /* 这里用 div 而不是 label：里面有按钮，按钮嵌在 label 里点一下会连带激活输入框 */
          '<div class="ng-field"><span>' + esc(this.t("parentPath")) + '</span>' +
            '<input class="b3-text-field fn__block ng-s-path" type="text" value="' + esc(s.parentPath) + '">' +
            '<div class="ng-field-tip">' + esc(this.t("parentPathTip")) + '</div>' +
            '<button type="button" class="b3-button b3-button--outline ng-s-open-dir">' + esc(this.t("openDir")) + '</button>' +
            '<div class="ng-field-tip ng-s-dup"' + (this._parentDupCount > 1 ? "" : ' hidden') + '>' +
              esc(this.t("dupParent", { n: String(this._parentDupCount || 2), name: this._parentDupName || "" })) +
            '</div>' +
          '</div>' +
          '<label class="ng-field"><span>' + esc(this.t("exportBg")) + '</span><input class="ng-s-bg" type="color" value="' + esc(hex(s.exportBg, "#ffffff")) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("exportInk")) + '</span><input class="ng-s-ink" type="color" value="' + esc(hex(s.exportInk, "#1f2329")) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("exportCenterBg")) + '</span><input class="ng-s-center" type="color" value="' + esc(hex(s.exportCenterBg, "#e8f0fe")) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("fontSize")) + '</span><input class="b3-text-field ng-s-font" type="number" min="12" max="40" value="' + Number(s.fontSize || 18) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("padding")) + '</span><input class="b3-text-field ng-s-pad" type="number" min="16" max="120" value="' + Number(s.padding || 48) + '"></label>' +
          '<label class="ng-field"><span>' + esc(this.t("outputScale")) + '</span><select class="b3-select ng-s-scale"><option value="1"' + (s.outputScale === 1 ? " selected" : "") + '>1x</option><option value="2"' + (s.outputScale === 2 ? " selected" : "") + '>2x</option><option value="3"' + (s.outputScale === 3 ? " selected" : "") + '>3x</option></select></label>' +
          '<label class="ng-check"><input class="ng-s-index" type="checkbox"' + (s.showIndex ? " checked" : "") + '><span>' + esc(this.t("showIndex")) + '</span></label>' +
          '<div class="ng-field ng-assets-field"><span>' + esc(this.t("manageAssets")) + '</span>' +
            '<div class="ng-field-tip">' + esc(this.t("manageAssetsTip")) + '</div>' +
            '<button type="button" class="b3-button b3-button--outline ng-s-assets">' + esc(this.t("manageAssets")) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="b3-dialog__action">' +
          '<button type="button" class="b3-button b3-button--cancel">' + esc(this.t("cancel")) + '</button>' +
          '<span class="fn__space"></span>' +
          '<button type="button" class="b3-button b3-button--text ng-ok">' + esc(this.t("confirm")) + '</button>' +
        '</div>',
      width: "480px"
    });
    const nbSelect = dialog.element.querySelector(".ng-s-notebook");
    this.listNotebooks().then(function (nbs) {
      nbs.forEach(function (n) {
        const op = document.createElement("option");
        op.value = n.id;
        op.textContent = n.name;
        op.selected = n.id === s.notebook;
        nbSelect.appendChild(op);
      });
    });
    dialog.element.querySelector(".b3-button--cancel").addEventListener("click", function () { dialog.destroy(); });
    /* 「在思源中打开该目录」：让用户亲眼看到存放目录是文档树里的一篇真实文档，
       而不是插件凭空造出来的一个设置项。目录还没建时不乱建，只说明情况。 */
    dialog.element.querySelector(".ng-s-open-dir").addEventListener("click", async function () {
      const id = await plugin.resolveParentDocId();
      if (!id) { showMessage(plugin.t("dirMissing")); return; }
      dialog.destroy();
      plugin.openDocById(id);
    });
    dialog.element.querySelector(".ng-s-assets").addEventListener("click", function () {
      dialog.destroy();
      plugin.openAssetManager();
    });
    dialog.element.querySelector(".ng-ok").addEventListener("click", async function () {
      const prevNotebook = plugin.settings.notebook;
      const prevPath = plugin.settings.parentPath;
      plugin.settings.notebook = nbSelect.value || plugin.settings.notebook;
      plugin.settings.parentPath = normalizePath(dialog.element.querySelector(".ng-s-path").value);
      plugin.settings.exportBg = dialog.element.querySelector(".ng-s-bg").value;
      plugin.settings.exportInk = dialog.element.querySelector(".ng-s-ink").value;
      plugin.settings.exportCenterBg = dialog.element.querySelector(".ng-s-center").value;
      plugin.settings.fontSize = Math.max(12, Math.min(40, Number(dialog.element.querySelector(".ng-s-font").value) || 18));
      plugin.settings.padding = Math.max(16, Math.min(120, Number(dialog.element.querySelector(".ng-s-pad").value) || 48));
      plugin.settings.outputScale = Number(dialog.element.querySelector(".ng-s-scale").value) || 2;
      plugin.settings.showIndex = dialog.element.querySelector(".ng-s-index").checked;
      /* 换了笔记本/目录：旧 parentDocId 属于旧库或旧路径，必须一起清掉，
         否则下一次新建会把新文档挂到别的库的父文档上（内核找不到就建到根目录 = 多一篇同名空笔记） */
      const moved = plugin.settings.notebook !== prevNotebook || plugin.settings.parentPath !== prevPath;
      if (moved) {
        plugin.settings.parentDocId = "";
        plugin.settings.currentId = "";
        plugin._parentId = "";
        plugin._parentCachedAt = 0;
        plugin._parentBox = "";
        plugin._parentDupCount = 0;
        plugin._catDocs = [];
        plugin._boardCache = {};
        plugin.boards = [];
        plugin.currentId = null;
      }
      await plugin.safeSave(SETTINGS_FILE, plugin.settings);
      dialog.destroy();
      if (moved) {
        /* 只重新加载，不在这里建目录：空目录等第一次新建九宫格时再建，
           否则一换笔记本就在文档树里凭空多出一篇空笔记。 */
        await plugin.reloadBoards();
      }
    });
  }

  /* 导出菜单改成普通 DOM 浮层：不依赖 SDK 的 Menu，点击位置和关闭行为都可控 */
  showExportMenu(ev, root) {
    const plugin = this;
    const meta = this.currentBoard();
    if (!meta) return;
    const old = document.querySelector(".ng-export-pop");
    if (old) old.remove();
    const pop = document.createElement("div");
    pop.className = "ng-export-pop";
    pop.innerHTML =
      '<div class="ng-export-group">' +
        '<span class="ng-export-label">' + esc(this.t("exportWhole")) + '</span>' +
        '<button type="button" data-k="whole" data-f="png">PNG</button>' +
        '<button type="button" data-k="whole" data-f="jpg">JPG</button>' +
      '</div>' +
      '<div class="ng-export-group">' +
        '<span class="ng-export-label">' + esc(this.t("exportSingle")) + '</span>' +
        '<button type="button" data-k="single" data-f="png"' + (this.lastCardIndex == null ? " disabled" : "") + '>PNG</button>' +
        '<button type="button" data-k="single" data-f="jpg"' + (this.lastCardIndex == null ? " disabled" : "") + '>JPG</button>' +
      '</div>';
    document.body.appendChild(pop);
    const rect = ev.currentTarget.getBoundingClientRect();
    /* 手机屏窄，从右侧按钮弹出时菜单会顶出屏幕，左右/上下都夹一下 */
    pop.style.left = Math.min(Math.max(8, Math.round(rect.left)), Math.max(8, window.innerWidth - 8 - pop.offsetWidth)) + "px";
    pop.style.top = Math.min(Math.round(rect.bottom + 6), Math.max(8, window.innerHeight - 8 - pop.offsetHeight)) + "px";
    const close = function () {
      pop.remove();
      document.removeEventListener("click", onDoc, true);
    };
    const onDoc = function (e) { if (!pop.contains(e.target)) close(); };
    setTimeout(function () { document.addEventListener("click", onDoc, true); }, 0);
    pop.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.disabled) return;
        const single = b.getAttribute("data-k") === "single";
        const fmt = b.getAttribute("data-f") === "jpg" ? "jpg" : "png";
        close();
        /* 打开面板/页签时已经把当前九宫格读进缓存，导出直接用它，省掉一轮网络往返。
           手机浏览器上这一轮可能是几秒，正是"点格式没反应"观感的一部分。 */
        const cached = plugin._boardCache && plugin._boardCache[meta.id];
        const run = function (board) {
          if (!board) return;
          plugin.exportPng(board, single ? plugin.lastCardIndex : null, fmt);
        };
        if (cached) {
          run(cached);
          return;
        }
        /* 缓存未命中才读文档；失败必须接住，否则界面上什么都不会发生 */
        plugin.readBoard(meta).then(run).catch(function (e) {
          showMessage(String(e && e.message || plugin.t("exportFail")));
        });
      });
    });
  }

  drawBoard(ctx, board, size, padding, base, singleIndex) {
    const s = this.settings;
    const ink = hex(s.exportInk, "#1f2329");
    const centerBg = hex(s.exportCenterBg, "#e8f0fe");
    const gap = Math.round(base * 0.018);
    const header = Math.round(base * 0.09);
    const font = Math.max(12, Number(s.fontSize) || 18);

    ctx.textBaseline = "top";
    ctx.fillStyle = ink;
    ctx.font = '500 ' + Math.round(font * 1.9) + 'px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
    ctx.fillText(board.name || "", padding, padding - Math.round(font * 0.2), size - padding * 2);

    if (singleIndex == null) {
      const areaW = base - padding * 2 - gap * 2;
      const areaH = base - padding * 2 - header - gap * 2;
      const cw = areaW / 3;
      const ch = areaH / 3;
      for (let i = 0; i < 9; i++) {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const x = padding + c * (cw + gap);
        const y = padding + header + r * (ch + gap);
        this.drawCard(ctx, board.cells[i], i, x, y, cw, ch, font, ink, centerBg, s.showIndex, 2, 5);
      }
    } else {
      const cw = base - padding * 2;
      const ch = base - padding * 2 - header;
      this.drawCard(ctx, board.cells[singleIndex], singleIndex, padding, padding + header, cw, ch, font, ink, centerBg, s.showIndex, 4, 9);
    }
  }

  drawCard(ctx, cell, index, x, y, w, h, font, ink, centerBg, showIndex, titleMax, bodyMax) {
    const isCenter = index === 4;
    ctx.fillStyle = isCenter ? centerBg : hex(this.settings.exportBg, "#ffffff");
    roundRect(ctx, x, y, w, h, Math.max(6, Math.round(w * 0.03)));
    ctx.fill();
    ctx.strokeStyle = isCenter ? ink : "rgba(0,0,0,0.14)";
    ctx.lineWidth = isCenter ? 2 : 1;
    ctx.stroke();

    const pad = Math.round(Math.min(w, h) * 0.09);
    const innerW = w - pad * 2;
    let cursor = y + pad;

    if (showIndex) {
      ctx.fillStyle = isCenter ? ink : "rgba(0,0,0,0.42)";
      ctx.font = '400 ' + Math.round(font * 0.7) + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(String(index + 1), x + w - pad, cursor, innerW);
      ctx.textAlign = "left";
      cursor += Math.round(font * 1.15);
    }

    ctx.fillStyle = ink;
    ctx.font = '500 ' + Math.round(font * 1.15) + 'px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
    const titleLines = wrapText(ctx, cell.title || "", innerW, titleMax);
    const lineH = Math.round(font * 1.45);
    for (let i = 0; i < titleLines.length; i++) {
      ctx.fillText(titleLines[i], x + pad, cursor, innerW);
      cursor += lineH;
    }

    cursor += Math.round(font * 0.4);
    ctx.fillStyle = isCenter ? ink : "rgba(0,0,0,0.74)";
    ctx.font = '400 ' + font + 'px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
    const remain = Math.max(1, Math.floor((y + h - pad - cursor) / lineH));
    const bodyLines = wrapText(ctx, cell.content || "", innerW, Math.min(bodyMax, remain));
    for (let i = 0; i < bodyLines.length; i++) {
      ctx.fillText(bodyLines[i], x + pad, cursor, innerW);
      cursor += lineH;
    }
  }

  makeCanvas(board, singleIndex) {
    const s = this.settings;
    const scale = Math.max(1, Math.min(4, Number(s.outputScale) || 2));
    const base = singleIndex == null ? 1200 : 900;
    const canvas = document.createElement("canvas");
    canvas.width = base * scale;
    canvas.height = base * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = hex(s.exportBg, "#ffffff");
    ctx.fillRect(0, 0, base, base);
    this.drawBoard(ctx, board, base, Math.max(16, Number(s.padding) || 48), base, singleIndex);
    return canvas;
  }

  async writeAssets(blob, fileName) {
    const form = new FormData();
    form.append("path", ASSET_DIR + "/" + fileName);
    form.append("file", blob, fileName);
    form.append("isDir", "false");
    form.append("modTime", String(Date.now()));
    const resp = await fetch("/api/file/putFile", { method: "POST", body: form });
    const out = await resp.json();
    if (!out || out.code !== 0) throw new Error(out && out.msg || this.t("assetsFail"));
    return out.data;
  }

  /* 导出走三条真实通道，哪条可用走哪条：
     1) 内核写盘 data/assets/九宫格卡片/（一定落地，可同步、可备份）
     2) 另存为：Chromium 的 showSaveFilePicker 是真「另存为」对话框；不可用时退回 <a download>
     3) 复制位图：Clipboard API 失败时退回选中图片 + execCommand("copy")
     思源桌面端没有实现 will-download，所以第 2 条不一定弹窗，因此第 1、3 条必须同时给。 */
  exportPng(board, singleIndex, format) {
    const plugin = this;
    const fmt = format === "jpg" ? "jpg" : "png";
    this.settings.exportFormat = fmt;
    let canvas;
    try {
      canvas = this.makeCanvas(board, singleIndex);
    } catch (e) {
      showMessage(String(e && e.message || plugin.t("exportFail")));
      return;
    }
    const baseName = safeName(board.name) + (singleIndex == null ? "" : "-" + (singleIndex + 1));
    const fileName = baseName + "." + fmt;
    const mime = fmt === "jpg" ? "image/jpeg" : "image/png";
    const quality = fmt === "jpg" ? 0.92 : undefined;

    const done = function (blob) {
      if (!blob) { showMessage(plugin.t("exportFail")); return; }
      /* 先弹导出界面，绝不等素材库上传：putFile 在手机浏览器/远程服务下可能慢到
         十几秒甚至一直挂起，串在它后面就是"点了格式没反应"。预览用 blob 本地生成，
         素材库写入放到对话框后台完成，路径拿到后再回填。 */
      plugin.showExportDialog(blob, "", fileName, fmt, board, singleIndex);
    };

    try {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(function (blob) { done(blob); }, mime, quality);
      } else {
        /* 极旧内核兜底：dataURL 转 blob */
        const url = canvas.toDataURL(mime, quality);
        const bin = atob(String(url).split(",")[1] || "");
        const buf = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        done(new Blob([buf], { type: mime }));
      }
    } catch (e) {
      showMessage(String(e && e.message || plugin.t("exportFail")));
    }
  }

  /* 系统「另存为」：showSaveFilePicker 必须在点击手势内同步发起，所以这里不做前置 await */
  async saveLocally(blob, fileName, fmt) {
    const types = fmt === "jpg"
      ? [{ description: "JPEG", accept: { "image/jpeg": [".jpg", ".jpeg"] } }]
      : [{ description: "PNG", accept: { "image/png": [".png"] } }];
    if (typeof window.showSaveFilePicker === "function") {
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: fileName, types: types });
        const writer = await handle.createWritable();
        await writer.write(blob);
        await writer.close();
        return { ok: true, how: "picker" };
      } catch (e) {
        if (e && e.name === "AbortError") return { ok: false, canceled: true };
        console.warn("[nine-grid] showSaveFilePicker failed", e);
      }
    }
    try {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 6000);
      return { ok: true, how: "download" };
    } catch (e) {
      return { ok: false, err: e };
    }
  }

  async copyText(text) {
    const s = String(text || "");
    if (!s) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(s);
        return true;
      }
    } catch (e) { console.warn("[nine-grid] clipboard.writeText failed", e); }
    try {
      const ta = document.createElement("textarea");
      ta.value = s;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  /* 复制位图：Clipboard API 在部分环境会被权限/焦点拦住，退回「选中图片 + execCommand」 */
  async copyImage(blob, fmt) {
    const mime = fmt === "jpg" ? "image/jpeg" : "image/png";
    try {
      if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([new ClipboardItem({ [mime]: blob })]);
        return true;
      }
    } catch (e) { console.warn("[nine-grid] clipboard.write failed", e); }
    try {
      const img = document.querySelector(".ng-export-preview img");
      if (!img) return false;
      const range = document.createRange();
      range.selectNode(img);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      const ok = document.execCommand("copy");
      sel.removeAllRanges();
      return !!ok;
    } catch (e) { return false; }
  }

  showExportDialog(blob, assetPath, fileName, fmt, board, singleIndex) {
    const plugin = this;
    /* 预览优先用本地 blob：图已生成即可显示，不必等素材库上传。
       createObjectURL 在个别内核可能被禁用，失败时退回素材库路径。 */
    let localUrl = "";
    try { localUrl = URL.createObjectURL(blob); } catch (e) { localUrl = ""; }
    const dirName = ASSET_DIR.replace(/^data\/assets\//, "");
    const assetUrl = encodeURI("/assets/" + dirName + "/" + fileName) + "?t=" + String(Date.now());
    const previewUrl = localUrl || assetUrl;
    /* 手机浏览器：showSaveFilePicker 不存在、<a download> 被忽略、剪贴板写图片也大多不支持，
       所以那三个按钮在手机上等于死按钮。这里不摆出来，只给真正能用的一条路——
       长按预览图存相册（上传完成后预览换成 /assets/... 真实地址，长按才存得了）。 */
    const mobile = !!document.querySelector(".ng-root.ng-mobile");
    const actionHtml = mobile
      ? '<a class="b3-button ng-open-origin is-disabled" aria-disabled="true">' + esc(this.t("openOriginal")) + '</a>' +
        '<span class="fn__space"></span>' +
        '<button type="button" class="b3-button b3-button--text ng-close">' + esc(this.t("confirm")) + '</button>'
      : '<button type="button" class="b3-button ng-save">' + esc(this.t("saveLocal")) + '</button>' +
        '<button type="button" class="b3-button ng-copy">' + esc(this.t("copyImage")) + '</button>' +
        '<button type="button" class="b3-button ng-copypath">' + esc(this.t("copyPath")) + '</button>' +
        '<span class="fn__space"></span>' +
        '<button type="button" class="b3-button b3-button--text ng-close">' + esc(this.t("confirm")) + '</button>';
    const dialog = new Dialog({
      title: this.t("exportImage"),
      content:
        '<div class="b3-dialog__content ng-export-dialog">' +
          '<div class="ng-export-fmt">' +
            '<button type="button" class="ng-fmt' + (fmt === "png" ? " is-active" : "") + '" data-f="png">PNG</button>' +
            '<button type="button" class="ng-fmt' + (fmt === "jpg" ? " is-active" : "") + '" data-f="jpg">JPG</button>' +
            '<span class="ng-export-size">' + esc(Math.round(blob.size / 1024) + " KB") + '</span>' +
          '</div>' +
          '<div class="ng-export-preview"><img class="ng-export-img" src="' + esc(previewUrl) + '" alt="' + esc(fileName) + '"></div>' +
          '<div class="ng-export-path">' + esc(assetPath ? this.t("exportSavedTo", { path: assetPath }) : this.t("exportWriting")) + '</div>' +
          '<div class="ng-field-tip">' + esc(this.t(mobile ? "mobileExportTip" : "exportTip")) + '</div>' +
        '</div>' +
        '<div class="b3-dialog__action ng-action-wrap">' + actionHtml + '</div>',
      width: "600px"
    });
    /* 可变的素材库路径：上传完成后回填，供"复制路径"用；不影响界面已弹出 */
    let savedPath = assetPath || "";
    const pathEl = dialog.element.querySelector(".ng-export-path");
    /* closePanel/关闭对话框时释放 blob URL，避免重复导出积累内存 */
    const destroy = dialog.destroy.bind(dialog);
    dialog.destroy = function () {
      try { if (localUrl) URL.revokeObjectURL(localUrl); } catch (e) {}
      destroy();
    };

    /* 素材库写入放到后台，绝不阻塞导出界面。上传可能很慢或失败，
       只更新一行提示文字；拿到路径后"复制路径"才复制真实路径。 */
    if (!savedPath) {
      plugin.writeAssets(blob, fileName).then(function (p) {
        savedPath = p || (ASSET_DIR + "/" + fileName);
        if (pathEl && pathEl.isConnected) {
          pathEl.textContent = plugin.t("exportSavedTo", { path: savedPath });
        }
        if (mobile) {
          /* 长按 blob: 图片多数手机存不了，换成素材库真实地址后才存得进相册 */
          const img = dialog.element.querySelector(".ng-export-img");
          if (img) img.src = assetUrl;
          const open = dialog.element.querySelector(".ng-open-origin");
          if (open) {
            open.href = assetUrl;
            open.target = "_blank";
            open.rel = "noopener";
            open.classList.remove("is-disabled");
            open.removeAttribute("aria-disabled");
          }
        }
      }).catch(function (e) {
        console.warn("[nine-grid] write assets failed", e);
        if (pathEl && pathEl.isConnected) pathEl.textContent = plugin.t("exportNoFile");
      });
    } else if (mobile) {
      /* 已有素材库路径：直接切真实地址，保证长按能存 */
      const img = dialog.element.querySelector(".ng-export-img");
      if (img) img.src = assetUrl;
      const open = dialog.element.querySelector(".ng-open-origin");
      if (open) {
        open.href = assetUrl;
        open.target = "_blank";
        open.rel = "noopener";
        open.classList.remove("is-disabled");
        open.removeAttribute("aria-disabled");
      }
    }

    dialog.element.querySelector(".ng-close").addEventListener("click", function () { dialog.destroy(); });

    /* 格式切换直接重导一张，不留在同一个对话框里改状态 */
    dialog.element.querySelectorAll(".ng-fmt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const next = btn.getAttribute("data-f") === "jpg" ? "jpg" : "png";
        if (next === fmt) return;
        dialog.destroy();
        plugin.exportPng(board, singleIndex, next);
      });
    });

    /* 手机端没有这三个按钮；桌面端照旧。分别判空，避免移动端 querySelector 返回 null 报错。 */
    const saveBtn = dialog.element.querySelector(".ng-save");
    if (saveBtn) saveBtn.addEventListener("click", async function () {
      /* 保存到本地只用已生成的 blob，与素材库是否上传成功无关 */
      const res = await plugin.saveLocally(blob, fileName, fmt);
      if (res.ok) {
        showMessage(res.how === "picker" ? plugin.t("saveOk") : plugin.t("saveDownload"));
      } else if (!res.canceled) {
        showMessage(plugin.t("saveFail", { msg: String((res.err && res.err.message) || "") }));
      }
    });

    const copyBtn = dialog.element.querySelector(".ng-copy");
    if (copyBtn) copyBtn.addEventListener("click", async function () {
      const ok = await plugin.copyImage(blob, fmt);
      showMessage(ok ? plugin.t("copyOk") : plugin.t("copyFail"));
    });

    const copyPathBtn = dialog.element.querySelector(".ng-copypath");
    if (copyPathBtn) copyPathBtn.addEventListener("click", async function () {
      const ok = await plugin.copyText(savedPath || fileName);
      showMessage(ok ? plugin.t("pathCopied") : plugin.t("copyFail"));
    });

    /* 「打开原图」用新标签打开素材库里的真实图片，用户可再长按保存。
       上传没完成时是禁用态（CSS pointer-events:none），这里再挡一层键盘触发。 */
    const openBtn = dialog.element.querySelector(".ng-open-origin");
    if (openBtn) openBtn.addEventListener("click", function (e) {
      if (openBtn.classList.contains("is-disabled")) { e.preventDefault(); return; }
    });
  }
}

/* 仅用于自检脚本验证「防误伤闸门」；挂在类上不改变导出结构，插件运行不受影响 */
NineGridPlugin._test = {
  isExportAssetName: isExportAssetName,
  filterAssetEntries: filterAssetEntries,
  ASSET_DIR: ASSET_DIR
};

module.exports = NineGridPlugin;
