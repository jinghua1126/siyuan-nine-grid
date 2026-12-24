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
  hint: "单击卡片编辑，失焦自动保存；也可在思源里直接改正文，回到插件或点「刷新」会同步回卡片",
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
  settingsSaveFail: "设置保存失败，请重试",
  saveFail: "保存失败：${msg}",
  docMissing: "找不到对应的思源文档，可能已被删除或移动。请点「刷新」重新载入。",
  docNote: "由九宫格卡片插件管理；卡片数据存于本文档属性。正文可以直接修改，回到插件或点「刷新」会同步回卡片。",
  clearGuard: "检测到九宫格数据即将全部变空，已停止保存以保护已有笔记；如果确实要清空，请逐格修改并至少保留一格内容。",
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

/* 给 SDK 存储读写加超时：思源 3.9 的 loadData 在个别异常下永远不回调，
   设置对话框的确认这种交互路径不能无限等下去 */
function withTimeout(p, ms, label) {
  return new Promise(function (resolve, reject) {
    let done = false;
    const timer = setTimeout(function () {
      if (done) return;
      done = true;
      reject(new Error((label || "timeout") + " timeout"));
    }, ms);
    Promise.resolve(p).then(function (v) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(v);
    }, function (e) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      reject(e);
    });
  });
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

/* 每个格子渲染成一张有底色/边框的卡片。空格子也保留完整卡片外观，
   这样无论填了几格，正文始终是稳定的 3×3，不会因为空格子塌缩成两列。 */
function cellStyle(isCenter) {
  /* 不要在这里写 flex: 1 1 0：桌面端思源 .sb[data-sb-layout="col"] > div 默认已有
     flex: 1 1 0（三卡等宽），但手机端（≤620px）会把 col 改成纵向堆叠并给子块
     flex: 0 1 auto；内联 flex: 1 1 0 会盖掉它，把卡片高度基准压成 0，
     只剩 min-height 那点高度，多段文字溢出、卡片互相重叠。 */
  const base = "min-width: 0; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; min-height: 5.5em; ";
  return isCenter
    ? base + "background-color: var(--b3-card-info-background); border: 1px solid var(--b3-theme-primary);"
    : base + "background-color: var(--b3-theme-surface); border: 1px solid var(--b3-border-color);";
}

/* 把用户文字写进正文前的行内转义：保证思源把卡片文字当纯文本显示，回读时能一字不差还原。
   本轮不做加粗/斜体/颜色/高亮等富文本（后续版本再加），先把内容完整、稳定放在第一位。 */
