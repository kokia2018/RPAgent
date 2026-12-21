var e={green:{bg:`#F4F7F5`,bgDeep:`#EBF1ED`,surface:`#FCFDFC`,surface2:`#EBF1ED`,surface3:`#DDECE3`,ink:`#283B34`,inkSoft:`#394E45`,muted:`#617268`,muted2:`#81958A`,line:`#D7E2DA`,lineStrong:`#81958A`,accent:`#39745F`,accentDark:`#285344`,accentWeak:`#DDECE3`,accentInk:`#285344`,codeBg:`#F0F4F1`,shadowSm:`0 1px 2px rgba(40,59,52,.06)`,shadowMd:`0 8px 24px rgba(40,59,52,.1)`},mist:{bg:`#F7F7FC`,bgDeep:`#F0ECF8`,surface:`#FFFFFF`,surface2:`#F0ECF8`,surface3:`#E9E1F5`,ink:`#302D40`,inkSoft:`#49445B`,muted:`#706A80`,muted2:`#817A91`,line:`#E3DEED`,lineStrong:`#9184AD`,accent:`#7963AD`,accentDark:`#5E4B8C`,accentWeak:`#E9E1F5`,accentInk:`#493B70`,codeBg:`#F4F1F9`,shadowSm:`0 1px 2px rgba(48,45,64,.06)`,shadowMd:`0 8px 24px rgba(48,45,64,.1)`}},t=e=>e.replace(/[A-Z]/g,e=>`-`+e.toLowerCase()),n=Object.entries(e).map(([e,n])=>`[data-workbench-controls="v1"][data-theme="${e}"]{${Object.entries(n).map(([e,n])=>`--wb-control-${t(e)}:${n}`).join(`;`)}}`).join(`
`)+`
[data-workbench-controls="v1"][data-theme].character-shell{background:var(--wb-control-bg);color:var(--wb-control-ink)}
[data-workbench-controls="v1"][data-theme].character-shell .turn.user>.message-content{background:var(--wb-control-accent-weak);color:var(--wb-control-ink)}
[data-workbench-controls="v1"][data-theme].character-shell .turn.assistant>.message-content{background:transparent;color:var(--wb-control-ink)}
:where(body.character-has-cover):not(.character-epv-work) [data-workbench-controls="v1"][data-theme].character-shell .turn.assistant:not(.epv-opening)>.message-content{background:color-mix(in srgb,var(--wb-control-surface) 92%,transparent);border-radius:12px;padding:12px 16px;box-shadow:var(--wb-control-shadow-sm);color:var(--wb-control-ink)}
@media(max-width:600px){:where(body.character-has-cover):not(.character-epv-work) [data-workbench-controls="v1"][data-theme].character-shell .turn.assistant:not(.epv-opening)>.message-content{padding:10px 6px;border-radius:8px}}
[data-workbench-controls="v1"][data-theme].character-shell .message-markdown pre{background:var(--wb-control-code-bg);color:var(--wb-control-ink)}
[data-workbench-controls="v1"][data-theme].character-shell .message-markdown td,[data-workbench-controls="v1"][data-theme].character-shell .message-markdown th{border-color:var(--wb-control-line)}
[data-workbench-controls="v1"][data-theme].character-shell .message-thinking{background:var(--wb-control-bg-deep);border-color:var(--wb-control-line);color:var(--wb-control-muted)}
[data-workbench-controls="v1"][data-theme].character-shell .composer-wrap{background:transparent}
[data-workbench-controls="v1"][data-theme].character-shell #chat-form{border-color:var(--wb-control-line);background:color-mix(in srgb,var(--wb-control-surface) 87%,transparent)}
[data-workbench-controls="v1"][data-theme].character-shell :is(.model-button,.last-usage,#attachments){color:var(--wb-control-muted)}
[data-workbench-controls="v1"][data-theme].character-shell #notice{background:var(--wb-control-accent-weak);color:var(--wb-control-accent-ink);border-color:var(--wb-control-line-strong);box-shadow:var(--wb-control-shadow-md)}
[data-workbench-controls="v1"][data-theme].character-shell .message-actions .icon-button{background:color-mix(in srgb,var(--wb-control-surface) 94%,transparent);color:var(--wb-control-ink-soft);border-color:var(--wb-control-line-strong)}
[data-workbench-controls="v1"][data-theme].character-shell .message-actions .icon-button:hover{background:var(--wb-control-surface);color:var(--wb-control-accent-ink)}
[data-workbench-controls="v1"][data-theme].character-shell .message-actions .message-favorite.is-favorite{color:#a17800}
[data-workbench-controls="v1"][data-theme].character-shell .attachment-chip{background:var(--wb-control-bg-deep);color:var(--wb-control-muted)}
[data-workbench-controls="v1"][data-theme].character-shell #send{background:var(--wb-control-accent)}
[data-workbench-controls="v1"][data-theme].component-menu{background:var(--wb-control-surface);border-color:var(--wb-control-line);color:var(--wb-control-ink)}
.component-toolbar>#component-toggle,[data-workbench-controls="v1"][data-theme].component-toolbar>#component-toggle{opacity:1;background:var(--wb-control-surface,#f8fbf5);border-color:var(--wb-control-line);backdrop-filter:blur(14px);transition:background .18s,box-shadow .18s}
.component-toolbar>#component-toggle:is(:hover,:focus-visible,[aria-expanded="true"]),[data-workbench-controls="v1"][data-theme].component-toolbar>#component-toggle:is(:hover,:focus-visible,[aria-expanded="true"]){background:var(--wb-control-surface,#f8fbf5);box-shadow:var(--wb-control-shadow-md,0 8px 24px #3048371a)}
.character-shell .turn.assistant.is-pending>.message-content,[data-workbench-controls="v1"][data-theme].character-shell .turn.assistant.is-pending>.message-content{background:transparent;box-shadow:none;border:0;padding:8px 0;border-radius:0}
.turn.is-pending>.message-actions{display:none}
.reply-waiting{display:inline-flex;align-items:center;gap:6px;color:var(--wb-control-muted,#70847a);padding:8px 4px}
.reply-waiting span{width:5px;height:5px;border-radius:50%;background:currentColor;animation:reply-waiting-pulse 1.2s ease-in-out infinite}
.reply-waiting span:nth-child(2){animation-delay:.15s}.reply-waiting span:nth-child(3){animation-delay:.3s}
@keyframes reply-waiting-pulse{0%,60%,100%{opacity:.35;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}
@media(prefers-reduced-motion:reduce){.reply-waiting span{animation:none;opacity:.6}}
[data-workbench-controls="v1"][data-theme] .icon-button,[data-workbench-controls="v1"][data-theme].icon-button,[data-workbench-controls="v1"][data-theme]#profile{color:var(--wb-control-muted)}
[data-workbench-controls="v1"][data-theme] .icon-button:hover,[data-workbench-controls="v1"][data-theme].icon-button:hover,[data-workbench-controls="v1"][data-theme]#profile:hover{background:var(--wb-control-accent-weak);color:var(--wb-control-accent-ink)}
[data-workbench-controls="v1"][data-theme].component-panel,[data-workbench-controls="v1"][data-theme].component-panel>header{background:var(--wb-control-surface);border-color:var(--wb-control-line);color:var(--wb-control-ink)}
[data-workbench-controls="v1"][data-theme].component-panel input:not([type=checkbox]),[data-workbench-controls="v1"][data-theme].component-panel textarea,[data-workbench-controls="v1"][data-theme].component-panel select,[data-workbench-controls="v1"][data-theme].component-panel button:not(.icon-button){background:var(--wb-control-surface);border-color:var(--wb-control-line);color:var(--wb-control-ink)}
[data-workbench-controls="v1"][data-theme].component-panel details{border-color:var(--wb-control-line)}
[data-workbench-controls="v1"][data-theme] :is(button,input,textarea,select):focus-visible,[data-workbench-controls="v1"][data-theme]:focus-visible{outline-color:var(--wb-control-accent)}
`,r=Object.entries(e).map(([e,n])=>`:host([data-workbench-controls="v1"][data-theme="${e}"]){${Object.entries(n).map(([e,n])=>`--${t(e).replace(/([a-z])(\d)$/,`$1-$2`)}:${n}`).join(`;`)}}`).join(`
`),i=`// @ts-check
// Shared, side-effect-free parser used by memory and branch/floor consumers.
/**
 * @typedef {Object} TurnMessage
 * @property {unknown} [id]
 * @property {string} role
 * @property {unknown} [content]
 * @property {unknown[]} [sourceIds]
 * @property {unknown} [committed]
 * @property {unknown} [complete]
 * @property {unknown} [completed]
 * @property {unknown} [incomplete]
 * @property {unknown} [failed]
 * @property {unknown} [error]
 * @property {unknown} [cancelled]
 * @property {unknown} [stopped]
 * @property {unknown} [pending]
 * @property {string | null} [status]
 * @property {string | null} [finishReason]
 * @property {string | null} [finish_reason]
 * @property {unknown} [_preventContextMerge]
 * @property {unknown} [respecting_preventContextMerge]
 */

/** @typedef {MergedTurn | { barrier: true, role?: never }} MergedEntry */

/**
 * @typedef {Object} MergedTurn
 * @property {'user' | 'assistant'} role
 * @property {string} content
 * @property {number[]} indexes
 * @property {string[]} ids
 * @property {boolean} prevent
 */

/**
 * @typedef {Object} CompleteMemoryTurn
 * @property {number} number
 * @property {string} source
 * @property {number[]} indexes
 * @property {string} text
 * @property {string[]} sourceIds
 * @property {string[]} userIds
 * @property {string[]} assistantIds
 */

/**
 * @typedef {Object} ParseCompleteTurnsOptions
 * @property {(content: unknown, role?: string) => string} [project]
 */

/**
 * @param {unknown} value
 * @returns {string}
 */
function memoryFingerprint(value) {
  const text = String(value)
  let a = 2166136261, b = 2246822519
  for (let i = 0; i < text.length; i++) { a = Math.imul(a ^ text.charCodeAt(i), 16777619); b = Math.imul(b ^ text.charCodeAt(i), 3266489917) }
  return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36) + '-' + text.length
}

/**
 * @param {readonly unknown[]} history
 * @param {ParseCompleteTurnsOptions} [options]
 * @returns {{ complete: CompleteMemoryTurn[], loose: Set<number>, openingIndexes: number[], warnings: string[] }}
 */
function parseCompleteTurns(history, options = {}) {
  if (!Array.isArray(history)) throw Error('历史必须为消息数组')
  const records = /** @type {readonly TurnMessage[]} */ (history)
  /** @type {(content: unknown, role?: string) => string} */
  const project = options.project || (content => String(content || ''))
  const loose = new Set(history.map((_, index) => index)), openingIndexes = /** @type {number[]} */ ([]), warnings = /** @type {string[]} */ ([]), merged = /** @type {MergedEntry[]} */ ([])
  /** @param {TurnMessage} message @returns {boolean} */
  const isComplete = message => {
    if (message.committed === false || message.complete === false || message.completed === false || message.incomplete === true || message.failed === true || message.error || message.cancelled === true || message.stopped === true || message.pending === true || message.status != null && !['committed', 'complete', 'completed', 'success'].includes(message.status)) return false
    if (message.finishReason != null && message.finishReason !== 'stop' || message.finish_reason != null && message.finish_reason !== 'stop') return false
    const explicit = ['committed', 'complete', 'completed', 'status'].some(key => Object.prototype.hasOwnProperty.call(message, key))
    if (!explicit) return true // Legacy persisted records: accept only contiguous, nonempty pairs below.
    const committed = message.committed === true || message.status === 'committed'
    const complete = message.complete === true || message.completed === true || message.status === 'committed' || message.status === 'complete' || message.status === 'completed'
    return committed && complete
  }
  let sawUser = false
  history.forEach((rawMessage, index) => {
    const message = /** @type {TurnMessage | null | undefined} */ (rawMessage)
    if (!message || !['user', 'assistant'].includes(message.role)) { merged.push({ barrier: true }); return }
    if (message.role === 'user') sawUser = true
    else if (!sawUser) openingIndexes.push(index)
    const content = project(message.content, message.role), valid = typeof content === 'string' && Boolean(content.trim()) && isComplete(message)
    if (!valid) { merged.push({ barrier: true }); return }
    const ids = [...new Set([...(Array.isArray(message.sourceIds) ? message.sourceIds.filter(id => typeof id === 'string') : []), ...(typeof message.id === 'string' ? [message.id] : [])])]
    const previous = merged.at(-1)
    if (previous?.role === message.role && !previous.prevent && !message._preventContextMerge && !message.respecting_preventContextMerge && previous.indexes.at(-1) === index - 1) {
      previous.indexes.push(index); previous.content += '\\n\\n' + content; previous.ids.push(...ids)
    } else merged.push({ role: /** @type {'user' | 'assistant'} */ (message.role), content, indexes: [index], ids, prevent: message._preventContextMerge === true || message.respecting_preventContextMerge === true })
  })
  const complete = /** @type {CompleteMemoryTurn[]} */ ([])
  for (let i = 0; i < merged.length - 1; i++) {
    const user = /** @type {MergedTurn} */ (merged[i]), assistant = /** @type {MergedTurn} */ (merged[i + 1])
    if (user.role !== 'user' || assistant.role !== 'assistant') continue
    // A blocked same-role segment cannot silently lose the earlier input/reply.
    if (merged[i - 1]?.role === 'user' || merged[i + 2]?.role === 'assistant') { warnings.push('连续同角色消息禁止合并，保守保留为非完整轮次'); continue }
    const indexes = [...user.indexes, ...assistant.indexes]
    if (indexes.some((index, offset) => offset && index !== indexes[offset - 1] + 1)) continue
    const source = memoryFingerprint(JSON.stringify(indexes.map(index => [records[index].id || index, records[index].role, records[index].content])))
    const userIds = [...new Set(user.ids)], assistantIds = [...new Set(assistant.ids)]
    complete.push({ number: complete.length + 1, source, indexes, text: '用户：' + user.content + '\\n助手：' + assistant.content, userIds, assistantIds, sourceIds: [...new Set([...userIds, ...assistantIds])] })
    indexes.forEach(index => loose.delete(index)); i++
  }
  return { complete, loose, openingIndexes, warnings }
}
export { parseCompleteTurns, memoryFingerprint }
`,a=`import { memoryFingerprint } from './complete-turns.js'

// Strict, bounded transport validation. No history/DB access and no publication.
function validateMemoryVersionState(state, limits = {}) {
  const cap = { maxVersions: 10000, maxObjects: 100000, maxTurns: 200000, maxTextChars: 32000000, maxDepth: 512, ...limits }
  for (const value of Object.values(cap)) if (!Number.isSafeInteger(value) || value < 1) throw Error('记忆验证预算无效')
  let textChars = 0, nodes = 0
  const fail = message => { throw Error('记忆版本库无效：' + message) }
  const record = (value, keys) => {
    if (!value || typeof value !== 'object' || Array.isArray(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) fail('预期普通对象')
    if (++nodes > cap.maxObjects * 5 + cap.maxVersions * 5 + cap.maxTurns * 3) fail('结构预算超限')
    for (const key of Object.keys(value)) if (!keys.includes(key)) fail('不允许额外字段：' + key)
  }
  const text = value => { if (typeof value !== 'string') fail('预期文本'); textChars += value.length; if (textChars > cap.maxTextChars) fail('文本预算超限'); return value }
  const list = (value, max = cap.maxTurns) => { if (!Array.isArray(value) || value.length > max) fail('数组预算或格式无效'); nodes += value.length; if (nodes > cap.maxObjects * 5 + cap.maxVersions * 5 + cap.maxTurns * 3) fail('结构预算超限'); return value }
  const integer = (value, min = 0) => { if (!Number.isSafeInteger(value) || value < min) fail('整数无效') }
  const span = entry => { integer(entry.start, 1); integer(entry.end, entry.start); if (entry.end > cap.maxTurns) fail('轮次预算超限') }
  const sources = entry => { span(entry); list(entry.sources).forEach(text); if (entry.sources.length !== entry.end - entry.start + 1 || entry.sources.some(source => !source)) fail('来源范围不完整') }
  const ids = value => list(value).forEach(text)
  const settings = value => {
    const keys = ['summaryEnabled', 'vectorEnabled', 'automaticSummary', 'automaticIndex', 'automaticOverview', 'summaryStrategy', 'fixedSummaryMinChars', 'fixedSummaryMaxChars', 'fixedKeepRecentTurns', 'keep', 'groupTurns', 'sourceMode', 'profileId', 'prompt', 'summaryTokens', 'overviewTokens', 'chunkChars', 'overlapChars', 'topK', 'threshold', 'recallTokens', 'contextVersionId', 'vectorVersionId', 'summaryConcurrency', 'rerankEnabled', 'rerankTopN', 'recallPosition', 'recallDepth']
    record(value, keys)
    for (const [key, item] of Object.entries(value)) {
      if (key === 'summaryStrategy') { if (!['segments', 'fixed'].includes(item)) fail('总结策略无效') }
      else if (key === 'fixedKeepRecentTurns') integer(item, 5)
      else if (['fixedSummaryMinChars', 'fixedSummaryMaxChars'].includes(key)) { integer(item, 1); if (item > 100000) fail('定长总结字数超限') }
      else if (['prompt', 'profileId', 'sourceMode', 'contextVersionId', 'vectorVersionId', 'recallPosition'].includes(key)) { text(item); if (!item.trim()) fail('文本设置不能为空') }
      else if (key === 'keep') { record(item, ['summary', 'vector', 'hybrid']); for (const count of Object.values(item)) integer(count) }
      else if (['summaryEnabled', 'vectorEnabled', 'automaticSummary', 'automaticIndex', 'automaticOverview', 'rerankEnabled'].includes(key)) { if (typeof item !== 'boolean') fail('开关无效') }
      else if (key === 'threshold') { if (!Number.isFinite(item) || item < -1 || item > 1) fail('阈值无效') }
      else integer(item, ['overlapChars', 'recallDepth'].includes(key) ? 0 : 1)
    }
    if (value.summaryStrategy !== undefined && !['segments', 'fixed'].includes(value.summaryStrategy)) fail('总结策略无效')
    if (value.fixedSummaryMinChars !== undefined && value.fixedSummaryMaxChars !== undefined && value.fixedSummaryMaxChars < value.fixedSummaryMinChars) fail('定长总结范围无效')
    if (value.summaryStrategy === 'fixed' && (value.fixedSummaryMinChars === undefined || value.fixedSummaryMaxChars === undefined || value.fixedKeepRecentTurns === undefined)) fail('定长总结设置不完整')
    if (value.sourceMode !== undefined && !['parent', 'original'].includes(value.sourceMode)) fail('总结来源无效')
    if (value.recallPosition !== undefined && !['beforeRecent', 'depth'].includes(value.recallPosition)) fail('召回位置无效')
    if (value.summaryConcurrency !== undefined && value.summaryConcurrency > 8) fail('总结并发超限')
    if (value.chunkChars !== undefined && value.chunkChars < 100 || value.overlapChars !== undefined && value.chunkChars !== undefined && value.overlapChars >= value.chunkChars) fail('分块设置无效')
  }
  if (state?.version === 1) {
    record(state, ['version', 'settings', 'summaries', 'overview'])
    if (state.settings !== undefined) settings(state.settings)
    const entries = [...list(state.summaries), ...(state.overview ? [state.overview] : [])]
    for (const entry of entries) { record(entry, ['start', 'end', 'sources', 'text', 'sourceIds', 'kind']); sources(entry); text(entry.text); if (entry.sourceIds) ids(entry.sourceIds) }
    return true
  }
  record(state, ['version', 'revision', 'refs', 'rootAnchors', 'objects', 'versions', 'warnings', 'settings', 'analysis'])
  if (state.version !== 2) fail('版本未知')
  integer(state.revision); record(state.refs, ['active']); text(state.refs.active)
  if (state.settings !== undefined) settings(state.settings)
  list(state.warnings, cap.maxVersions).forEach(text)
  list(state.rootAnchors).forEach(anchor => { record(anchor, ['source', 'sourceIds']); text(anchor.source); ids(anchor.sourceIds) })
  // Object-table keys are data, not trusted dictionary properties.
  if (!state.objects || typeof state.objects !== 'object' || Array.isArray(state.objects) || ![Object.prototype, null].includes(Object.getPrototypeOf(state.objects))) fail('对象表格式无效')
  const keys = Object.keys(state.objects); if (keys.length > cap.maxObjects) fail('对象预算超限')
  const metas = new Map()
  for (const key of keys) {
    text(key)
    const value = state.objects[key], prefix = key.startsWith('body:') ? 'body' : key.startsWith('meta:') ? 'meta' : null
    if (!prefix) fail('对象键无效')
    if (prefix === 'body') text(value)
    else {
      record(value, ['start', 'end', 'sources', 'sourceIds', 'kind', 'body', 'provenance']); sources(value); ids(value.sourceIds)
      if (!['original', 'summary', 'overview'].includes(value.kind)) fail('映射类型无效')
      if (value.kind === 'original' ? value.body !== null : typeof value.body !== 'string' || !value.body.startsWith('body:') || typeof state.objects[value.body] !== 'string') fail('正文引用无效')
      if (value.provenance !== null) {
        record(value.provenance, ['basis', 'entries', 'imported', 'parentsUnknown'])
        if (value.provenance.imported === 'v1') { if (value.provenance.parentsUnknown !== true || value.provenance.entries !== undefined || value.provenance.basis !== undefined) fail('导入来源字段无效') }
        else {
          if (!['parent', 'original'].includes(value.provenance.basis) || value.provenance.imported !== undefined || value.provenance.parentsUnknown !== undefined) fail('来源依据无效')
          ids(value.provenance.entries)
          if (value.provenance.entries.some(ref => !ref.startsWith('meta:') || !Object.prototype.hasOwnProperty.call(state.objects, ref))) fail('来源元数据缺失')
        }
      }
      metas.set(key, value)
    }
    const base = prefix + ':' + memoryFingerprint(JSON.stringify(value))
    if (key !== base && !(key.startsWith(base + ':') && /^[1-9]\\d*$/.test(key.slice(base.length + 1)))) fail('内容哈希不匹配')
  }
  const versions = new Map()
  for (const item of list(state.versions, cap.maxVersions)) {
    record(item, ['id', 'parentId', 'type', 'label', 'createdAt', 'patches', 'pinned']); text(item.id); text(item.label)
    if (!item.id || versions.has(item.id) || !['original', 'manual', 'snapshot'].includes(item.type)) fail('版本ID或类型无效')
    if (item.parentId !== null) text(item.parentId)
    if (!Number.isFinite(item.createdAt) || item.createdAt < 0) fail('创建时间无效')
    list(item.patches, cap.maxObjects).forEach(key => { text(key); if (!metas.has(key)) fail('补丁元数据缺失') })
    list(item.pinned).forEach(pin => { record(pin, ['start', 'end']); span(pin) })
      const patches = item.patches.map(key => metas.get(key)).sort((a, b) => a.start - b.start)
      if (patches.some((entry, index) => index && patches[index - 1].end >= entry.start)) fail('版本补丁范围重叠')
      const pins = [...item.pinned].sort((a, b) => a.start - b.start)
      if (pins.some((entry, index) => index && pins[index - 1].end >= entry.start)) fail('固定标记重叠')
      versions.set(item.id, item)
  }
  if (state.analysis !== undefined) {
    record(state.analysis, [...versions.keys()])
    for (const entry of Object.values(state.analysis)) {
      record(entry, ['fingerprint', 'prompts', 'results', 'qa', 'updatedAt']); text(entry.fingerprint)
      record(entry.prompts, ['extraction', 'story', 'qa']); for (const value of Object.values(entry.prompts)) text(value)
      record(entry.results, ['extraction', 'story']); for (const value of Object.values(entry.results)) text(value)
      list(entry.qa, 10000).forEach(item => { record(item, ['question', 'answer']); text(item.question); text(item.answer) })
      if (!Number.isFinite(entry.updatedAt) || entry.updatedAt < 0) fail('分析时间无效')
    }
  }
  for (const key of ['contextVersionId', 'vectorVersionId']) if (state.settings?.[key] !== undefined && !versions.has(state.settings[key])) fail('设置版本引用无效')
  const root = versions.get('original')
  if (!root || root.type !== 'original' || root.parentId !== null || root.patches.length || root.pinned.length || [...versions.values()].filter(item => item.type === 'original').length !== 1 || !versions.has(state.refs.active)) fail('原文根或活动引用无效')
  // Iterative bounded traversal avoids stack overflow and checks disconnected malicious objects too.
  const graph = (items, children) => {
    const visiting = new Set(), done = new Map()
    for (const key of items.keys()) {
      if (done.has(key)) continue
      const stack = [{ key, exit: false }]
      while (stack.length) {
        const frame = stack.pop()
        if (!items.has(frame.key)) fail('父引用/来源引用缺失')
        if (frame.exit) {
          const depth = 1 + children(items.get(frame.key)).reduce((maximum, child) => Math.max(maximum, done.get(child) || 0), 0)
          if (depth > cap.maxDepth) fail('引用深度预算超限')
          visiting.delete(frame.key); done.set(frame.key, depth); continue
        }
        if (done.has(frame.key)) continue
        if (visiting.has(frame.key)) fail('父链/来源引用成环')
        if (visiting.size >= cap.maxDepth) fail('引用深度预算超限')
        visiting.add(frame.key); stack.push({ key: frame.key, exit: true })
        for (const child of children(items.get(frame.key))) stack.push({ key: child, exit: false })
        if (stack.length > cap.maxObjects * 3 + cap.maxVersions * 3) fail('引用预算超限')
      }
    }
  }
  graph(versions, item => item.parentId === null ? [] : [item.parentId])
  for (const item of versions.values()) if (item.id !== 'original' && item.parentId === null) fail('版本缺少原文根')
  graph(metas, item => item.provenance?.entries || [])
  return true
}

// Pure v2 memory library. Bodies and immutable mapping metadata are addressed separately.
function createMemoryVersionStore() {
  const clone = value => JSON.parse(JSON.stringify(value))
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key)
  const range = entry => Number.isSafeInteger(entry.start) && Number.isSafeInteger(entry.end) && entry.start > 0 && entry.end >= entry.start && Array.isArray(entry.sources) && entry.sources.length === entry.end - entry.start + 1 && entry.sources.every(source => typeof source === 'string')
  const intersects = (a, b) => a.start <= b.end && b.start <= a.end
  const valid = (entry, turns) => range(entry) && entry.sources.every((source, i) => turns[entry.start - 1 + i]?.source === source)
  const rootEntries = turns => turns.map(turn => ({ start: turn.number, end: turn.number, sources: [turn.source], sourceIds: turn.sourceIds || [], kind: 'original', text: turn.text }))
  const anchors = turns => turns.map(turn => ({ source: turn.source, sourceIds: turn.sourceIds || [] }))
  const version = (library, id) => { const value = library.versions.find(item => item.id === id); if (!value) throw Error('记忆版本不存在'); return value }
  const editable = (library, id) => { const item = version(library, id); return item.type === 'manual' && !library.versions.some(child => child.parentId === id) }
  const requireEdit = (library, id) => { if (!editable(library, id)) throw Error('只允许编辑没有子版本的手动版本；原始对话不可修改') }
  function intern(library, prefix, value) {
    const encoded = JSON.stringify(value), base = prefix + ':' + memoryFingerprint(encoded)
    let key = base, suffix = 0
    while (own(library.objects, key) && JSON.stringify(library.objects[key]) !== encoded) key = base + ':' + ++suffix
    library.objects[key] = clone(value); return key
  }
  function pack(library, entry) {
    if (!range(entry) || !['original', 'summary', 'overview'].includes(entry.kind) || typeof entry.text !== 'string') throw Error('记忆映射条目无效')
    const body = entry.kind === 'original' ? null : intern(library, 'body', entry.text)
    return intern(library, 'meta', { start: entry.start, end: entry.end, sources: entry.sources, sourceIds: entry.sourceIds || [], kind: entry.kind, body, provenance: entry.provenance || null })
  }
  function unpack(library, key, turns) {
    const meta = library.objects[key]
    if (!meta || !range(meta) || !['original', 'summary', 'overview'].includes(meta.kind) || !Array.isArray(meta.sourceIds) || meta.sourceIds.some(id => typeof id !== 'string')) throw Error('记忆元数据引用无效')
    const text = meta.kind === 'original' ? turns.slice(meta.start - 1, meta.end).map(turn => turn.text).join('\\n\\n') : library.objects[meta.body]
    if (typeof text !== 'string') throw Error('记忆正文引用缺失')
    return { ...clone(meta), text, key }
  }
  function assertBoundary(entries, selected) {
    if (!Number.isSafeInteger(selected.start) || !Number.isSafeInteger(selected.end) || selected.start < 1 || selected.end < selected.start) throw Error('请选择有效完整范围')
    const overlap = entries.filter(entry => intersects(entry, selected))
    if (overlap.some(entry => entry.start < selected.start || entry.end > selected.end)) throw Error('范围半覆盖完整映射条目；必须选择完整条目边界')
    let next = selected.start
    for (const entry of overlap) { if (entry.start !== next) throw Error('范围来源不连续'); next = entry.end + 1 }
    if (next !== selected.end + 1) throw Error('范围缺少完整来源')
    return overlap
  }
  function resolve(library, id, turns) {
    const chain = [], seen = new Set(); let cursor = version(library, id)
    while (cursor.parentId !== null) {
      if (seen.has(cursor.id)) throw Error('记忆版本父链成环')
      seen.add(cursor.id); chain.unshift(cursor); cursor = version(library, cursor.parentId)
    }
    if (cursor.id !== 'original' || cursor.type !== 'original') throw Error('记忆父链缺少原文根')
    let entries = rootEntries(turns)
    for (const item of chain) for (const key of item.patches) {
      const patch = unpack(library, key, turns)
      if (!valid(patch, turns)) continue // Projection only. The immutable patch remains in the library and warning is explicit.
      assertBoundary(entries, patch)
      entries = [...entries.filter(entry => !intersects(entry, patch)), ...(patch.kind === 'original' ? rootEntries(turns).slice(patch.start - 1, patch.end) : [patch])].sort((a, b) => a.start - b.start)
    }
    return entries
  }
  const equivalent = (a, b) => a.start === b.start && a.end === b.end && a.kind === b.kind && a.text === b.text && JSON.stringify(a.sources) === JSON.stringify(b.sources) && JSON.stringify(a.provenance || null) === JSON.stringify(b.provenance || null)
  function diff(library, desired, parent) {
    const result = []
    // Split only originals, never summary prose. Replacement may include several full parent entries.
    for (let i = 0; i < desired.length; i++) {
      const entry = desired[i]
      if (parent.some(item => equivalent(item, entry))) continue
      const overlapping = parent.filter(item => intersects(item, entry))
      if (overlapping.some(item => item.start < entry.start || item.end > entry.end)) {
        const first = overlapping[0], last = overlapping.at(-1), grouped = desired.filter(item => item.start >= first.start && item.end <= last.end)
        if (!grouped.length || grouped.some(item => item.kind !== 'original') || grouped[0].start !== first.start || grouped.at(-1).end !== last.end) throw Error('不能拆分父版本总结')
        result.push(pack(library, { start: first.start, end: last.end, sources: grouped.flatMap(item => item.sources), sourceIds: grouped.flatMap(item => item.sourceIds || []), kind: 'original', text: grouped.map(item => item.text).join('\\n\\n') }))
        i += grouped.length - 1
      } else result.push(pack(library, entry))
    }
    return result
  }
  function replace(library, id, selected, replacement, turns) {
    requireEdit(library, id)
    if (warnings(library, turns).some(warning => warning.includes('漂移'))) throw Error('原始来源漂移，旧补丁保留；请先恢复来源再编辑总结')
    const current = resolve(library, id, turns), parent = resolve(library, version(library, id).parentId, turns)
    assertBoundary(current, selected); assertBoundary(parent, selected)
    const desired = [...current.filter(entry => !intersects(entry, selected)), ...replacement].sort((a, b) => a.start - b.start)
    const retained = version(library, id).patches.filter(key => !valid(library.objects[key], turns))
    version(library, id).patches = [...retained, ...diff(library, desired, parent)]
    return library
  }
  function undo(library, id, selected, turns) {
    const parent = resolve(library, version(library, id).parentId, turns), restored = assertBoundary(parent, selected)
    replace(library, id, selected, restored, turns)
    version(library, id).pinned = version(library, id).pinned.filter(pin => !intersects(pin, selected))
    return library
  }
  function create(turns) {
    return { version: 2, revision: 0, refs: { active: 'manual-1' }, rootAnchors: anchors(turns), objects: {}, versions: [{ id: 'original', parentId: null, type: 'original', label: '原始对话', createdAt: 0, patches: [], pinned: [] }, { id: 'manual-1', parentId: 'original', type: 'manual', label: '手动总结 1', createdAt: 0, patches: [], pinned: [] }], warnings: [] }
  }
  function add(library, parentId, label, copy = false) {
    const source = version(library, parentId)
    let id
    do { id = 'manual-' + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)) } while (library.versions.some(item => item.id === id))
    library.versions.push({ id, parentId: copy && source.type !== 'original' ? source.parentId : source.id, type: 'manual', label: String(label || (copy ? '复制 ' : '子版本 ') + source.label), createdAt: Date.now(), patches: copy ? [...source.patches] : [], pinned: [] })
    library.refs.active = id; return id
  }
  function remove(library, id, turns) {
    const target = version(library, id)
    if (target.type === 'original') throw Error('原始对话不可删除')
    if (warnings(library, turns).some(warning => warning.includes('漂移'))) throw Error('来源漂移；无法安全重挂版本，请先恢复原始来源')
    const parent = resolve(library, target.parentId, turns)
    for (const child of library.versions.filter(item => item.parentId === id)) {
      const desired = resolve(library, child.id, turns)
      child.patches = diff(library, desired, parent); child.parentId = target.parentId
    }
    library.versions = library.versions.filter(item => item.id !== id)
    if (library.refs.active === id) library.refs.active = target.parentId
    return library
  }
  function warnings(library, turns) {
    const result = [...(library.warnings || [])]
    if (library.rootAnchors.some((anchor, i) => turns[i]?.source !== anchor.source) || library.versions.some(item => item.patches.some(key => !valid(library.objects[key], turns)))) result.push('原始来源发生漂移：旧总结与来源仍保留，不安全映射未用于请求；请恢复来源或另建快照。')
    return [...new Set(result)]
  }
  function load(state, turns) {
    if (!state) return create(turns)
    validateMemoryVersionState(state)
    if (state.version === 1) {
      if (!Array.isArray(state.summaries)) throw Error('长程记忆状态格式无效')
      const library = create(turns), imported = { id: 'imported-v1', parentId: 'original', type: 'snapshot', label: '导入 v1 快照（旧父版本未知）', createdAt: 0, patches: [], pinned: [] }
      const entries = [...(state.overview ? [{ ...state.overview, kind: 'overview' }] : []), ...state.summaries.map(entry => ({ ...entry, kind: 'summary' }))].sort((a, b) => a.start - b.start)
      let end = 0
      for (const entry of entries) {
        if (!range(entry) || typeof entry.text !== 'string' || entry.start <= end) throw Error('v1 总结来源格式或边界无效')
        imported.patches.push(pack(library, { ...entry, provenance: { imported: 'v1', parentsUnknown: true } })); imported.pinned.push({ start: entry.start, end: entry.end }); end = entry.end
      }
      library.versions.splice(1, 0, imported); library.versions[2].parentId = imported.id
      library.warnings.push('v1 已导入为快照并保留概览；旧父总结不存在，未编造父版本。')
      return library
    }
    const library = clone(state)
    if (library.version !== 2 || !Number.isSafeInteger(library.revision) || library.revision < 0 || !library.refs || typeof library.refs.active !== 'string' || !Array.isArray(library.versions) || !library.objects || Array.isArray(library.objects) || !Array.isArray(library.rootAnchors) || library.rootAnchors.some(anchor => typeof anchor?.source !== 'string') || !Array.isArray(library.warnings) || library.warnings.some(warning => typeof warning !== 'string')) throw Error('v2 记忆版本库格式无效')
    const ids = new Set()
    for (const item of library.versions) {
      if (typeof item.id !== 'string' || ids.has(item.id) || !['original', 'manual', 'snapshot'].includes(item.type) || typeof item.label !== 'string' || !Array.isArray(item.patches) || !Array.isArray(item.pinned) || item.pinned.some(pin => !Number.isSafeInteger(pin.start) || !Number.isSafeInteger(pin.end) || pin.start < 1 || pin.end < pin.start)) throw Error('记忆版本或固定标记无效')
      ids.add(item.id)
      for (const key of item.patches) { if (typeof key !== 'string' || !key.startsWith('meta:')) throw Error('记忆补丁引用无效'); unpack(library, key, turns) }
    }
    const root = version(library, 'original')
    if (root.type !== 'original' || root.parentId !== null || root.patches.length || root.pinned.length || library.versions.filter(item => item.type === 'original').length !== 1) throw Error('原文根不可修改')
    version(library, library.refs.active)
    for (const item of library.versions) resolve(library, item.id, turns)
    return library
  }
  function collect(library) {
    const used = new Set(), pending = library.versions.flatMap(item => item.patches)
    // Iterate rather than recurse even for caller-provided deep provenance graphs.
    while (pending.length) {
      const key = pending.pop()
      if (used.has(key)) continue
      used.add(key)
      const meta = library.objects[key]
      if (!meta || typeof meta !== 'object') continue
      if (meta.body) used.add(meta.body)
      for (const ref of meta.provenance?.entries || []) pending.push(ref)
    }
    library.objects = Object.fromEntries(Object.entries(library.objects).filter(([key]) => used.has(key)))
    return library
  }
  return { clone, create, load, resolve, version, editable, requireEdit, assertBoundary, replace, undo, add, remove, warnings, valid, anchors, collect, pack, diff }
}
function validateMemoryVectorCache(state) {
  const fail = () => { throw Error('向量缓存结构无效') }
  const record = (value, keys) => { if (!value || typeof value !== 'object' || Array.isArray(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value)) || Object.keys(value).some(key => !keys.includes(key))) fail() }
  const identity = value => { record(value, ['id', 'dimensions']); if (typeof value.id !== 'string' || !value.id || !Number.isSafeInteger(value.dimensions) || value.dimensions < 1 || value.dimensions > 100000) fail() }
  const vector = (value, size) => { if (!Array.isArray(value) || value.length !== size || value.some(x => !Number.isFinite(x)) || !value.some(x => x !== 0)) fail() }
  const block = item => { if (typeof item.id !== 'string' || typeof item.source !== 'string' || typeof item.text !== 'string' || !item.text || !Number.isSafeInteger(item.start) || !Number.isSafeInteger(item.end) || item.start < 0 || item.end <= item.start) fail() }
  if (state?.version === 1) {
    record(state, ['version', 'identity', 'items']); identity(state.identity)
    if (!Array.isArray(state.items) || state.items.length > 200000) fail()
    for (const item of state.items) { record(item, ['id', 'source', 'text', 'start', 'end', 'turn', 'vector']); block(item); vector(item.vector, state.identity.dimensions) }
    return true
  }
  record(state, ['version', 'embeddings', 'manifests'])
  if (state.version !== 2) fail()
  for (const table of [state.embeddings, state.manifests]) if (!table || typeof table !== 'object' || Array.isArray(table) || ![Object.prototype, null].includes(Object.getPrototypeOf(table))) fail()
  if (Object.keys(state.embeddings).length > 200000 || Object.keys(state.manifests).length > 10000) fail()
  for (const [key, item] of Object.entries(state.embeddings)) {
    record(item, ['text', 'identity', 'vector']); identity(item.identity)
    if (typeof item.text !== 'string' || key !== 'embedding:' + memoryFingerprint(JSON.stringify([item.identity.id, item.text]))) fail()
    vector(item.vector, item.identity.dimensions)
  }
  let count = 0
  for (const [id, manifest] of Object.entries(state.manifests)) {
    if (!id) fail()
    record(manifest, ['fingerprint', 'identity', 'items', 'progress']); identity(manifest.identity)
    if (typeof manifest.fingerprint !== 'string' || !Array.isArray(manifest.items) || (count += manifest.items.length) > 200000) fail()
    for (const item of manifest.items) {
      record(item, ['id', 'source', 'text', 'start', 'end', 'turn', 'rangeStart', 'rangeEnd', 'sources', 'sourceIds', 'embeddingKey']); block(item)
      if (!Number.isSafeInteger(item.rangeStart) || !Number.isSafeInteger(item.rangeEnd) || item.rangeStart < 1 || item.rangeEnd < item.rangeStart || item.turn !== item.rangeStart || !Array.isArray(item.sources) || item.sources.length !== item.rangeEnd - item.rangeStart + 1 || item.sources.some(x => typeof x !== 'string' || !x) || !Array.isArray(item.sourceIds) || item.sourceIds.some(x => typeof x !== 'string') || item.embeddingKey !== 'embedding:' + memoryFingerprint(JSON.stringify([manifest.identity.id, item.text]))) fail()
      const embedding = state.embeddings[item.embeddingKey]
      if (embedding && (embedding.text !== item.text || embedding.identity.id !== manifest.identity.id || embedding.identity.dimensions !== manifest.identity.dimensions)) fail()
    }
    const progress = manifest.progress
    record(progress, ['total', 'cached', 'pending', 'errors', 'status'])
    for (const key of ['total', 'cached', 'pending']) if (!Number.isSafeInteger(progress[key]) || progress[key] < 0) fail()
    const cached = manifest.items.filter(item => Object.hasOwn(state.embeddings, item.embeddingKey)).length
    if (progress.total !== manifest.items.length || progress.cached !== cached || progress.pending !== progress.total - cached || !Array.isArray(progress.errors) || progress.errors.some(error => typeof error !== 'string') || !['pending', 'running', 'complete', 'cancelled', 'error'].includes(progress.status) || progress.status === 'complete' && progress.pending) fail()
  }
  return true
}
function validateMemoryPointer(state) {
  if (!state || typeof state !== 'object' || Array.isArray(state) || ![Object.prototype, null].includes(Object.getPrototypeOf(state)) || Object.keys(state).some(key => !['format', 'version', 'activeVersionId', 'settings', 'sharedRevision'].includes(key)) || state.format !== 'character-memory-pointer' || state.version !== 1 || typeof state.activeVersionId !== 'string' || !state.activeVersionId.trim() || typeof state.sharedRevision !== 'string' || !state.sharedRevision.trim() || !state.settings) throw Error('共享记忆指针格式无效')
  validateMemoryVersionState({ version: 1, summaries: [], settings: state.settings })
  return true
}
function validateSaveMemory(state) {
  return state?.format === 'character-memory-pointer' ? validateMemoryPointer(state) : validateMemoryVersionState(state)
}

// Immutable objects are never rewritten. An address collision or incompatible source
// root is rejected, rather than guessing how existing branches should project it.
function mergeMemoryVersionLibraries(existing, incoming, newId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)) {
  validateMemoryVersionState(existing); validateMemoryVersionState(incoming)
  if (existing.version !== 2 || incoming.version !== 2 || JSON.stringify(existing.rootAnchors) !== JSON.stringify(incoming.rootAnchors)) throw Error('记忆来源不同，无法安全合并，未导入存档包')
  const state = JSON.parse(JSON.stringify(existing)), idMap = new Map([['original', 'original']]), used = new Map(state.versions.map(item => [item.id, item]))
  for (const [key, value] of Object.entries(incoming.objects)) {
    if (Object.hasOwn(state.objects, key) && JSON.stringify(state.objects[key]) !== JSON.stringify(value)) throw Error('记忆内容地址冲突，无法安全合并')
    Object.defineProperty(state.objects, key, { value: JSON.parse(JSON.stringify(value)), enumerable: true, configurable: true, writable: true })
  }
  const rootAnalysis = incoming.analysis?.original
  if (rootAnalysis !== undefined) {
    if (state.analysis?.original !== undefined && JSON.stringify(state.analysis.original) !== JSON.stringify(rootAnalysis)) throw Error('原文根分析冲突，无法安全合并')
    state.analysis ||= {}; state.analysis.original = JSON.parse(JSON.stringify(rootAnalysis))
  }
  const pending = incoming.versions.filter(item => item.id !== 'original')
  while (pending.length) {
    const at = pending.findIndex(item => idMap.has(item.parentId))
    if (at < 0) throw Error('记忆父链无法安全合并')
    const item = pending.splice(at, 1)[0], next = { ...JSON.parse(JSON.stringify(item)), parentId: idMap.get(item.parentId) }
    const previous = used.get(item.id)
    if (previous && JSON.stringify(previous) !== JSON.stringify(next)) {
      do { next.id = 'imported-' + newId() } while (used.has(next.id) || incoming.versions.some(version => version.id === next.id))
    }
    idMap.set(item.id, next.id)
    if (!used.has(next.id)) { state.versions.push(next); used.set(next.id, next) }
    const analysis = incoming.analysis?.[item.id]
    if (analysis !== undefined) {
      state.analysis ||= {}
      if (Object.hasOwn(state.analysis, next.id) && JSON.stringify(state.analysis[next.id]) !== JSON.stringify(analysis)) throw Error('记忆分析冲突，无法安全合并')
      Object.defineProperty(state.analysis, next.id, { value: JSON.parse(JSON.stringify(analysis)), enumerable: true, configurable: true, writable: true })
    }
  }
  state.revision = Math.max(existing.revision, incoming.revision) + 1
  state.warnings = [...new Set([...existing.warnings, ...incoming.warnings])]
  validateMemoryVersionState(state)
  return { state, idMap: Object.fromEntries(idMap) }
}
export { createMemoryVersionStore, validateMemoryVersionState, validateMemoryVectorCache, validateMemoryPointer, validateSaveMemory, mergeMemoryVersionLibraries }
`;export{r as i,i as n,n as r,a as t};