function escapeInline(s) {
  /* 纯文本写回思源：用 Markdown 反斜杠转义（思源回读 kramdown 时原样保留反斜杠），
     首字符若会触发块级语法（标题/引用/列表/分隔线/有序列表）也一并转义。 */
  let t = String(s == null ? "" : s);
  t = t.replace(/[\\`*_\[\]{}~|!$#^=<>]/g, function (c) { return "\\" + c; });
  /* 行首 + / - 会触发列表，有序列表数字加 . / ) 也要转义（放在全局转义之后，避免二次转义反斜杠） */
  t = t.replace(/^(\s*)([+\-])/, function (_, sp, c) { return sp + "\\" + c; });
  t = t.replace(/^(\s*\d+)([.)])(\s)/, function (_, d, dot, sp) { return d + "\\" + dot + sp; });
  return t;
}
/* 行内 span 文本编码：思源 TextMark 的正文按 HTML 实体存储（KeepEscaped），
   数字实体能保证 * _ ~ ^ = ` # $ [ ] ( ) { } | ! 等 Markdown 字符原样显示；
   反斜杠写成两个实体，避免它把紧跟的特殊字符实体"吃掉"。 */
function encodeRichText(s) {
  return String(s == null ? "" : s).replace(/[&<>"'*_~^=`#\[\](){}|!\\$]/g, function (c) {
    return "&#" + c.charCodeAt(0) + ";";
  });
}
/* HTML 属性值编码（data-href / data-content） */
function encodeRichAttr(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return "&#" + c.charCodeAt(0) + ";";
  });
}
function richDecodeEnt(s) {
  return String(s == null ? "" : s).replace(/&(#x[0-9a-fA-F]+|#\d+|nbsp|lt|gt|amp|quot|apos|#39);/g, function (m, e) {
    const k = e.toLowerCase();
    if (k === "nbsp") return " ";
    if (k === "lt") return "<";
    if (k === "gt") return ">";
    if (k === "amp") return "&";
    if (k === "quot") return '"';
    if (k === "apos" || k === "#39") return "'";
    if (k.charAt(0) === "#") {
      const cp = k.charAt(1) === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
      if (isNaN(cp) || cp <= 0 || cp > 0x10ffff) return m;
      try { return String.fromCodePoint(cp); } catch (err) { return m; }
    }
    return m;
  });
}

/* 每张卡片 = 一个纵向超级块容器（思源 {{{row}}} 里的子块从上到下堆叠；{{{col}}} 是左右分栏），
   标题段落和正文段落都在容器内部。这样在思源文档里于卡片内按回车，只会在卡片容器内
   新增一个段落（仍有卡片底色、留在卡片里），不会出现无样式的裸行把下面的卡片挤下去。 */
function cellMarkdown(cell, isCenter, idx) {
  const title = String(cell && cell.title || "").replace(/\s+/g, " ").trim();
  const content = String(cell && cell.content || "");
  /* 标题/正文用富文本写回思源，保留加粗/斜体/下划线/删除线/高亮/颜色；
     空标题仍用稳定的 **&nbsp;** 占位，保证回读一致。 */
  const titleKram = title ? richToKramdown(ensureBold(title)) : "**&nbsp;**";
  /* 标题、每一行正文各自成为卡片容器里的独立段落：段落之间必须空一行，
     否则思源会把连续多行并成同一个段落（软换行），在文档里没法按回车另起一段。
     正文按 run 拆行而不是切标记字符串：同一段样式跨多行时不会被切断（第二行不丢颜色）。
     整行空白的段落写成 &nbsp; 占位，回读时仍保留这一空行。 */
  const blocks = [titleKram];
  const bodyRuns = richTrimRuns(richParse(content));
  const bodyLines = bodyRuns.length ? richSplitLines(bodyRuns) : [];
  for (let i = 0; i < bodyLines.length; i++) {
    const line = bodyLines[i];
    const hasText = line.some(function (r) { return r.math || r.tag || r.href || String(r.t == null ? "" : r.t).trim(); });
    blocks.push(hasText ? richRunsToMarkup(line) : "&nbsp;");
  }
  if (!bodyLines.length) blocks.push("&nbsp;");
  /* 卡片容器必须用 row（纵向堆叠）：思源 3.9 里 data-sb-layout="col" 是左右并排，
     多个段落会被排成横排一行；row 才是从上到下（标题在上、每行正文各占一行）。 */
  const lines = ["{{{row", blocks.join("\n\n"), "}}}"];
  lines.push('{: custom-ng-i="' + idx + '" style="' + cellStyle(isCenter) + '"}');
  return lines.join("\n");
}

/* 生成思源原生超级块九宫格：外层 row（从上到下堆 3 行），每行是 col（左右并排 3 张卡片）；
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
      parts.push(cellMarkdown(board.cells[idx], idx === 4, idx));
    }
    parts.push("}}}");
  }
  parts.push("}}}");
  if (imageLine) { parts.push(""); parts.push(imageLine); }
  return parts.join("\n");
}

/* 解析九宫格：优先读超级块里 **标题**<br>正文 的段落，并兼容旧版 3×3 表格。
   这是旧格式兜底（仅在文档没有任何属性存档时使用）。 */
function parseMarkdown(kramdown) {
  const lines = String(kramdown || "").split(/\r?\n/);
  const imageLine = (lines.find(function (l) { return /^\s*!\[[^\]]*\]\(assets\//.test(l); }) || "").trim();
  const notes = lines.filter(function (l) { return /^\s*>/.test(l); }).map(function (l) { return l.trim(); });
  const cellTexts = lines.filter(function (l) { return /^\s*\*\*[^*]*\*\*<br>/.test(l); })
    .map(function (l) { return l.trim(); });
  const cells = [];
  for (let i = 0; i < 9; i++) cells.push({ title: "", content: "", color: "" });
  if (cellTexts.length) {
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

/* 正文与属性同步状态用的轻量哈希（djb2 + 长度）。只用于比较，不做安全用途 */
function dataHash(s) {
  const str = String(s == null ? "" : s);
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
  return h.toString(16) + "-" + str.length;
}

/* 把九宫格数据规范化后哈希：属性原始 JSON 的空白/字段顺序或 color 缺省都不影响结果 */
function boardDataHash(cells, note, imageLine) {
  const norm = (Array.isArray(cells) ? cells : []).map(function (c) {
    return { title: String(c && c.title || ""), content: String(c && c.content || "") };
  });
  return dataHash(JSON.stringify({ cells: norm, note: String(note || ""), imageLine: String(imageLine || "") }));
}

function decodeEntities(s) {
  return String(s == null ? "" : s)
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/* 思源 kramdown 会把正文里的 markdown 特殊字符转义，回读时还原，避免和卡片原文对不上 */
function unescapeMd(s) {
  return String(s == null ? "" : s).replace(/\\([\\`*_{}\[\]()#+\-.!~>|])/g, "$1");
}

function plainText(s) {
  return decodeEntities(unescapeMd(String(s == null ? "" : s).replace(/<br\s*\/?>/gi, "\n").replace(/\\\|/g, "|"))).trim();
}

/* ===== 富文本引擎 =====
   cells 的 title/content 存「规范化行内标记串」：
     **粗体**  *斜体*  <u>下划线</u>  ~~删除线~~  ==高亮==  <c2>颜色</c>（c2=思源 font-color2，也可 <c:#rrggbb>颜色</c>）
   一套 runs 同时驱动：插件界面 HTML、导出 PNG 绘制、写回思源 kramdown、以及内容比较，
   避免五条链路各写一套解析导致显示/导出/保存互相打架。 */
const RICH_FONT = '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
const RICH_PALETTE = {
  1: "#999999", 2: "#d23b2e", 3: "#c78500", 4: "#2f8f4e", 5: "#1f6fb5", 6: "#7a4fb5",
  7: "#b53b7a", 8: "#5b6573", 9: "#8a5a2b", 10: "#1f8a8a", 11: "#b5651f", 12: "#5c6bc0",
  13: "#7cb342", 14: "#8e24aa", 15: "#455a64"
};
/* 思源背景色 --b3-font-backgroundN（浅色系），canvas 兜底用 */
const RICH_BG_PALETTE = {
  1: "#f2f3f5", 2: "#fbe9e7", 3: "#fff4e5", 4: "#e9f7ef", 5: "#e8f1fb", 6: "#f1eafb",
  7: "#fbeaf2", 8: "#eef0f3", 9: "#f6efe7", 10: "#e6f4f4", 11: "#fff6dd", 12: "#eef0fc",
  13: "#f0f7e6", 14: "#f5eafa", 15: "#eceff1"
};
function richStyle(css) {
  const out = {};
  let s = String(css || "");
  /* IAL 里常见 style="color: ...;" 这种带引号外壳的写法，先取引号内的 CSS 声明 */
  const sm = /\bstyle\s*=\s*"([^"]*)"/i.exec(s);
  if (sm) s = sm[1];
  else s = s.replace(/^style\s*=\s*/i, "").replace(/^["']|["']$/g, "");
  s.split(/[;\n]/).forEach(function (item) {
    /* 字号：思源 span 里是 font-size: 20px */
    const fm = /^\s*font-size\s*:\s*(\d+(?:\.\d+)?)\s*px\s*$/i.exec(item);
    if (fm) { out.fs = Math.round(Number(fm[1])); return; }
    const m = /^\s*(color|background-color)\s*:\s*([^;]+?)\s*$/i.exec(item);
    if (!m) return;
    const v = m[2].trim();
    /* 前景色支持 --b3-font-colorN；背景色额外支持 --b3-font-backgroundN */
    const okc = /^var\(--b3-font-color\d+\)$/i.test(v) || /^#[0-9a-f]{3,8}$/i.test(v);
    const okbg = okc || /^var\(--b3-font-background\d+\)$/i.test(v);
    const key = m[1].toLowerCase() === "color" ? "c" : "bg";
    if (key === "c" && okc) out.c = v;
    else if (key === "bg" && okbg) out.bg = v;
  });
  return out;
}
function richCssBg(v) {
  if (!v) return "";
  if (/^#[0-9a-f]{3,8}$/i.test(v)) return v;
  const m = /^var\(--b3-font-(?:color|background)(\d+)\)$/i.exec(v);
  return m ? "var(--b3-font-background" + m[1] + ")" : "";
}
function richCssColor(v) {
  if (!v) return "";
  if (/^#[0-9a-f]{3,8}$/i.test(v)) return v;
  const m = /^var\(--b3-font-color(\d+)\)$/i.exec(v);
  return m ? "var(--b3-font-color" + m[1] + ")" : "";
}
function richCanvasColor(v, fallback) {
  const c = richCssColor(v);
  if (!c) return fallback;
  const m = /^var\(--b3-font-color(\d+)\)$/i.exec(c);
  if (!m) return c;
  try {
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const got = window.getComputedStyle(document.documentElement).getPropertyValue("--b3-font-color" + m[1]).trim();
      if (got) return got;
    }
  } catch (e) {}
  return RICH_PALETTE[m[1]] || fallback;
}
function richCanvasBg(v, fallback) {
  const c = richCssBg(v);
  if (!c) return fallback;
  const m = /^var\(--b3-font-background(\d+)\)$/i.exec(c);
  if (!m) return c;
  try {
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const got = window.getComputedStyle(document.documentElement).getPropertyValue("--b3-font-background" + m[1]).trim();
      if (got) return got;
    }
  } catch (e) {}
  return RICH_BG_PALETTE[m[1]] || fallback;
}
/* 旧版写回曾把 <u>/<sub>/<span> 等标签在文档里存成转义实体（&lt;u&gt;），导致思源显示源码。
   这里把真实 span 之外的这类实体恢复成标签语法，让旧数据也能被继续识别；span 内部的实体不动。 */
function recoverEscapedTags(s) {
  let out = "", i = 0;
  const stack = [];
  while (i < s.length) {
    const rest = s.slice(i);
    let m;
    if ((m = /^<span\b[^>]*>/i.exec(rest))) { stack.push("real"); out += m[0]; i += m[0].length; continue; }
    if ((m = /^<\/span\s*>/i.exec(rest)) && stack.length && stack[stack.length - 1] === "real") { stack.pop(); out += m[0]; i += m[0].length; continue; }
    if ((m = /^&lt;(\/?(?:span|sub|sup|kbd|code|u|s|mark|strong|em|i|b|del|strike)\b[^&]*?)&gt;/i.exec(rest))) {
      const raw = m[1];
      const isSpanOpen = /^span\b/i.test(raw);
      const isSpanClose = /^\/span\s*$/i.test(raw);
      const top = stack.length ? stack[stack.length - 1] : "";
      if (!stack.length) {
        const tag = "<" + raw.replace(/&quot;/gi, '"').replace(/&(?:#39|apos);/gi, "'").replace(/&amp;/gi, "&") + ">";
        if (isSpanOpen) stack.push("esc");
        out += tag; i += m[0].length; continue;
      }
      if (top === "esc" && isSpanClose) {
        stack.pop(); out += "</span>"; i += m[0].length; continue;
      }
    }
    out += s[i]; i++;
  }
  return out;
}
/* 识别思源回读 kramdown 里被保护空格包住的标记文本，返回字面内容 + 标记集合 */
const RICH_PADDED_AFTER = "(?=\\s*(?:<\\/|\\*\\*|\\*|~~|==|\\{\\:|$))";
const RICH_PADDED_PATTERNS = [
  [new RegExp("^\\*\\*\\*\\s([\\s\\S]*?)\\s\\*\\*\\*" + RICH_PADDED_AFTER), { b: true, i: true }],
  [new RegExp("^\\*\\*\\s([\\s\\S]*?)\\s\\*\\*" + RICH_PADDED_AFTER), { b: true }],
  [new RegExp("^~~\\s([\\s\\S]*?)\\s~~" + RICH_PADDED_AFTER), { s: true }],
  [new RegExp("^==\\s([\\s\\S]*?)\\s==" + RICH_PADDED_AFTER), { m: true }],
  [new RegExp("^\\*\\s([\\s\\S]*?)\\s\\*" + RICH_PADDED_AFTER), { i: true }],
  [new RegExp("^_\\s([\\s\\S]*?)\\s_" + RICH_PADDED_AFTER), { i: true }],
  [/^<u>\s([\s\S]*?)\s<\/u>/, { u: true }],
  [/^<sub>\s([\s\S]*?)\s<\/sub>/, { sub: true }],
  [/^<sup>\s([\s\S]*?)\s<\/sup>/, { sup: true }],
  [/^<kbd>\s([\s\S]*?)\s<\/kbd>/, { kbd: true }],
  /* 兜底：标记处于句中最常见形态（闭合符后面还有普通文字） */
  [/^\*\*\*\s([\s\S]*?)\s\*\*\*/, { b: true, i: true }],
  [/^\*\*\s([\s\S]*?)\s\*\*/, { b: true }],
  [/^~~\s([\s\S]*?)\s~~/, { s: true }],
  [/^==\s([\s\S]*?)\s==/, { m: true }],
  [/^\*\s([\s\S]*?)\s\*/, { i: true }],
  [/^_\s([\s\S]*?)\s_/, { i: true }],
  [/^<u>\s([\s\S]*?)\s<\/u>/, { u: true }],
  [/^<sub>\s([\s\S]*?)\s<\/sub>/, { sub: true }],
  [/^<sup>\s([\s\S]*?)\s<\/sup>/, { sup: true }],
  [/^<kbd>\s([\s\S]*?)\s<\/kbd>/, { kbd: true }]
];
function richPaddedRun(rest) {
  for (let z = 0; z < RICH_PADDED_PATTERNS.length; z++) {
    const m = RICH_PADDED_PATTERNS[z][0].exec(rest);
    if (m) return { text: m[1], flags: RICH_PADDED_PATTERNS[z][1], len: m[0].length };
  }
  return null;
}
function richParse(src) {
  /* 思源会围绕行内代码等插入零宽标记（\u200b/\u2060），它们不是正文，先去掉再解析 */
  const s0 = String(src == null ? "" : src).replace(/\r\n?/g, "\n").replace(/[\u200b\u2060]/g, "");
  /* 旧数据把 HTML 标签转义成 &lt;tag ...&gt;；只在真实 TextMark span 外部恢复成标签语法，
     span 内部的 &lt;...&gt; 属于正文文字，保持实体由字面解析处理。 */
  const s = recoverEscapedTags(s0);
  const runs = [];
  let text = "";
  const st = { b: false, i: false, u: false, s: false, m: false, c: "", bg: "", fs: 0, sub: false, sup: false, code: false, kbd: false, href: "", tag: false };
  const stack = [];
  let spanDepth = 0;
  function baseRun(t) {
    return { t: t, b: st.b, i: st.i, u: st.u, s: st.s, m: st.m, c: st.c, bg: st.bg, fs: st.fs, sub: st.sub, sup: st.sup, code: st.code, kbd: st.kbd, href: st.href, tag: st.tag, math: false };
  }
  function flush() {
    if (!text) return;
    runs.push(baseRun(text));
    text = "";
  }
  function push(k, v) { flush(); stack.push([k, st[k]]); st[k] = v; }
  function pop(k) {
    flush();
    for (let z = stack.length - 1; z >= 0; z--) {
      if (stack[z][0] === k) { st[k] = stack[z][1]; stack.splice(z, 1); return; }
    }
    st[k] = (k === "c" || k === "bg" || k === "href") ? "" : (k === "fs" ? 0 : false);
  }
  function toggle(k) { if (st[k]) pop(k); else push(k, true); }
  /* span 会同时设置多个 marks / fs/bg/c 属性，用独立栈保存进入前的完整快照 */
  const spanStack = [];
  function spanSnapshot() { return { b: st.b, i: st.i, u: st.u, s: st.s, m: st.m, c: st.c, bg: st.bg, fs: st.fs, sub: st.sub, sup: st.sup, code: st.code, kbd: st.kbd, href: st.href, tag: st.tag }; }
  function spanRestore(v) { st.b = v.b; st.i = v.i; st.u = v.u; st.s = v.s; st.m = v.m; st.c = v.c; st.bg = v.bg; st.fs = v.fs; st.sub = v.sub; st.sup = v.sup; st.code = v.code; st.kbd = v.kbd; st.href = v.href; st.tag = v.tag; }
  function applySpan(attrs) {
    flush();
    spanStack.push(spanSnapshot());
    spanDepth++;
    const a = String(attrs || "");
    const css = richStyle(a);
    if (css.fs) st.fs = css.fs;
    if (css.c) st.c = css.c;
    if (css.bg) st.bg = css.bg;
    const dm = /data-type\s*=\s*"([^"]*)"/i.exec(a);
    if (dm) {
      const typeMap = { strong: "b", b: "b", em: "i", i: "i", u: "u", s: "s", mark: "m", sub: "sub", sup: "sup", code: "code", kbd: "kbd" };
      dm[1].split(/\s+/).forEach(function (ty) {
        const key = typeMap[ty];
        if (key) st[key] = true;
        if (ty === "tag") st.tag = true;
        if (ty === "a") {
          const hm = /data-href\s*=\s*"([^"]*)"/i.exec(a);
          st.href = hm ? richDecodeEnt(hm[1].replace(/&quot;/g, '"')) : "";
        }
      });
    }
  }
  function closeSpan() {
    flush();
    if (spanStack.length) spanRestore(spanStack.pop());
    if (spanDepth > 0) spanDepth--;
  }
  /* 标签/公式/链接等整体型行内元素：连同当前样式一起压成单个 run */
  function pushSpecial(t, extra) {
    flush();
    const r = baseRun(t);
    Object.keys(extra || {}).forEach(function (k) { r[k] = extra[k]; });
    runs.push(r);
    text = "";
  }
  let i = 0;
  while (i < s.length) {
    const rest = s.slice(i);
    const ch = s[i];
    let m;
    /* 已进入 TextMark span：内部一律当字面文本（与思源 Lute 一致），只识别结束标签与实体 */
    if (spanDepth > 0) {
      if ((m = /^<\/span\s*>/i.exec(rest))) { closeSpan(); i += m[0].length; continue; }
      if ((m = /^<br\s*\/?>/i.exec(rest))) { text += "\n"; i += m[0].length; continue; }
      if (ch === "&") {
        m = /^&(?:#x[0-9a-fA-F]+|#\d+|nbsp|lt|gt|amp|quot|apos);/.exec(rest);
        if (m) { text += richDecodeEnt(m[0]); i += m[0].length; continue; }
      }
      text += ch; i += 1; continue;
    }
    /* 行内代码里的字符全部按字面保存，不解析内部标记 */
    if (st.code && ch !== "`") { text += ch; i += 1; continue; }
    if (ch === "\\" && i + 1 < s.length) { text += s[i + 1]; i += 2; continue; }
    if ((m = /^<br\s*\/?>/i.exec(rest))) { text += "\n"; i += m[0].length; continue; }
    if (ch === "&") {
      m = /^&(?:#x[0-9a-fA-F]+|#\d+|nbsp|lt|gt|amp|quot|apos);/i.exec(rest);
      if (m) { text += richDecodeEnt(m[0]); i += m[0].length; continue; }
    }
    if (ch === "{") {
      m = /^\{:([^}]*)\}/.exec(rest);
      if (m) {
        const css = richStyle(m[1]);
        flush();
        if (runs.length) {
          const last = runs[runs.length - 1];
          if (css.c) last.c = css.c;
          if (css.bg) last.bg = css.bg;
          if (css.fs) last.fs = css.fs;
        }
        i += m[0].length; continue;
      }
    }
    /* 思源导出「含不安全字符」的标记文本时会在标记内侧补一个保护空格：
       ** 文本 **、== 文本 ==、<u> 文本 </u>、*** 文本 *** 等；整段按字面内容收成一个带标记的 run */
    if (ch === "*" || ch === "~" || ch === "=" || ch === "<") {
      const padded = richPaddedRun(rest);
      if (padded) { pushSpecial(richDecodeEnt(padded.text), padded.flags); i += padded.len; continue; }
    }
    if (ch === "<") {
      if ((m = /^<span\b([^>]*)>/i.exec(rest))) {
        const attrs = m[1];
        /* 行内公式在思源里是 inline-math 渲染节点，公式正文存 data-content */
        if (/data-type\s*=\s*"[^"]*\binline-math\b/i.test(attrs)) {
          const cm = /data-content\s*=\s*"([^"]*)"/i.exec(attrs);
          pushSpecial(cm ? richDecodeEnt(cm[1].replace(/&quot;/g, '"')) : "", { math: true });
          i += m[0].length;
          const cm2 = /^<\/span\s*>/i.exec(s.slice(i));
          if (cm2) i += cm2[0].length;
          continue;
        }
        applySpan(attrs); i += m[0].length; continue;
      }
      if ((m = /^<\/span\s*>/i.exec(rest))) { closeSpan(); i += m[0].length; continue; }
      /* HTML 行内标签需要存在成对闭合才当作格式，避免普通文字里的 "<" 被吞掉 */
      if ((m = /^<(strong|b)>/i.exec(rest)) && /<\/(strong|b)>/i.test(rest.slice(m[0].length))) { toggle("b"); i += m[0].length; continue; }
      if ((m = /^<\/(strong|b)>/i.exec(rest))) { if (st.b) toggle("b"); i += m[0].length; continue; }
      if ((m = /^<(em|i)>/i.exec(rest)) && /<\/(em|i)>/i.test(rest.slice(m[0].length))) { toggle("i"); i += m[0].length; continue; }
      if ((m = /^<\/(em|i)>/i.exec(rest))) { if (st.i) toggle("i"); i += m[0].length; continue; }
      if ((m = /^<u>/i.exec(rest)) && /<\/u>/i.test(rest.slice(3))) { toggle("u"); i += 3; continue; }
      if ((m = /^<\/u>/i.exec(rest))) { if (st.u) toggle("u"); i += m[0].length; continue; }
      if ((m = /^<(s|del|strike)>/i.exec(rest)) && /<\/(s|del|strike)>/i.test(rest.slice(m[0].length))) { toggle("s"); i += m[0].length; continue; }
      if ((m = /^<\/(s|del|strike)>/i.exec(rest))) { if (st.s) toggle("s"); i += m[0].length; continue; }
      if ((m = /^<mark>/i.exec(rest)) && /<\/mark>/i.test(rest.slice(6))) { toggle("m"); i += 6; continue; }
      if ((m = /^<\/mark>/i.exec(rest))) { if (st.m) toggle("m"); i += m[0].length; continue; }
      if ((m = /^<sub>/i.exec(rest)) && /<\/sub>/i.test(rest.slice(5))) { toggle("sub"); i += 5; continue; }
      if ((m = /^<\/sub>/i.exec(rest))) { if (st.sub) toggle("sub"); i += m[0].length; continue; }
      if ((m = /^<sup>/i.exec(rest)) && /<\/sup>/i.test(rest.slice(5))) { toggle("sup"); i += 5; continue; }
      if ((m = /^<\/sup>/i.exec(rest))) { if (st.sup) toggle("sup"); i += m[0].length; continue; }
      if ((m = /^<kbd>/i.exec(rest)) && /<\/kbd>/i.test(rest.slice(5))) { toggle("kbd"); i += 5; continue; }
      if ((m = /^<\/kbd>/i.exec(rest))) { if (st.kbd) toggle("kbd"); i += m[0].length; continue; }
      if ((m = /^<code>/i.exec(rest)) && /<\/code>/i.test(rest.slice(6))) { toggle("code"); i += 6; continue; }
      if ((m = /^<\/code>/i.exec(rest))) { if (st.code) toggle("code"); i += m[0].length; continue; }
      if ((m = /^<\/c>/i.exec(rest))) { pop("c"); i += m[0].length; continue; }
      if ((m = /^<c(\d{1,2})>/i.exec(rest))) { push("c", "var(--b3-font-color" + Number(m[1]) + ")"); i += m[0].length; continue; }
      if ((m = /^<c:(#[0-9a-f]{3,8})>/i.exec(rest))) { push("c", m[1]); i += m[0].length; continue; }
    }
    /* 思源标签 #标签#、行内公式 $...$、链接 [文字](url)：统一成专用 run，渲染/导出/写回都保留原语义 */
    if (ch === "#" && !st.code) {
      m = /^#([^#\n]+)#/.exec(rest);
      if (m && String(m[1]).trim()) { pushSpecial(m[1], { tag: true }); i += m[0].length; continue; }
    }
    if (ch === "$" && !st.code) {
      m = /^\$(?!\d)([^$\n]+?)\$/.exec(rest);
      if (m) { pushSpecial(m[1], { math: true }); i += m[0].length; continue; }
    }
    if (ch === "[" && !st.code) {
      m = /^\[([^\[\]\n]+)\]\(([^()\s]+)\)/.exec(rest);
      if (m) { pushSpecial(m[1], { href: m[2] }); i += m[0].length; continue; }
    }
    if (rest.slice(0, 2) === "**") {
      if (st.b) { toggle("b"); i += 2; continue; }
      if (/^\*\*(?!\s)[\s\S]*?\*\*/.test(rest)) { toggle("b"); i += 2; continue; }
      text += ch; i += 1; continue;
    }
    /* 思源用 ~~~文字~~~ 表示"删除线 + 下标"（Lute 对三波浪有专门处理），单独在 ~~ 之前识别 */
    if (rest.slice(0, 3) === "~~~" && rest.charAt(3) !== "~") {
      if (st.s && st.sub) { pop("sub"); pop("s"); i += 3; continue; }
      if (!st.s && !st.sub && rest.indexOf("~~~", 3) > 3) {
        push("s", true);
        push("sub", true);
        i += 3; continue;
      }
    }
    if (rest.slice(0, 2) === "~~") {
      if (st.s) { toggle("s"); i += 2; continue; }
      if (/^~~(?!\s)[\s\S]*?~~/.test(rest)) { toggle("s"); i += 2; continue; }
      text += ch; i += 1; continue;
    }
    if (rest.slice(0, 2) === "==") {
      if (st.m) { toggle("m"); i += 2; continue; }
      if (/^==(?!\s)[\s\S]*?==/.test(rest)) { toggle("m"); i += 2; continue; }
      text += ch; i += 1; continue;
    }
    if (ch === "`") {
      /* 思源导出含反引号的代码时会用双反引号包裹（`` a`b ``），按围栏长度配对；内容整体按字面保存 */
      let n = 1;
      while (rest.charAt(n) === "`") n++;
      const fence = "`".repeat(n);
      let idx = -1;
      for (let p = n; p < rest.length;) {
        const q = rest.indexOf(fence, p);
        if (q < 0) break;
        if (rest.charAt(q + n) !== "`") { idx = q; break; }
        p = q + 1;
      }
      if (idx > n) {
        let inner = rest.slice(n, idx);
        if (/^ .* $/.test(inner) && /\S/.test(inner)) inner = inner.slice(1, -1);
        pushSpecial(inner, { code: true });
        i += idx + n; continue;
      }
      text += ch; i += 1; continue;
    }
    /* 下标 ~文字~：只在当前未处于下标且后面有配对闭合时进入；已有态时作闭合符 */
    if (ch === "~") {
      if (st.sub) { toggle("sub"); i += 1; continue; }
      if (!st.s && /^~[^\s~][^~\n]*?~/.test(rest)) { toggle("sub"); i += 1; continue; }
    }
    if (ch === "^") {
      if (st.sup) { toggle("sup"); i += 1; continue; }
      if (/^\^[^\s^][^^\n]*?\^/.test(rest)) { toggle("sup"); i += 1; continue; }
    }
    if (ch === "*" || ch === "_") {
      if (st.i) { toggle("i"); i += 1; continue; }
      if (/^\*(?!\s|\*)[^*\n]*?\*/.test(rest) || (ch === "_" && /^_(?!\s)[^_\n]*?_/.test(rest))) { toggle("i"); i += 1; continue; }
    }
    text += ch; i += 1;
  }
  flush();
  return runs;
}
function richPlain(s) {
  return richParse(s).map(function (r) { return r.t; }).join("");
}
function richSplitLines(runs) {
  const lines = [[]];
  runs.forEach(function (r) {
    const segs = String(r.t).split("\n");
    segs.forEach(function (seg, k) {
      if (k > 0) lines.push([]);
      if (seg) {
        const copy = {}; Object.keys(r).forEach(function (key) { copy[key] = r[key]; });
        copy.t = seg; lines[lines.length - 1].push(copy);
      }
    });
  });
  return lines;
}
/* 规范化成自己的标记串：既做比较，也存进 cell（写回时再转 kramdown） */
function richNormalize(s) {
  return richToMarkupRuns(richParse(s));
}
/* Lute/思源会把加粗/斜体/删除线/上下标边界上的空白移到标记外面；序列化前先同样拆开，
   这样插件属性与文档回读保持完全一致（下划线/高亮/代码/键盘/链接/标签不裁空白）。 */
function richPlainPiece(t) {
  return { t: t, b: false, i: false, u: false, s: false, m: false, c: "", bg: "", fs: 0, sub: false, sup: false, code: false, kbd: false, href: "", tag: false, math: false };
}
function richRunPieces(r) {
  if (r.math) return [r];
  if (!(r.b || r.i || r.s || r.sub || r.sup)) return [r];
  const m = /^([ \t]*)([\s\S]*?)([ \t]*)$/.exec(String(r.t == null ? "" : r.t));
  if (!m) return [r];
  if (!m[2]) return [richPlainPiece(r.t)];
  const out = [];
  if (m[1]) out.push(richPlainPiece(m[1]));
  out.push(Object.assign({}, r, { t: m[2] }));
  if (m[3]) out.push(richPlainPiece(m[3]));
  return out;
}
function richRunsToMarkup(runs) {
  let out = "";
  runs.forEach(function (r) {
    const t = String(r.t == null ? "" : r.t);
    if (t.indexOf("\n") < 0) {
      richRunPieces(r).forEach(function (p) { out += richRunMarkup(p); });
      return;
    }
    /* 换行两侧各属独立段落：按行拆开再编码，样式只包住每行自己的文字
       （与文档「每行正文各自一段」一致，回读时比较也稳定）。 */
    t.split("\n").forEach(function (part, k) {
      if (k > 0) out += "\n";
      if (!part) return;
      richRunPieces(Object.assign({}, r, { t: part })).forEach(function (p) { out += richRunMarkup(p); });
    });
  });
  return out;
}
/* 单个 run -> 思源原生 TextMark span：写回文档与内部规范化共用同一套编码。
   思源 3.x 的行内格式（粗体/斜体/下划线/删除线/高亮/上下标/代码/键盘）在 DOM 里就是
   <span data-type="strong em u s mark sub sup code kbd" style="...">，正文按 HTML 数字实体保存。
   直接写这种 TextMark 形态，任意组合都能在文档里完整渲染，不再受 Markdown 嵌套/IAL 位置限制。 */
function richRunMarkup(r) {
  if (r.math) {
    return '<span data-type="inline-math" data-subtype="math" data-content="' + encodeRichAttr(r.t) + '"></span>';
  }
  const types = [];
  if (r.tag) types.push("tag");
  if (r.href) types.push("a");
  if (r.b) types.push("strong");
  if (r.i) types.push("em");
  if (r.u) types.push("u");
  if (r.s) types.push("s");
  if (r.m) types.push("mark");
  if (r.sub) types.push("sub");
  if (r.sup) types.push("sup");
  if (r.code) types.push("code");
  if (r.kbd) types.push("kbd");
  const style = [];
  if (r.fs) style.push("font-size: " + r.fs + "px");
  if (r.c) style.push("color: " + r.c);
  if (r.bg) style.push("background-color: " + r.bg);
  if (!types.length && !style.length) return escapeInline(r.t);
  if (r.tag && types.length === 1 && !style.length) {
    return '<span data-type="tag">' + encodeRichText(r.t) + "</span>";
  }
  /* 纯文本也包进 data-type="text" 的 TextMark span：思源回读 kramdown 时不会转义普通文本里的
     Markdown 字符，只有包在 span 里才能原样保留 * _ ~ ^ = ` # $ 等字面量。 */
  let attrs = 'data-type="' + (types.length ? types.join(" ") : "text") + '"';
  if (r.href) attrs += ' data-href="' + encodeRichAttr(r.href) + '"';
  if (style.length) attrs += ' style="' + style.join("; ") + ';"';
  return "<span " + attrs + ">" + encodeRichText(r.t) + "</span>";
}
/* 写回思源正文：每个 run 输出原生 TextMark span / 纯文本数字实体，文档端渲染与插件端解析一致 */
function richToKramdown(s) {
  return richRunsToMarkup(richParse(s));
}
/* 插件界面 HTML：文本转义、样式走白名单。
   forEdit=true 时用于可编辑区（contenteditable）：链接渲染成 span（点按只定位光标、不会跳转），
   其余与显示态完全一致，保证「点开编辑看到的就是排版后的样子」。 */
function richToHtml(s, forEdit) {
  let out = "";
  richParse(s).forEach(function (r) {
    const style = [];
    if (r.b) style.push("font-weight:700");
    if (r.i) style.push("font-style:italic");
    const dec = [];
    if (r.u) dec.push("underline");
    if (r.s) dec.push("line-through");
    if (dec.length) style.push("text-decoration:" + dec.join(" "));
    if (r.bg) {
      const bg = richCssBg(r.bg);
      if (bg) style.push("background-color:" + bg);
    } else if (r.m) {
      style.push("background-color:rgba(255,235,59,.5)");
    }
    const c = richCssColor(r.c);
    if (c) style.push("color:" + c);
    if (r.fs) style.push("font-size:" + r.fs + "px");
    let txt = r.t.split("\n").map(esc).join("<br>");
    /* 标签 #文字#（思源样式）、链接、公式都按语义输出；危险协议不生成可点链接 */
    if (r.tag) txt = "#" + txt + "#";
    if (r.href) {
      const url = String(r.href || "");
      if (/^(https?:\/\/|mailto:|#|\/)/i.test(url)) {
        txt = forEdit
          ? '<span class="ng-link" data-ng-href="' + esc(url) + '">' + txt + "</span>"
          : '<a class="ng-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + txt + "</a>";
      }
    }
    /* 用语义标签渲染上下标/代码/键盘，交给 CSS 统一控制显示 */
    if (r.sub) txt = "<sub>" + txt + "</sub>";
    if (r.sup) txt = "<sup>" + txt + "</sup>";
    if (r.code) txt = "<code>" + txt + "</code>";
    if (r.kbd) txt = "<kbd>" + txt + "</kbd>";
    if (r.math) txt = '<span class="ng-math">' + txt + "</span>";
    if (r.tag) txt = '<span class="ng-tag">' + txt + "</span>";
    /* 高亮(mark)与背景色同时存在时外观只显示背景色；编辑态额外挂标记，失焦还原时不会丢掉高亮 */
    const markAttr = (forEdit && r.m && r.bg) ? ' data-ng-mark="1"' : "";
    out += style.length ? '<span style="' + style.join(";") + '"' + markAttr + '>' + txt + "</span>" : txt;
  });
  return out;
}
/* ---- 插件内编辑态：contenteditable DOM -> 富文本标记串 ----
   编辑框由 richToHtml(s, true) 渲染，看到的就是排版后的文字（不再把标记串当文本显示）。
   浏览器在输入/换行时会复制、拆分这些 span，所以这里按实际的标签名 + inline style 归并，
   不依赖固定结构；块级元素（div/p）与 <br> 折算成换行，标签/公式按语义还原。 */
function richEditColorToken(v, allowBg) {
  const s = String(v == null ? "" : v).trim();
  if (/^#[0-9a-f]{3,8}$/i.test(s)) return s;
  let m = /^var\(--b3-font-(color|background)(\d+)\)$/i.exec(s);
  if (m) {
    if (m[1].toLowerCase() === "color") return "var(--b3-font-color" + m[2] + ")";
    return allowBg ? "var(--b3-font-background" + m[2] + ")" : "";
  }
  /* 浏览器会把 #ff0000 之类的 inline style 写成 rgb(...)，换回 #rrggbb 再存 */
  m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(s);
  if (m) {
    return "#" + [m[1], m[2], m[3]].map(function (n) {
      const h = Number(n).toString(16);
      return h.length < 2 ? "0" + h : h;
    }).join("");
  }
  return "";
}
function richEditApplyStyle(st, css) {
  String(css || "").split(";").forEach(function (item) {
    const cut = item.indexOf(":");
    if (cut < 0) return;
    const k = item.slice(0, cut).trim().toLowerCase();
    const v = item.slice(cut + 1).trim();
    if (!v) return;
    if (k === "font-weight") {
      if (/^(bold|bolder)$/i.test(v) || Number(v) >= 600) st.b = true;
      else if (/^(normal|lighter)$/i.test(v) || (isFinite(Number(v)) && Number(v) < 600)) st.b = false;
    } else if (k === "font-style") {
      if (/italic|oblique/i.test(v)) st.i = true;
      else if (/^normal$/i.test(v)) st.i = false;
    } else if (k === "text-decoration" || k === "text-decoration-line") {
      if (/underline/i.test(v)) st.u = true;
      if (/line-through/i.test(v)) st.s = true;
    } else if (k === "font-size") {
      const fm = /^(\d+(?:\.\d+)?)px$/i.exec(v);
      if (fm) st.fs = Math.round(Number(fm[1]));
    } else if (k === "color") {
      const c = richEditColorToken(v, false);
      if (c) st.c = c;
    } else if (k === "background-color") {
      /* 高亮（mark）显示成半透明黄底，与真实背景色区分 */
      if (/^rgba\(\s*255\s*,\s*235\s*,\s*59\s*,\s*0?\.5\s*\)$/i.test(v)) st.m = true;
      else {
        const bg = richEditColorToken(v, true);
        if (bg) st.bg = bg;
      }
    }
  });
}
function richEditState() {
  return { b: false, i: false, u: false, s: false, m: false, c: "", bg: "", fs: 0, sub: false, sup: false, code: false, kbd: false, href: "", tag: false, math: false };
}
function richEditSame(a, b) {
  return !!(a && b) && a.b === b.b && a.i === b.i && a.u === b.u && a.s === b.s && a.m === b.m &&
    a.c === b.c && a.bg === b.bg && a.fs === b.fs && a.sub === b.sub && a.sup === b.sup &&
    a.code === b.code && a.kbd === b.kbd && a.href === b.href && a.tag === b.tag && a.math === b.math;
}
function richDomRuns(root) {
  const runs = [];
  const plainState = richEditState();
  /* 当前行状态：
     lineActive = 这一行已经开始（有文字，或是一个空块）；
     afterBlock = 刚结束一个块级元素，它的这一行已封口，后面再有内容要先换行。
     浏览器回车会生成 <div> 块（Chrome）或 <br>（Firefox）；空块 <div><br></div>
     也算独立的一行，这样连按两次回车产生的空行提交后不会丢。 */
  let lineActive = false;
  let afterBlock = false;
  function emit(t, st) {
    if (!t) return;
    const r = Object.assign({}, st);
    r.t = t;
    const prev = runs.length ? runs[runs.length - 1] : null;
    if (prev && richEditSame(prev, r) && !r.math && !prev.math) { prev.t += t; return; }
    runs.push(r);
  }
  function newline() {
    emit("\n", plainState);
    lineActive = false;
    afterBlock = false;
  }
  function openTextLine() {
    if (afterBlock) { emit("\n", plainState); afterBlock = false; lineActive = true; }
    else if (!lineActive) lineActive = true;
  }
  function walkChildren(el, st) {
    const kids = el.childNodes || [];
    for (let i = 0; i < kids.length; i++) {
      const c = kids[i];
      if (c && c.nodeType === 1 && String(c.tagName || "").toLowerCase() === "br") {
        /* contenteditable 末尾的 <br> 是空行占位，不代表真的多一个换行 */
        if (i === kids.length - 1) continue;
        newline();
        continue;
      }
      walk(c, st);
    }
  }
  function walk(node, st) {
    if (!node) return;
    if (node.nodeType === 3) {
      const t = String(node.nodeValue == null ? "" : node.nodeValue).replace(/[\u200b\u2060]/g, "").replace(/\u00a0/g, " ");
      if (!t) return;
      openTextLine();
      emit(t, st);
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = String(node.tagName || "").toLowerCase();
    const ns = Object.assign({}, st);
    const cls = " " + String(node.className || "").replace(/\s+/g, " ") + " ";
    const attr = function (name) { return node.getAttribute ? (node.getAttribute(name) || "") : ""; };
    if (/\bng-tag\b/.test(cls)) {
      /* 标签在界面里显示成 #文字#：照常走子节点（样式/链接不丢），再把首尾两个 # 去掉 */
      ns.tag = true;
      ns.href = "";
      richEditApplyStyle(ns, attr("style"));
      const start = runs.length;
      walkChildren(node, ns);
      let first = -1, last = -1;
      for (let i = start; i < runs.length; i++) if (runs[i].t) { if (first < 0) first = i; last = i; }
      if (first >= 0 && runs[first].t.charAt(0) === "#") runs[first].t = runs[first].t.slice(1);
      if (last >= 0 && runs[last].t && runs[last].t.charAt(runs[last].t.length - 1) === "#") {
        runs[last].t = runs[last].t.slice(0, -1);
      }
      return;
    }
    if (/\bng-math\b/.test(cls)) {
      ns.math = true;
      const mt = String(node.textContent == null ? "" : node.textContent);
      if (mt) { openTextLine(); emit(mt, ns); }
      return;
    }
    if (tag === "strong" || tag === "b") ns.b = true;
    else if (tag === "em" || tag === "i") ns.i = true;
    else if (tag === "u") ns.u = true;
    else if (tag === "s" || tag === "strike" || tag === "del") ns.s = true;
    else if (tag === "mark") ns.m = true;
    else if (tag === "sub") ns.sub = true;
    else if (tag === "sup") ns.sup = true;
    else if (tag === "code") ns.code = true;
    else if (tag === "kbd") ns.kbd = true;
    if (/\bng-link\b/.test(cls) || tag === "a") {
      const url = attr("data-ng-href") || attr("href");
      ns.href = (url && /^(https?:\/\/|mailto:|#|\/)/i.test(url)) ? url : "";
    }
    richEditApplyStyle(ns, attr("style"));
    if (attr("data-ng-mark") === "1") ns.m = true;
    const block = tag === "div" || tag === "p" || tag === "li";
    if (block) {
      if (afterBlock) { emit("\n", plainState); afterBlock = false; lineActive = false; }
      else if (lineActive) { emit("\n", plainState); lineActive = false; }
      walkChildren(node, ns);
      /* 块级元素自己占一行：不论有没有内容都要封口，空块才能留下空行 */
      lineActive = true;
      afterBlock = true;
      return;
    }
    walkChildren(node, ns);
  }
  walkChildren(root, plainState);
  /* 去掉首尾 # 后可能留下空 run 或相邻同签名 run，收拢一遍 */
  const out = [];
  runs.forEach(function (r) {
    if (!r || !r.t) return;
    const prev = out.length ? out[out.length - 1] : null;
    if (prev && richEditSame(prev, r) && !r.math && !prev.math) { prev.t += r.t; return; }
    out.push(r);
  });
  return out;
}
/* 去掉首尾空白（含换行），按 run 处理而不是裁剪标记串，避免切坏转义/标签 */
function richTrimRuns(runs) {
  const out = [];
  runs.forEach(function (r) { out.push(Object.assign({}, r, { t: String(r.t == null ? "" : r.t) })); });
  while (out.length && !out[0].t.replace(/^[ \t\r\n]+/, "")) out.shift();
  if (out.length) out[0].t = out[0].t.replace(/^[ \t\r\n]+/, "");
  while (out.length && !out[out.length - 1].t.replace(/[ \t\r\n]+$/, "")) out.pop();
  if (out.length) out[out.length - 1].t = out[out.length - 1].t.replace(/[ \t\r\n]+$/, "");
  return out;
}
/* 编辑框 DOM -> 规范化富文本标记串（与 cell 内保存格式一致） */
function richFromDom(root, trim) {
  const runs = richDomRuns(root);
  return richRunsToMarkup(trim ? richTrimRuns(runs) : runs);
}

/* 导出/界面显示用的文字形态：标签带 #，其它原样 */
function richDisplayText(r) {
  return r.tag ? "#" + r.t + "#" : r.t;
}
function richFont(r, px, baseBold) {
  const weight = r.b || baseBold ? "700" : "400";
  let size = r.fs ? r.fs : px;
  if (r.sub || r.sup) size = Math.max(9, Math.round(size * 0.7));
  const family = r.code || r.kbd ? 'Consolas, "Courier New", monospace' : (r.math ? 'Cambria Math, "Times New Roman", serif' : RICH_FONT);
  return (r.i || r.math ? "italic " : "") + weight + " " + Math.round(size) + "px " + family;
}
/* 导出用：把富文本按样式切成 run 并折行；每行是 [{t,b,i,u,s,m,c,bg,...}]。
   maxLines 传 0 表示不限行数（长卡片按内容撑高导出，不再截断）。 */
function richWrap(ctx, s, maxWidth, maxLines, px, baseBold) {
  const lines = [[]];
  richSplitLines(richParse(s)).forEach(function (lineRuns, li) {
    if (li > 0) lines.push([]);
    lineRuns.forEach(function (r) {
      const dt = richDisplayText(r);
      /* 保留 tag 等样式字段供绘制用；_disp 标记 t 里已经是含 # 的显示文本 */
      const base = Object.assign({}, r, { t: "", _disp: true });
      ctx.font = richFont(r, px, baseBold);
      const segs = Array.from(dt);
      let buf = "", bufW = 0;
      segs.forEach(function (ch) {
        const cw = ctx.measureText(ch).width;
        if (buf && bufW + cw > maxWidth) {
          lines[lines.length - 1].push(Object.assign({}, base, { t: buf }));
          lines.push([]);
          buf = ch; bufW = cw;
        } else {
          buf += ch; bufW += cw;
        }
      });
      if (buf) lines[lines.length - 1].push(Object.assign({}, base, { t: buf }));
    });
  });
  if (maxLines && lines.length > maxLines) {
    const keep = lines.slice(0, maxLines);
    const last = keep[keep.length - 1];
    if (last.length) {
      let seg = last[last.length - 1];
      ctx.font = richFont(seg, px, baseBold);
      const chars = Array.from(seg.t);
      while (chars.length && ctx.measureText(chars.join("") + "…").width > maxWidth) chars.pop();
      seg.t = chars.join("") + "…";
      last[last.length - 1] = seg;
    }
    keep.length = maxLines;
    return keep;
  }
  return lines;
}
/* 一行里可能有自定义字号（比正文大/小）的 run：行高取该行最高的 run，避免大字叠到下一行 */
function richRunPx(r, px) {
  let size = r.fs ? r.fs : px;
  if (r.sub || r.sup) size = Math.max(9, Math.round(size * 0.7));
  return Math.max(9, Math.round(size));
}
function richLineHeight(line, lineH, px) {
  let h = lineH;
  (line || []).forEach(function (r) {
    if (!r || !r.fs) return;
    const need = Math.round(richRunPx(r, px) * 1.45);
    if (need > h) h = need;
  });
  return h;
}
function richLinesHeight(lines, lineH, px) {
  let total = 0;
  (lines || []).forEach(function (line) { total += richLineHeight(line, lineH, px); });
  return total;
}
/* 逐段绘制：每段自己的字体/颜色，高亮底色、下划线、删除线单独画 */
function richDrawLines(ctx, lines, x, y, lineH, px, ink, baseBold) {
  ctx.textBaseline = "top";
  let ly = y;
  lines.forEach(function (line) {
    let cx = x;
    line.forEach(function (r) {
      const col = richCanvasColor(r.c, r.tag ? "#d23b2e" : (r.href ? "#1f6fb5" : ink));
      const txt = r._disp ? r.t : (r.tag ? "#" + r.t + "#" : r.t);
      ctx.font = richFont(r, px, baseBold);
      const w = ctx.measureText(txt).width;
      /* 上下标基线偏移；行内代码/键盘/高亮画浅底 */
      const dy = r.sub ? Math.round(px * 0.32) : (r.sup ? -Math.round(px * 0.28) : 0);
      if (r.m || r.bg || r.code || r.kbd) {
        ctx.fillStyle = r.bg ? richCanvasBg(r.bg, r.code || r.kbd ? "#f2f3f5" : "#fff59d")
          : (r.code || r.kbd ? "#f2f3f5" : "#fff59d");
        ctx.fillRect(cx, ly + Math.round(px * 0.1) + dy, w, Math.round(px * 1.15));
      }
      ctx.fillStyle = col;
      ctx.fillText(txt, cx, ly + dy);
      if (r.u || r.s || r.href) {
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(1, Math.round(px / 18));
        ctx.beginPath();
        if (r.href && !r.u && !r.s) {
          ctx.moveTo(cx, ly + Math.round(px * 1.02) + dy);
          ctx.lineTo(cx + w, ly + Math.round(px * 1.02) + dy);
        } else {
          if (r.u) {
            ctx.moveTo(cx, ly + Math.round(px * 1.12) + dy);
            ctx.lineTo(cx + w, ly + Math.round(px * 1.12) + dy);
          }
          if (r.s) {
            ctx.moveTo(cx, ly + Math.round(px * 0.62) + dy);
            ctx.lineTo(cx + w, ly + Math.round(px * 0.62) + dy);
          }
        }
        ctx.stroke();
      }
      cx += w;
    });
    ly += richLineHeight(line, lineH, px);
  });
}

/* 解析旧版单段落卡片：第一行是 **标题**（或 <strong>），<br> 之后是正文 */
function parseCardBlock(text) {
  let s = String(text || "").replace(/\{:[^}]*\}\s*$/, "").trim();
  s = s.replace(/<br\s*\/?>/gi, "\n");
  const cut = s.indexOf("\n");
  let head = cut >= 0 ? s.slice(0, cut) : s;
  let body = cut >= 0 ? s.slice(cut + 1) : "";
  head = plainText(head).replace(/<strong>/gi, "").replace(/<\/strong>/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  body = plainText(body);
  return { title: head, content: body, color: "" };
}

function cellsEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    const x = a[i] || {}, y = b[i] || {};
    if (String(x.title || "") !== String(y.title || "")) return false;
    if (String(x.content || "") !== String(y.content || "")) return false;
  }
  return true;
}

function emptyCells() {
  const cells = [];
  for (let i = 0; i < 9; i++) cells.push({ title: "", content: "", color: "" });
  return cells;
}

/* 思源 kramdown 可能把加粗输出成 <strong>…</strong>，也可能保留 **…**；统一成 ** 形式便于比较 */
function strongToMd(s) {
  return String(s == null ? "" : s).replace(/<strong>([\s\S]*?)<\/strong>/gi, "**$1**");
}

/* 标题始终保持加粗（历史约定：卡片标题是粗体）；其它样式（颜色/下划线等）一并保留 */
function ensureBold(s) {
  const runs = richParse(s);
  if (!runs.length) return "";
  runs.forEach(function (r) { r.b = true; });
  return richToMarkupRuns(runs);
}
/* 把 runs 直接序列化成规范化标记串（richNormalize 的内部实现复用） */
function richToMarkupRuns(runs) {
  return richRunsToMarkup(runs);
}

/* 卡片容器内第 1 段 = 标题：保留富文本标记（加粗/颜色/下划线等），规范化成统一写法 */
function cleanTitleText(s) {
  let t = strongToMd(String(s == null ? "" : s).trim());
  return ensureBold(t).trim();
}

/* 卡片容器内其余段落 = 正文；保留富文本标记，多段之间用换行连接 */
function cleanBodyText(s) {
  return richNormalize(strongToMd(String(s == null ? "" : s))).trim();
}

function cellFromParas(paras) {
  if (!paras.length) return { title: "", content: "", color: "" };
  const title = cleanTitleText(paras[0].text);
  const parts = [];
  for (let i = 1; i < paras.length; i++) parts.push(cleanBodyText(paras[i].text));
  let content = parts.join("\n");
  content = content.replace(/^\n+|\n+$/g, "");
  return { title: title, content: content, color: "" };
}

/* 比较用的规范化：保留颜色/下划线等富文本样式（样式变化也要同步），
   但忽略标题的结构性加粗（所有标题都加粗，旧数据属性里存的是不带 ** 的纯文本，
   不能因为解析出的标题多了 ** 就误判成"用户改过"）。 */
function normTitle(s) {
  const runs = richParse(String(s == null ? "" : s));
  runs.forEach(function (r) { r.b = false; });
  return richToMarkupRuns(runs).replace(/\s+/g, " ").trim();
}

function normContent(s) {
  return richNormalize(String(s == null ? "" : s))
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/^\n+|\n+$/g, "")
    .trim();
}

function cellTextEqual(a, b) {
  const x = a || {}, y = b || {};
  return normTitle(x.title) === normTitle(y.title) && normContent(x.content) === normContent(y.content);
}

function cellsEqualNorm(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (!cellTextEqual(a[i], b[i])) return false;
  }
  return true;
}

function countNonEmptyCells(cells) {
  let n = 0;
  for (let i = 0; i < 9; i++) {
    const c = (Array.isArray(cells) && cells[i]) || {};
    if (String(c.title || "").trim() || String(c.content || "").trim()) n++;
  }
  return n;
}

/* 把 kramdown 解析为块树：超级块（{{{row / {{{col ... }}}）可嵌套；IAL（{: ...}）
   挂到它紧跟在的段落，或刚闭合的超级块上（闭合行之后的 IAL 属于该超级块）。 */
function parseKramdownTree(kramdown) {
  const lines = String(kramdown || "").split(/\r?\n/);
  const root = { type: "root", children: [], ial: "", text: "" };
  const stack = [root];
  const notes = [];
  let imageLine = "";
  let lastBlock = null;
  /* 上一行是不是紧挨着的正文行（中间没有空行/属性行/块标记）：
     思源把没有空行分隔的连续多行放进同一个段落（软换行），这里记下来，
     用来识别旧版写回把标题和每行正文并成一个段落的情况，之后重建为独立段落。 */
  let prevWasText = false;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) {
      /* 思源里一个空段落导出 kramdown 是一行空白（" " / &nbsp;）紧接它自己的 IAL；
         普通分隔空行后面跟的是下一块 / {{{ / }}} / 结尾，不会紧跟 {:。
         把这种空段落保留下来，卡片正文里的空行回读才不会少一行。 */
      const nextT = i + 1 < lines.length ? lines[i + 1].trim() : "";
      if (nextT && /^\{:/.test(nextT)) {
        const p = { type: "p", text: "", ial: "", children: [], soft: prevWasText };
        stack[stack.length - 1].children.push(p);
        lastBlock = p;
        prevWasText = true;
      } else {
        lastBlock = null;
        prevWasText = false;
      }
      continue;
    }
    if (/^\s*!\[[^\]]*\]\(assets\//.test(t)) { if (!imageLine) imageLine = t; lastBlock = null; prevWasText = false; continue; }
    if (/^>/.test(t)) { notes.push(t); lastBlock = null; prevWasText = false; continue; }
    if (/^\{\{\{/.test(t)) {
      const lm = /^\{\{\{\s*(row|col)/.exec(t);
      const node = { type: "sb", children: [], ial: "", text: "", layout: lm ? lm[1] : "" };
      stack[stack.length - 1].children.push(node);
      stack.push(node);
      lastBlock = null;
      prevWasText = false;
      continue;
    }
    if (/^\}\}\}/.test(t)) {
      lastBlock = stack.length > 1 ? stack.pop() : null;
      prevWasText = false;
      continue;
    }
    if (/^\{:/.test(t)) {
      if (lastBlock) lastBlock.ial += " " + t;
      prevWasText = false;
      continue;
    }
    const p = { type: "p", text: t, ial: "", children: [], soft: prevWasText };
    stack[stack.length - 1].children.push(p);
    lastBlock = p;
    prevWasText = true;
  }
  return { root: root, notes: notes, imageLine: imageLine };
}

/* 解析整篇文档正文（kramdown）：
   - v4（当前版本）：每格是一个带 custom-ng-i="N" 的超级块容器，容器内第 1 段是标题、其余段是正文；
   - v3（0.2.5 测试版）：每格一个带 custom-ng-i="N" 的段落（**标题**<br>正文）；
   - v2 及更早：每格一个无编号段落，按出现顺序对应；散落段落并回上一格正文；
   - 更早：3×3 表格。
   返回的 format / trusted 用来限定"只有可信的新格式正文才允许回写属性"。 */
function parseDocKramdown(kramdown) {
  const tree = parseKramdownTree(kramdown);
  const notes = tree.notes;
  const imageLine = tree.imageLine;

  /* 1) v4：带编号的卡片超级块容器 */
  const cardNodes = [];
  (function walk(node) {
    const ch = node.children || [];
    for (let i = 0; i < ch.length; i++) {
      if (ch[i].type === "sb" && /custom-ng-i="(\d)"/.test(ch[i].ial)) cardNodes.push(ch[i]);
      if (ch[i].type === "sb") walk(ch[i]);
    }
  })(tree.root);

  if (cardNodes.length) {
    const cells = emptyCells();
    const titlesBold = [];
    let cardCount = 0;
    let softMerged = false;
    /* 旧布局：卡片容器写成 {{{col}}}（思源 3.9 里 col 是左右并排），多段正文会横排成一行；
       识别出来后按 row（纵向堆叠）重建一次。
       旧内联 flex 样式（0.2.7 已发版）：手机端 col 变纵向堆叠时 flex: 1 1 0 会把卡片高度压成
       min-height，文字溢出重叠；识别出来后按属性重建一次，去掉内联 flex。 */
    let legacyColCards = false;
    let legacyFlexCards = false;
    for (let i = 0; i < cardNodes.length; i++) {
      const m = /custom-ng-i="(\d)"/.exec(cardNodes[i].ial);
      const idx = Number(m[1]);
      if (idx < 0 || idx > 8) continue;
      if (cardNodes[i].layout === "col") legacyColCards = true;
      if (/(?:^|[\s"'])flex\s*:/.test(cardNodes[i].ial)) legacyFlexCards = true;
      /* 用户在思源里直接编辑标题时，思源有时会把标题段落包进一层嵌套的
         {{{row}}}/{{{col}}} 超级块里；只取直接子段落会漏掉文字，造成"属性有字、
         正文解析为空"的假象，进而触发数据保护把整次同步拦下（表现为只同步一部分）。
         这里递归收集卡片容器里的所有段落（遇到别的卡片容器则不深入），保持文档顺序。 */
      const paras = [];
      let cardSoft = false;
      (function collect(node) {
        const ch = node.children || [];
        for (let j = 0; j < ch.length; j++) {
          const c = ch[j];
          if (c.type === "p") { paras.push(c); if (c.soft) cardSoft = true; }
          else if (c.type === "sb" && !/custom-ng-i="\d"/.test(c.ial)) collect(c);
        }
      })(cardNodes[i]);
      if (cardSoft) softMerged = true;
      cells[idx] = cellFromParas(paras);
      /* 标题段落是否带加粗标记（**…** 或 <strong>…</strong>）：
         用户直接在文档里输入的纯文本标题没有加粗，供同步后决定要不要重建正文补上。 */
      const firstText = paras.length ? String(paras[0].text || "").trim() : "";
      titlesBold[idx] = /^\*\*[\s\S]*\*\*$|^<strong>[\s\S]*<\/strong>$/i.test(firstText);
      cardCount++;
    }
    return { cells: cells, note: notes[0] || "", imageLine: imageLine, cardCount: cardCount, format: "v4", trusted: true, titlesBold: titlesBold, softMerged: softMerged, legacyColCards: legacyColCards, legacyFlexCards: legacyFlexCards };
  }

  /* 2) v3：带编号的段落 */
  const paras = [];
  (function walk(node) {
    const ch = node.children || [];
    for (let i = 0; i < ch.length; i++) {
      if (ch[i].type === "p") paras.push(ch[i]);
      if (ch[i].type === "sb") walk(ch[i]);
    }
  })(tree.root);

  const marked = paras.filter(function (p) { return /custom-ng-i="(\d)"/.test(p.ial); });
  if (marked.length) {
    const cells = emptyCells();
    let cardCount = 0;
    for (let i = 0; i < marked.length; i++) {
      const m = /custom-ng-i="(\d)"/.exec(marked[i].ial);
      const idx = Number(m[1]);
      if (idx < 0 || idx > 8) continue;
      cells[idx] = parseCardBlock(marked[i].text);
      cardCount++;
    }
    return { cells: cells, note: notes[0] || "", imageLine: imageLine, cardCount: cardCount, format: "v3", trusted: true };
  }

  /* 3) v2 及更早：无编号段落，按出现顺序对应第 1~9 格；回车散段落并回上一格正文 */
  const legacyHead = function (s) {
    return /^\s*\*\*(?:[^*]|\*(?!\*))*\*\*\s*<br\s*\/?>/i.test(s) ||
      /^\s*<strong>[\s\S]*?<\/strong>\s*<br\s*\/?>/i.test(s);
  };
  const cells = emptyCells();
  let legacyNext = 0, lastCell = -1;
  for (let i = 0; i < paras.length; i++) {
    const b = paras[i];
    if (legacyHead(b.text) && legacyNext < 9) {
      cells[legacyNext] = parseCardBlock(b.text);
      lastCell = legacyNext;
      legacyNext++;
    } else if (legacyNext > 0) {
      const extra = plainText(b.text);
      if (extra && lastCell >= 0) {
        const cur = cells[lastCell].content;
        cells[lastCell].content = cur ? (cur + "\n" + extra) : extra;
      }
    }
  }
  if (legacyNext > 0) {
    return { cells: cells, note: notes[0] || "", imageLine: imageLine, cardCount: legacyNext, format: "legacy", trusted: false };
  }

  /* 4) 旧版 3×3 表格兜底 */
  const legacy = parseMarkdown(kramdown);
  return { cells: legacy.cells, note: legacy.note, imageLine: legacy.imageLine, cardCount: 0, format: "table", trusted: false };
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

    /* 思源文档里直接改字后，插件页签并不会重新渲染，光靠"打开/切换"拿不到新内容。
       这里加一层轻量同步：插件界面可见时每 2 秒检查一次，窗口获得焦点 / 页面恢复可见时立即检查；
       只有正文被改写（与属性不一致）才采纳并刷新卡片，平时只是两次只读请求。 */
    this._syncingBoard = false;
    this._lastSyncAt = {};
    this._onSyncFocus = function () {
      try { if (plugin.isGridVisible()) plugin.syncCurrentBoardFromDoc(true); } catch (e) {}
    };
    this._onSyncVisible = function () {
      try { if (typeof document === "undefined" || !document.hidden) {
        if (plugin.isGridVisible()) plugin.syncCurrentBoardFromDoc(true);
      } } catch (e) {}
    };
    try {
      this._syncTimer = setInterval(function () {
        try { if (plugin.isGridVisible()) plugin.syncCurrentBoardFromDoc(); } catch (e) {}
      }, 2000);
      if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("focus", this._onSyncFocus);
      if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("visibilitychange", this._onSyncVisible);
    } catch (e) { console.warn("[nine-grid] sync hooks failed", e); }
  }

  /* 是否存在九宫格界面（桌面页签或手机面板）。
     注意：这里不能再按 getBoundingClientRect 判断"页签是否在屏幕上可见"。
     思源自定义页签切到后台时根节点尺寸为 0，若据此跳过轮询，就会出现：
     用户在文档页签里直接改卡片文字 → 插件页签在后台 → 轮询被跳过 →
     切回插件页签又未必重新 render → 永远看不到改动（属性其实已被采纳更新）。
     轮询本身只是两次只读请求 + 采纳后重绘，不会打断思源文档编辑；只有真正在
     插件卡片里编辑（见 syncCurrentBoardFromDoc 的焦点判断）才需要跳过。 */
  isGridVisible() {
    try {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return false;
      const roots = [];
      if (this.views && this.views.forEach) this.views.forEach(function (r) { roots.push(r); });
      if (this._panelOpen && this._panelRoot) roots.push(this._panelRoot);
      for (let i = 0; i < roots.length; i++) {
        const r = roots[i];
        if (!r || !r.isConnected || !r.querySelector || !r.querySelector(".ng-grid")) continue;
        const panel = r.closest ? r.closest(".ng-panel") : null;
        if (panel && !panel.classList.contains("is-open")) continue;
        return true;
      }
    } catch (e) {}
    return false;
  }

  /* 是否真的在某个卡片输入框里编辑：只有输入框持有焦点才算。
     只看 .is-editing 类名会被"残留编辑态"误判（例如切到文档页签时 focusout
     没跑完），导致后台同步被永久挡住。 */
  isCardEditing() {
    try {
      const ae = (typeof document !== "undefined") ? document.activeElement : null;
      const roots = [];
      if (this.views && this.views.forEach) this.views.forEach(function (r) { roots.push(r); });
      if (this._panelRoot) roots.push(this._panelRoot);
      for (let i = 0; i < roots.length; i++) {
        const r = roots[i];
        if (!r || !r.querySelector) continue;
        const card = r.querySelector(".ng-card.is-editing");
        if (card && ae && card.contains && card.contains(ae)) return true;
      }
    } catch (e) {}
    return false;
  }

  cellsKey(cells) {
    return JSON.stringify((Array.isArray(cells) ? cells : []).map(function (c) {
      return [String(c && c.title || ""), String(c && c.content || "")];
    }));
  }

  /* 卡片区重绘（同步到文档里的直接修改后调用）：只重画卡片，不重建工具栏/左栏 */
  repaintBoards() {
    const plugin = this;
    const cur = this.currentBoard();
    if (!cur) return;
    const board = this._boardCache && this._boardCache[cur.id];
    if (!board) return;
    const paint = function (root) {
      try {
        if (!root || !root.isConnected || !root.querySelector) return;
        if (!root.querySelector(".ng-grid")) return;
        /* 只在真正编辑这张卡片的输入框时才跳过重绘，避免残留 is-editing 让整块界面不再更新 */
        const ae = (typeof document !== "undefined") ? document.activeElement : null;
        const editingCard = root.querySelector(".ng-card.is-editing");
        if (editingCard && ae && editingCard.contains && editingCard.contains(ae)) return;
        plugin.paintCards(root, board);
      } catch (e) {}
    };
    if (this.views && this.views.forEach) this.views.forEach(paint);
    if (this._panelRoot) paint(this._panelRoot);
  }

  /* 检查当前九宫格的正文是否被人在思源文档里直接改过；有变化就采纳并重画卡片。
     force=true 用于用户刚回到插件/切换回来时，绕过 1 秒节流。 */
  syncCurrentBoardFromDoc(force) {
    const plugin = this;
    if (this._syncingBoard) return Promise.resolve(false);
    const cur = this.currentBoard();
    if (!cur) return Promise.resolve(false);
    const now = Date.now();
    if (!this._lastSyncAt) this._lastSyncAt = {};
    if (!force && now - (this._lastSyncAt[cur.id] || 0) < 1000) return Promise.resolve(false);
    if (this.isCardEditing()) return Promise.resolve(false);
    this._syncingBoard = true;
    this._lastSyncAt[cur.id] = now;
    const prev = this._boardCache && this._boardCache[cur.id];
    const prevKey = prev ? this.cellsKey(prev.cells) : "";
    return this.readBoard(cur).then(function (board) {
      const changed = plugin.cellsKey(board.cells) !== prevKey;
      if (changed) plugin.repaintBoards();
      return changed;
    }).catch(function (e) {
      console.warn("[nine-grid] sync board failed", e);
      return false;
    }).then(function (r) {
      plugin._syncingBoard = false;
      return r;
    }, function () {
      plugin._syncingBoard = false;
      return false;
    });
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

  /* 思源 3.9：插件私有存储（petal 目录下的 settings.json / meta.json / 备份 /
     属性备份）一有改动就会通知插件。没有覆盖 onDataChanged 时，思源会**重载整个插件实例**；
     可本插件每次保存设置或切九宫格都会写这些文件，于是自己一保存就把实例换成新的，
     之前打开的对话框还挂在被销毁的旧实例上——点确认时保存调用直接失败、窗口也关不掉。
     覆盖它：只静默同步别处写来的设置，不重载实例、不打断正在编辑的内容。 */
  async onDataChanged(reason) {
    if (this._onDataBusy) return;
    this._onDataBusy = true;
    try {
      if (!this._dataReady || !this.settings) return;
      const fresh = await this.loadSettings();
      const cur = this.settings;
      const freshIds = Array.isArray(fresh.boardIds) ? fresh.boardIds : [];
      const curIds = Array.isArray(cur.boardIds) ? cur.boardIds : [];
      const listChanged = freshIds.join(",") !== curIds.join(",");
      Object.keys(fresh).forEach(function (k) {
        /* 当前窗口正在看哪篇九宫格是各窗口自己的状态，不跟着别的窗口跳 */
        if (k === "currentId") return;
        cur[k] = fresh[k];
      });
      this._savedCache = this._savedCache || {};
      this._savedCache[SETTINGS_FILE] = JSON.stringify(cur);
      /* 别的窗口新建/删了九宫格才刷新列表；正在编辑卡片或有弹窗时不打扰 */
      if (listChanged) {
        const editing = document.querySelector(".ng-card.is-editing");
        if (!editing && !(this._dialogs && this._dialogs.length)) {
          this.reloadBoards().catch(function (e) { console.warn("[nine-grid] onDataChanged reload failed", e); });
        }
      }
    } catch (e) {
      console.warn("[nine-grid] onDataChanged failed", e);
    } finally {
      this._onDataBusy = false;
    }
  }

  onunload() {
    try {
      if (this._syncTimer) { clearInterval(this._syncTimer); this._syncTimer = 0; }
      if (typeof window !== "undefined" && window.removeEventListener && this._onSyncFocus) {
        window.removeEventListener("focus", this._onSyncFocus);
      }
      if (typeof document !== "undefined" && document.removeEventListener && this._onSyncVisible) {
        document.removeEventListener("visibilitychange", this._onSyncVisible);
      }
    } catch (e) {}
    /* 插件被停用/真正重载时，把本插件还开着的对话框一起收掉，别留下点不动的僵尸窗口 */
    try {
      (this._dialogs || []).slice().forEach(function (d) { try { d.destroy(); } catch (e) {} });
      this._dialogs = [];
    } catch (e) {}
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
    try { raw = await withTimeout(this.loadData(SETTINGS_FILE), 8000, "load settings"); } catch (e) { raw = null; }
    const out = Object.assign({}, DEFAULT_SETTINGS, raw && typeof raw === "object" ? raw : {});
    out.parentPath = normalizePath(out.parentPath || DEFAULT_SETTINGS.parentPath);
    /* 记下磁盘上的这份：没改动就再点确认时不重复写文件（每次写 petal 都会触发思源广播变更） */
    this._savedCache = this._savedCache || {};
    this._savedCache[SETTINGS_FILE] = JSON.stringify(out);
    return out;
  }

  async safeSave(fileName, payload) {
    const current = JSON.stringify(payload);
    if (current === this._savedCache[fileName]) return false;
    try {
      const old = await withTimeout(this.loadData(fileName), 8000, "load old data");
      if (old && typeof old === "object" && Object.keys(old).length) {
        let meta = await withTimeout(this.loadData(META_FILE), 8000, "load meta");
        if (!meta || typeof meta !== "object") meta = { slot: 0 };
        const slot = (meta.slot || 0) % 5;
        await withTimeout(this.saveData(fileName + ".bak." + slot + ".json", old), 8000, "save backup");
        meta.slot = slot + 1;
        await withTimeout(this.saveData(META_FILE, meta), 8000, "save meta");
      }
    } catch (e) {
      console.warn("[nine-grid] backup failed", e);
    }
    await withTimeout(this.saveData(fileName, payload), 8000, "save data");
    this._savedCache[fileName] = current;
    return true;
  }

  /* 创建并记下插件打开的对话框。插件真正被重载/停用时，旧实例上的弹窗如果
     还留在页面上就成了点不动的僵尸，这里由 onunload 统一关掉。 */
  newDialog(opts) {
    const dialog = new Dialog(opts);
    const self = this;
    this._dialogs = this._dialogs || [];
    this._dialogs.push(dialog);
    const raw = dialog.destroy;
    if (typeof raw === "function") {
      dialog.destroy = function (o) {
        const i = self._dialogs.indexOf(dialog);
        if (i >= 0) self._dialogs.splice(i, 1);
        return raw.call(dialog, o);
      };
    }
    return dialog;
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

  /* 文档属性里读九宫格数据（权威存档）。返回 null 表示该文档还没写过属性。 */
  async readBoardAttrs(docId) {
    try {
      const attr = await this.api("/api/attr/getBlockAttrs", { id: docId });
      if (attr && attr.code === 0 && attr.data && attr.data["custom-ng-data"]) {
        const raw = String(attr.data["custom-ng-data"]);
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.cells) && parsed.cells.length === 9) {
          return {
            cells: parsed.cells.map(function (c) {
              return { title: String(c && c.title || ""), content: String(c && c.content || ""), color: "" };
            }),
            note: parsed.note || "",
            imageLine: parsed.imageLine || "",
            bodyVer: String(attr.data["custom-ng-body-ver"] || ""),
            bodyFor: String(attr.data["custom-ng-body-for"] || ""),
            raw: raw
          };
        }
      }
    } catch (e) { console.warn("[nine-grid] read attrs failed", e); }
    return null;
  }

  /* 读文档正文并解析为九宫格；接口异常/无正文返回 null（绝不用它去覆盖属性） */
  async readDocBoardText(docId) {
    try {
      const kr = await this.api("/api/block/getBlockKramdown", { id: docId });
      if (kr && kr.code === 0 && kr.data && typeof kr.data.kramdown === "string") {
        return parseDocKramdown(kr.data.kramdown);
      }
    } catch (e) { console.warn("[nine-grid] read body failed", e); }
    return null;
  }

  /* 数据模型：
     - 文档根块属性 custom-ng-data（JSON）是唯一权威存档；
     - 文档正文是由属性生成的视图（v4：每格一个卡片超级块容器，卡片内可直接改字、回车换行）；
     - custom-ng-body-for 记录"最近一次成功按哪份属性生成正文"（属性数据哈希）。
     同步规则（血泪教训，务必保持）：
     - 只有能证明"正文是照这份属性生成之后，又被人直接改过"时，才采纳正文文字：
       body-ver === "4" 且 body-for === hash(属性) 且正文是可信 v4 结构、且解析结果与属性不同。
     - 其它所有情况（旧版升级、保存中断、解析异常、思源自身规范化）：一律以属性为准，
       必要时后台按属性重建正文。绝不用不确定的正文解析结果覆盖属性
       （0.2.5 测试版升级时曾用旧正文覆盖属性，导致已有九宫格数据被清空——不再重演）。 */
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

    const attrState = await this.readBoardAttrs(meta.id);
    const parsed = await this.readDocBoardText(meta.id);

    let cells = null, note = "", imageLine = "";
    let needBodyRepair = false;
    let needAdopt = false;
    let expectRaw = "";

    if (attrState) {
      cells = attrState.cells;
      note = attrState.note;
      imageLine = attrState.imageLine;
      const attrEmpty = countNonEmptyCells(cells) === 0;
      const genHash = boardDataHash(cells, note, imageLine);
      const bodyFromThisAttr = attrState.bodyVer === "4" && attrState.bodyFor === genHash;
      const parsedV4 = !!(parsed && parsed.format === "v4" && parsed.trusted && parsed.cardCount > 0);
      /* 事故恢复（回滚到"属性已被清空、正文还没被重建"的历史快照时就是这种状态）：
         属性 9 格文字全空、但正文还能解析出非空的卡片文字 → 用正文把文字救回属性并重建；
         绝不能拿空属性把刚回滚好的正文再清一遍。只认可信结构，且只在属性全空时启用。 */
      const parsedHasText = !!(parsed && countNonEmptyCells(parsed.cells) > 0 &&
        ((parsed.trusted && parsed.cardCount > 0) || parsed.format === "legacy" || parsed.format === "table"));
      if (attrEmpty && parsedHasText) {
        cells = parsed.cells.map(function (c) {
          return { title: String(c && c.title || ""), content: String(c && c.content || ""), color: "" };
        });
        if (!note && parsed.note) note = parsed.note;
        if (!imageLine && parsed.imageLine) imageLine = parsed.imageLine;
        needBodyRepair = true;
        expectRaw = attrState.raw;
      } else if (bodyFromThisAttr && parsedV4 && !cellsEqualNorm(parsed.cells, cells)) {
        /* 正文确实是照这份属性生成之后被人直接改过。但只采纳"安全"的改动：
           属性里非空的格，正文里却变空 —— 几乎都是用户在思源里编辑到一半
           （先清空再重打）被轮询/刷新读到，或解析异常。此时若采纳就会把这格
           连同权威属性一起清空（曾把只有中心格内容的九宫格刷成空白）。
           遇到这种情况一律不采纳，按属性重建正文，把文字恢复回来。 */
        const adoptCells = parsed.cells.map(function (c) {
          return { title: String(c && c.title || ""), content: String(c && c.content || ""), color: "" };
        });
        let lostCell = false;
        for (let k = 0; k < 9; k++) {
          const a = cells[k] || {}, b = adoptCells[k] || {};
          const aHas = !!(String(a.title || "").trim() || String(a.content || "").trim());
          const bHas = !!(String(b.title || "").trim() || String(b.content || "").trim());
          if (aHas && !bHas) { lostCell = true; break; }
        }
        if (!lostCell && countNonEmptyCells(adoptCells) >= countNonEmptyCells(cells)) {
          /* 正文里出现了新的/改动过的文字，且没有任何格子被清空：安全采纳。
             只把文字写回属性、不重建正文——正文此刻就是用户想要的样子。
             绝不在这里重建正文：轮询会在用户编辑文档时触发，整篇替换会删掉
             思源刚创建的块，前端树缓存仍引用它，导致"状态异常 / block not found"。
             标题是否加粗交给用户自己在思源里设置，插件不强行改写正文。 */
          cells = adoptCells;
          needAdopt = true;
          expectRaw = attrState.raw;
        }
        /* 否则（有格子被清空 / 内容变少）：判定为正在编辑的中间态或解析异常，
           什么都不做——不采纳（保护属性），也不重建（不打断用户编辑）。 */
      } else if (!(bodyFromThisAttr && parsedV4 && cellsEqualNorm(parsed.cells, cells)) ||
                 (parsedV4 && (parsed.softMerged || parsed.legacyColCards || parsed.legacyFlexCards))) {
        /* 正文不是最新 v4 视图（旧版结构 / 升级 / 保存中断 / 被改坏），
           或者旧写回布局不对：标题和正文并成一个段落（softMerged，没法回车分段），
           或卡片容器是 col（思源 3.9 里 col 左右并排，多段正文横排成一行），
           或卡片带旧内联 flex（手机端高度塌缩、文字重叠）：
           按属性重建为「row 卡片容器 + 标题段 + 每行正文独立成段」；
           属性本身全空、正文也没可救的文字时什么都不写，避免无意义的覆盖与历史噪声。 */
        needBodyRepair = !attrEmpty;
        expectRaw = attrState.raw;
      }
    } else if (parsed && parsed.cardCount > 0) {
      /* 没有任何属性存档（早期文档 / 手工建文档）：只能以正文为准，并补写属性 */
      cells = parsed.cells;
      note = parsed.note || "";
      imageLine = parsed.imageLine || "";
      needBodyRepair = true;
    } else if (parsed && parsed.format === "table") {
      cells = parsed.cells;
      note = parsed.note || "";
      imageLine = parsed.imageLine || "";
      needBodyRepair = true;
    } else {
      throw new Error(this.t("loadFail"));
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
    if (needAdopt) {
      /* 采纳正文里的直接修改：只写属性、不重建正文（避免打断编辑、保留富文本）。 */
      this.writeBoardData(board, { auto: true, expectAttrData: expectRaw, adoptOnly: true }).catch(function (e) {
        console.warn("[nine-grid] adopt body text failed", e);
      });
    } else if (needBodyRepair) {
      /* 自动修复必须带上读取时的属性原文：若期间属性已被更新（比如用户在插件里刚保存），
         后台放弃本次修复，绝不拿旧快照覆盖新数据。rebuild 表示正文已确认不同步，必须重建。 */
      this.writeBoardData(board, { auto: true, expectAttrData: expectRaw, rebuild: true }).catch(function (e) {
        console.warn("[nine-grid] body repair failed", e);
      });
    }
    return board;
  }

  /* 覆盖文档属性里的九宫格数据前，先把旧数据存一份到插件备份（按文档保留最近 5 份，轮转）。
     即便发生任何意外覆盖，也能从插件 storage 里找回上一版数据。 */
  async backupBoardData(docId, raw) {
    const KEY = "attr-backups.json";
    try {
      let store = null;
      try { store = await this.loadData(KEY); } catch (e) { store = null; }
      if (!store || typeof store !== "object") store = {};
      let list = Array.isArray(store[docId]) ? store[docId] : [];
      if (list.length && list[list.length - 1] && list[list.length - 1].data === raw) return;
      list.push({ t: Date.now(), data: raw });
      if (list.length > 5) list = list.slice(list.length - 5);
      store[docId] = list;
      await this.saveData(KEY, store);
    } catch (e) { console.warn("[nine-grid] backup board data failed", e); }
  }

  /* 把一份九宫格数据可靠落盘：
     0) 读旧属性 → 并发校验 / 空数据保护闸门 → 备份旧数据；
     1) 写权威属性（body-for 先置空表示正文待重建）；
     2) 重建文档正文（v4 卡片容器结构）；
     3) 成功后再写 body-for 标记。
     正文重建失败不影响已写入的属性；下次读取会检测到 body-for 不匹配并按属性补建。 */
  async writeBoardData(board, opts) {
    opts = opts || {};
    const docId = board.id;
    /* 复制一份快照：重建期间用户继续编辑卡片也不会让属性和正文写的不是同一版 */
    const snap = {
      id: docId,
      cells: board.cells.map(function (c) { return { title: String(c && c.title || ""), content: String(c && c.content || ""), color: "" }; }),
      note: board.note || "",
      imageLine: board.imageLine || ""
    };
    const data = JSON.stringify({ cells: snap.cells, note: snap.note, imageLine: snap.imageLine });

    /* 0) 写前读旧属性（用于并发校验、备份、空数据闸门） */
    let oldAttr = null;
    try {
      const r = await this.api("/api/attr/getBlockAttrs", { id: docId });
      if (r && r.code === 0 && r.data) oldAttr = r.data;
    } catch (e) { console.warn("[nine-grid] pre-write attrs read failed", e); }
    const oldRaw = oldAttr && oldAttr["custom-ng-data"] ? String(oldAttr["custom-ng-data"]) : "";

    if (opts.auto) {
      /* 自动修复（读取/回读触发）：属性若在本次读取之后已被改变，放弃本次修复 */
      if (String(opts.expectAttrData || "") !== oldRaw) {
        console.warn("[nine-grid] auto repair skipped: attrs changed since read");
        return false;
      }
    }

    /* 属性没变且已同步：无需重写（不制造无谓的覆盖和思源历史噪声）。
       但自动修复（opts.rebuild）说明正文已确认不同步，不能短路跳过重建。 */
    if (!opts.rebuild && oldRaw && oldRaw === data && oldAttr && oldAttr["custom-ng-body-ver"] === "4" &&
        String(oldAttr["custom-ng-body-for"] || "") === boardDataHash(snap.cells, snap.note, snap.imageLine)) {
      return true;
    }

    /* 空数据闸门：属性里原本哪怕只有 1 格有内容，这次却要写成 9 格全空 →
       除非调用方明确是用户清空，一律拒绝，绝不清空已有笔记。
       （旧阈值 ≥3 太宽松：只有中心格内容的九宫格曾被刷成空白，故收紧到 ≥1。） */
    if (!opts.allowClear && oldRaw) {
      let oldCells = null;
      try { oldCells = JSON.parse(oldRaw).cells; } catch (e) { oldCells = null; }
      if (Array.isArray(oldCells) && countNonEmptyCells(oldCells) >= 1 && countNonEmptyCells(snap.cells) === 0) {
        throw new Error(this.t("clearGuard"));
      }
    }

    /* 覆盖前先备份旧属性数据（保留最近 5 份） */
    if (oldRaw && oldRaw !== data) await this.backupBoardData(docId, oldRaw);

    const newHash = boardDataHash(snap.cells, snap.note, snap.imageLine);

    /* adoptOnly：正文此刻就是用户在思源里改好的样子，只把文字写回属性并标记同步，
       绝不重建正文——重建会打断用户正在进行的编辑，还可能丢掉刚加的富文本格式。 */
    if (opts.adoptOnly) {
      const res = await this.api("/api/attr/setBlockAttrs", {
        id: docId,
        attrs: {
          "custom-siyuan-nine-grid": "1",
          "custom-ng-body-ver": "4",
          "custom-ng-data": data,
          "custom-ng-body-for": newHash
        }
      });
      return !!(res && res.code === 0);
    }

    /* 1) 权威数据写属性：这步必须成功；body-for 先清空表示"正文尚待重建" */
    const res = await this.api("/api/attr/setBlockAttrs", {
      id: docId,
      attrs: {
        "custom-siyuan-nine-grid": "1",
        "custom-ng-body-ver": "4",
        "custom-ng-data": data,
        "custom-ng-body-for": ""
      }
    });
    if (!res || res.code !== 0) {
      throw new Error(this.t("saveFail", { msg: (res && res.msg) || "" }));
    }

    /* 2) 尽力重建文档正文，让主程序能搜索/反链/直接读到真实卡片内容。
       updateBlock 作用于文档根块（NodeDocument）时，官方语义是"删除全部子块后
       追加新内容"，正好用于整体刷新九宫格。 */
    let ok = false;
    try {
      const md = buildMarkdown(snap, snap.note || "> " + this.t("docNote"), snap.imageLine || "");
      const doc = await this.api("/api/block/updateBlock", {
        id: docId,
        dataType: "markdown",
        data: md
      });
      ok = !!(doc && doc.code === 0);
      if (!ok) console.warn("[nine-grid] doc body refresh failed", doc && doc.msg);
    } catch (e) { console.warn("[nine-grid] doc body refresh error", e); }

    /* 3) 重建成功才标记正文与这份属性同步；失败留空，下次读取按属性补建 */
    if (ok) {
      try {
        const mark = await this.api("/api/attr/setBlockAttrs", {
          id: docId,
          attrs: { "custom-ng-body-for": newHash }
        });
        if (!mark || mark.code !== 0) console.warn("[nine-grid] body mark failed", mark && mark.msg);
      } catch (e) { console.warn("[nine-grid] body mark error", e); }
    }
    return ok;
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

    /* 2) 保存前看正文有没有被人在思源里直接改过：有就按格三方合并。
       仅当属性是刚同步过的 v4 基准（body-for === hash(属性数据)）时才合并；
       插件里刚改的格子用插件值，其余格子若正文不同则用正文值，避免直接修改被覆盖。 */
    try {
      const prevState = await this.readBoardAttrs(docId);
      if (prevState && prevState.bodyVer === "4" &&
          prevState.bodyFor === boardDataHash(prevState.cells, prevState.note, prevState.imageLine)) {
        const parsed = await this.readDocBoardText(docId);
        if (parsed && parsed.format === "v4" && parsed.trusted && parsed.cardCount > 0 &&
            !cellsEqualNorm(parsed.cells, prevState.cells)) {
          /* 只有"属性里该格有内容、正文里该格也还有内容"且两者不同，才采纳正文值。
             属性非空而正文该格变空 = 编辑中间态/误删，绝不并进来，避免清空已有文字。 */
          let hasLoss = false;
          for (let k = 0; k < 9; k++) {
            const pk = prevState.cells[k] || {}, dk = parsed.cells[k] || {};
            const pHas = !!(String(pk.title || "").trim() || String(pk.content || "").trim());
            const dHas = !!(String(dk.title || "").trim() || String(dk.content || "").trim());
            if (pHas && !dHas) { hasLoss = true; break; }
          }
          if (!hasLoss) {
            for (let i = 0; i < 9; i++) {
              const p = prevState.cells[i] || { title: "", content: "" };
              const c = board.cells[i] || { title: "", content: "" };
              if (!cellTextEqual(c, p)) continue;
              const d = parsed.cells[i] || { title: "", content: "" };
              board.cells[i].title = d.title;
              board.cells[i].content = d.content;
            }
          }
        }
      }
    } catch (e) { console.warn("[nine-grid] pre-save merge skipped", e); }

    /* 3) 写属性 + 重建正文 */
    await this.writeBoardData(board);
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
          plugin.safeSave(SETTINGS_FILE, plugin.settings).catch(function (e) { console.warn("[nine-grid] save settings failed", e); });
          plugin.openGridTab();
          plugin.refreshAll();
        });
        list.appendChild(btn);
      });
    }
    root.querySelector('[data-act="refresh"]').addEventListener("click", function () { plugin.reloadBoards(); });
    root.querySelector('[data-act="new"]').addEventListener("click", function () { plugin.askNewBoard(); });
  }

  /* 单张卡片的内部 HTML（不含 .ng-card 外壳）：富文本标记渲染成带样式的 span */
  cardViewHtml(cells, i) {
    const rawTitle = String((cells[i] && cells[i].title) || "");
    const rawBody = String((cells[i] && cells[i].content) || "");
    const hasTitle = !!richPlain(rawTitle).trim();
    const hasBody = !!richPlain(rawBody).trim();
    const title = hasTitle ? richToHtml(ensureBold(rawTitle)) : '<span class="ng-ph">' + esc(this.t("titlePlaceholder")) + '</span>';
    const body = hasBody ? richToHtml(rawBody) : '<span class="ng-ph">' + esc(this.t("contentPlaceholder")) + '</span>';
    return '<span class="ng-num">' + (i + 1) + '</span>' +
      '<div class="ng-card-title">' + title + '</div>' +
      '<div class="ng-card-body">' + body + '</div>';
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
      setTimeout(function () {
        try { if (plugin.currentId === current.id) plugin.syncCurrentBoardFromDoc(); } catch (e) {}
      }, 200);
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
        /* 先用缓存立刻画出来，再后台核对思源文档里有没有直接修改 */
        setTimeout(function () {
          try { if (plugin.currentId === current.id) plugin.syncCurrentBoardFromDoc(true); } catch (e) {}
        }, 0);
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
        plugin.safeSave(SETTINGS_FILE, plugin.settings).catch(function (e) { console.warn("[nine-grid] save settings failed", e); });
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
      plugin.safeSave(SETTINGS_FILE, plugin.settings).catch(function (e) { console.warn("[nine-grid] save settings failed", e); });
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
    if (!id) return;
    if (id === this.currentId) {
      /* 点当前项也顺手核对一次文档里的直接修改（比如刚在思源里改完回来） */
      this.syncCurrentBoardFromDoc(true);
      return;
    }
    this.currentId = id;
    this.settings.currentId = id;
    this.lastCardIndex = null;
    this.safeSave(SETTINGS_FILE, this.settings).catch(function (e) { console.warn("[nine-grid] save settings failed", e); });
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
    /* 编辑态也用富文本渲染（和显示态同一套 richToHtml）：点开卡片看到的是排版后的样子，
       不再把内部标记串（<span data-type=...> / ** … **）当文本显示；失焦时把编辑框 DOM
       还原回标记串，原有样式不丢。 */
    const title = String((board.cells[i] && board.cells[i].title) || "");
    const content = String((board.cells[i] && board.cells[i].content) || "");
    const phTitle = this.t("titlePlaceholder");
    const phBody = this.t("contentPlaceholder");
    const titleHtml = richPlain(title).trim() ? richToHtml(ensureBold(title), true) : "";
    const bodyHtml = richPlain(content).trim() ? richToHtml(content, true) : "";
    /* 不再放「确认」按钮：失焦即保存，按钮没有实际作用，只会挡住正文并让人误以为必须点它 */
    card.innerHTML =
      '<div class="ng-t-input" contenteditable="true" role="textbox" spellcheck="false" data-ph="' + esc(phTitle) + '">' + titleHtml + '</div>' +
      '<div class="ng-c-input" contenteditable="true" role="textbox" spellcheck="false" data-ph="' + esc(phBody) + '">' + bodyHtml + '</div>';
    const titleInput = card.querySelector(".ng-t-input");
    const bodyInput = card.querySelector(".ng-c-input");
    card.classList.add("is-editing");

    /* 空白占位：contenteditable 没有 placeholder，用 is-empty 类 + ::before 显示提示 */
    const syncEmpty = function (el) {
      const empty = !String(el.textContent || "").replace(/[\u200b\u2060]/g, "");
      el.classList.toggle("is-empty", empty);
    };
    const caretToEnd = function (el) {
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch (e) {}
    };
    const insertPlainText = function (text) {
      try {
        if (typeof document.execCommand === "function" && document.execCommand("insertText", false, text)) return;
      } catch (e) {}
      try {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const node = document.createTextNode(text);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      } catch (e) {}
    };
    syncEmpty(titleInput);
    syncEmpty(bodyInput);
    [titleInput, bodyInput].forEach(function (el) {
      el.addEventListener("input", function () { syncEmpty(el); });
      /* 只接受纯文本粘贴：不把外部网页的 HTML/图片/样式带进卡片（标题里的换行并成空格） */
      el.addEventListener("paste", function (e) {
        const cd = e.clipboardData || (typeof window !== "undefined" && window.clipboardData);
        if (!cd) return;
        e.preventDefault();
        let text = "";
        try { text = String(cd.getData("text/plain") || ""); } catch (err) {}
        text = text.replace(/\r\n?/g, "\n");
        if (el === titleInput) text = text.replace(/\n+/g, " ");
        if (text) insertPlainText(text);
      });
    });
    let done = false;
    titleInput.focus();
    caretToEnd(titleInput);

    const commit = async function () {
      if (done) return;
      done = true;
      /* 先还原这张卡片为显示态，立刻消除编辑框消失时的闪动；保存是后台异步的 */
      const newTitle = ensureBold(richFromDom(titleInput, true));
      const newContent = richNormalize(richFromDom(bodyInput, true));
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

    /* 保存由失焦触发；Ctrl/⌘+Enter 与 Esc 保留为键盘快捷方式；标题保持单行（回车不换行） */
    card.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); cancel(); }
      if (e.key === "Enter" && !(e.ctrlKey || e.metaKey) && titleInput.contains(e.target)) { e.preventDefault(); }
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
    const dialog = this.newDialog({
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
    const dialog = this.newDialog({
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
        const newData = { cells: board.cells, note: board.note || "", imageLine: "" };
        await plugin.writeAttrs(id, {
          "custom-siyuan-nine-grid": "1",
          "custom-ng-body-ver": "4",
          "custom-ng-data": JSON.stringify(newData),
          "custom-ng-body-for": boardDataHash(newData.cells, newData.note, "")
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
    const dialog = this.newDialog({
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
    const dialog = this.newDialog({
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
    const delOk = dialog.element.querySelector(".ng-ok");
    delOk.addEventListener("click", async function () {
      if (delOk.disabled) return;
      delOk.disabled = true;
      dialog.element.querySelector(".b3-button--cancel").disabled = true;
      try {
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
      } catch (e) {
        console.warn("[nine-grid] delete board failed", e);
        showMessage(String((e && e.message) || plugin.t("loadFail")));
      } finally {
        if (dialog.element && dialog.element.isConnected) {
          delOk.disabled = false;
          const cb = dialog.element.querySelector(".b3-button--cancel");
          if (cb) cb.disabled = false;
        }
      }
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
    const dialog = this.newDialog({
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

      const confirmDlg = plugin.newDialog({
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
        try {
          for (let i = 0; i < total; i++) {
            const name = safe[i];
            const status = listEl.querySelector(".ng-assets-status");
            if (status) status.textContent = plugin.t("assetsDeleting", { done: String(i + 1), total: String(total) });
            /* 第四次校验：路径由插件固定目录 + 已白名单文件名拼成，不接受任何外部路径 */
            let res = null;
            try { res = await plugin.api("/api/file/removeFile", { path: ASSET_DIR + "/" + name }); } catch (err) { res = null; }
            if (res && res.code === 0) {
              ok++;
              const row = listEl.querySelector('.ng-assets-box[value="' + CSS.escape(name) + '"]');
              if (row) row.closest(".ng-assets-row").remove();
            } else {
              fail++;
              showMessage(plugin.t("assetsDeleteFail", { msg: (res && res.msg) || "" }));
            }
          }
        } finally {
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
        }
      });
    });
  }

  openSettings() {
    const plugin = this;
    const s = this.settings;
    const dialog = this.newDialog({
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
      try {
        const id = await plugin.resolveParentDocId();
        if (!id) { showMessage(plugin.t("dirMissing")); return; }
        dialog.destroy();
        plugin.openDocById(id);
      } catch (e) {
        console.warn("[nine-grid] open parent dir failed", e);
        showMessage(String((e && e.message) || plugin.t("dirMissing")));
      }
    });
    dialog.element.querySelector(".ng-s-assets").addEventListener("click", function () {
      dialog.destroy();
      plugin.openAssetManager();
    });
    const okBtn = dialog.element.querySelector(".ng-ok");
    const cancelBtn = dialog.element.querySelector(".b3-button--cancel");
    okBtn.addEventListener("click", async function () {
      /* 防连点：保存期间按钮禁用，避免一次点击写出多轮备份/设置 */
      if (okBtn.disabled) return;
      okBtn.disabled = true;
      cancelBtn.disabled = true;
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
      try {
        await plugin.safeSave(SETTINGS_FILE, plugin.settings);
      } catch (e) {
        console.error("[nine-grid] save settings failed", e);
        showMessage(plugin.t("settingsSaveFail"));
      }
      /* 不管保存成功与否都关掉设置框：失败时上面已经提示，
         不能把窗口留在屏幕上让用户反复点确认关不掉 */
      dialog.destroy();
      if (moved) {
        /* 只重新加载，不在这里建目录：空目录等第一次新建九宫格时再建，
           否则一换笔记本就在文档树里凭空多出一篇空笔记。 */
        try { await plugin.reloadBoards(); } catch (e) { console.warn("[nine-grid] reload boards failed", e); }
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

  /* 量文字用的离屏 ctx：只用于 measureText / 折行，不参与最终绘制 */
  measureCtx() {
    if (!this._mctx) {
      const mc = document.createElement("canvas");
      mc.width = 8; mc.height = 8;
      this._mctx = mc.getContext("2d");
    }
    return this._mctx;
  }

  /* 计算单个卡片排版：标题、正文都不限行数，返回按内容需要的高度 */
  layoutCard(ctx, cell, index, w, nominalH, font, showIndex) {
    const pad = Math.round(Math.min(w, nominalH) * 0.09);
    const innerW = Math.max(1, w - pad * 2);
    const titlePx = Math.round(font * 1.15);
    const lineH = Math.round(font * 1.45);
    const indexH = showIndex ? Math.round(font * 1.15) : 0;
    const afterTitle = Math.round(font * 0.4);
    const title = String((cell && cell.title) || "");
    const content = String((cell && cell.content) || "");
    const titleLines = richWrap(ctx, title, innerW, 0, titlePx, true);
    const bodyLines = richWrap(ctx, content, innerW, 0, font, false);
    const titleN = title ? titleLines.length : 0;
    const bodyN = content ? bodyLines.length : 0;
    const titleH = richLinesHeight(titleLines.slice(0, titleN), lineH, titlePx);
    const bodyH = richLinesHeight(bodyLines.slice(0, bodyN), lineH, font);
    return {
      pad: pad, innerW: innerW, titlePx: titlePx, lineH: lineH, indexH: indexH,
      afterTitle: afterTitle, titleLines: titleLines, bodyLines: bodyLines,
      titleN: titleN, bodyN: bodyN, needH: pad * 2 + indexH + titleH + afterTitle + bodyH
    };
  }

  /* 整张导出图的排版：宽度固定（整版 1200 / 单卡 900），文字多时向下增高而不是截断 */
  planBoard(board, singleIndex) {
    const s = this.settings;
    const baseW = singleIndex == null ? 1200 : 900;
    const padding = Math.max(16, Number(s.padding) || 48);
    const font = Math.max(12, Number(s.fontSize) || 18);
    const gap = Math.round(baseW * 0.018);
    const header = Math.round(baseW * 0.09);
    const showIndex = !!s.showIndex;
    const ctx = this.measureCtx();
    const cells = [];
    let height = baseW;
    if (singleIndex == null) {
      const cw = (baseW - padding * 2 - gap * 2) / 3;
      const nominalH = (baseW - padding * 2 - header - gap * 2) / 3;
      const rowH = [nominalH, nominalH, nominalH];
      const layouts = [];
      for (let i = 0; i < 9; i++) {
        const lay = this.layoutCard(ctx, board.cells[i], i, cw, nominalH, font, showIndex);
        layouts.push(lay);
        const r = Math.floor(i / 3);
        if (lay.needH > rowH[r]) rowH[r] = lay.needH;
      }
      const ys = [0, 0, 0];
      ys[0] = padding + header;
      ys[1] = ys[0] + rowH[0] + gap;
      ys[2] = ys[1] + rowH[1] + gap;
      height = ys[2] + rowH[2] + padding;
      for (let i = 0; i < 9; i++) {
        const r = Math.floor(i / 3), c = i % 3;
        cells.push({
          index: i,
          x: padding + c * (cw + gap),
          y: ys[r],
          w: cw,
          h: rowH[r],
          layout: layouts[i]
        });
      }
    } else {
      const cw = baseW - padding * 2;
      const nominalH = baseW - padding * 2 - header;
      const lay = this.layoutCard(ctx, board.cells[singleIndex], singleIndex, cw, nominalH, font, showIndex);
      const ch = Math.max(nominalH, lay.needH);
      height = padding + header + ch + padding;
      cells.push({
        index: singleIndex,
        x: padding,
        y: padding + header,
        w: cw,
        h: ch,
        layout: lay
      });
    }
    return { baseW: baseW, height: Math.ceil(height), padding: padding, header: header, gap: gap, font: font, cells: cells };
  }

  drawBoard(ctx, board, plan) {
    const s = this.settings;
    const ink = hex(s.exportInk, "#1f2329");
    const centerBg = hex(s.exportCenterBg, "#e8f0fe");
    const padding = plan.padding;
    const font = plan.font;

    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = ink;
    ctx.font = '700 ' + Math.round(font * 1.9) + 'px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
    ctx.fillText(board.name || "", padding, padding - Math.round(font * 0.2), plan.baseW - padding * 2);

    plan.cells.forEach(function (item) {
      this.drawCard(ctx, board.cells[item.index], item.index, item.x, item.y, item.w, item.h, plan.font, ink, centerBg, !!s.showIndex, item.layout);
    }, this);
  }

  drawCard(ctx, cell, index, x, y, w, h, font, ink, centerBg, showIndex, lay) {
    const isCenter = index === 4;
    const radius = Math.max(6, Math.round(w * 0.03));
    ctx.fillStyle = isCenter ? centerBg : hex(this.settings.exportBg, "#ffffff");
    roundRect(ctx, x, y, w, h, radius);
    ctx.fill();
    ctx.strokeStyle = isCenter ? ink : "rgba(0,0,0,0.14)";
    ctx.lineWidth = isCenter ? 2 : 1;
    ctx.stroke();

    if (!lay) lay = this.layoutCard(ctx, cell, index, w, h, font, showIndex);
    const pad = lay.pad;
    /* 文字裁剪在卡片圆角内，任何情况下都不会画到相邻卡片上 */
    ctx.save();
    roundRect(ctx, x, y, w, h, radius);
    ctx.clip();
    let cursor = y + pad;

    if (showIndex) {
      ctx.fillStyle = isCenter ? ink : "rgba(0,0,0,0.42)";
      ctx.font = '400 ' + Math.round(font * 0.7) + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(String(index + 1), x + w - pad, cursor, lay.innerW);
      ctx.textAlign = "left";
      cursor += Math.round(font * 1.15);
    }

    /* 富文本绘制：标题/正文按样式切段、逐段设置字体与颜色后绘制，
       高亮底色、下划线、删除线单独画，保证导出与插件界面一致。 */
    if (lay.titleN) {
      richDrawLines(ctx, lay.titleLines, x + pad, cursor, lay.lineH, lay.titlePx, ink, true);
      cursor += richLinesHeight(lay.titleLines.slice(0, lay.titleN), lay.lineH, lay.titlePx);
    }
    cursor += lay.afterTitle;
    const bodyInk = isCenter ? ink : "rgba(0,0,0,0.74)";
    if (lay.bodyN) {
      richDrawLines(ctx, lay.bodyLines.slice(0, lay.bodyN), x + pad, cursor, lay.lineH, font, bodyInk, false);
    }
    ctx.restore();
  }

  makeCanvas(board, singleIndex) {
    const s = this.settings;
    const plan = this.planBoard(board, singleIndex);
    let scale = Math.max(1, Math.min(4, Number(s.outputScale) || 2));
    /* 长文导出会变高：按浏览器画布上限自动降倍率（极端长文允许低于 1 倍），保证整张图能生成 */
    const fit = Math.min(32000 / plan.baseW, 32000 / plan.height, Math.sqrt(200000000 / (plan.baseW * plan.height)));
    if (fit > 0 && scale > fit) scale = Math.max(0.05, fit);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(plan.baseW * scale));
    canvas.height = Math.max(1, Math.round(plan.height * scale));
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = hex(s.exportBg, "#ffffff");
    ctx.fillRect(0, 0, plan.baseW, plan.height);
    this.drawBoard(ctx, board, plan);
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
    const dialog = this.newDialog({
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
  ASSET_DIR: ASSET_DIR,
  buildMarkdown: buildMarkdown,
  cellMarkdown: cellMarkdown,
  parseDocKramdown: parseDocKramdown,
  parseMarkdown: parseMarkdown,
  parseCardBlock: parseCardBlock,
  cellsEqual: cellsEqual,
  cellsEqualNorm: cellsEqualNorm,
  escapeInline: escapeInline,
  countNonEmptyCells: countNonEmptyCells,
  emptyCells: emptyCells,
  boardDataHash: boardDataHash,
  dataHash: dataHash,
  richParse: richParse,
  richPlain: richPlain,
  richNormalize: richNormalize,
  richToMarkupRuns: richToMarkupRuns,
  richToKramdown: richToKramdown,
  richToHtml: richToHtml,
  richFromDom: richFromDom,
  richDomRuns: richDomRuns,
  richTrimRuns: richTrimRuns,
  richWrap: richWrap,
  richDrawLines: richDrawLines,
  richLinesHeight: richLinesHeight,
  withTimeout: withTimeout
};

module.exports = NineGridPlugin;
