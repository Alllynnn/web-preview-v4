/**
 * Muchen AI V4 — Conceptual Research-Lab Architecture Blueprint (Act 03)
 * Visual language inspired by frontier AI lab research schematics (Phai Labs style):
 *   Top Row: 3-Stage Evolution Curve | Traditional Labeling | >>> Bridge | Muchen Long-Horizon System
 *   Bottom Row: Full-Width Animated Recursive Closed-Loop Circuit (5 Nodes + Return Telemetry)
 */

const BP_DATA = {
  zh: {
    curveTitle: 'AI 数据工程的三个阶段',
    yAxis: '能力边界',
    xAxis: '可扩展数据与评测信号的演进',
    curveNodes: ['静态标注', '沙盒 / 轨迹', '可验证发现'],
    legend: [
      ['基础静态标注', '公开语料 + 人工清洗标签'],
      ['从交互与轨迹中学习', '可执行沙盒 + 专家轨迹 + 多模态对齐'],
      ['持续验证与能力校准', 'Rubric / Verifier 评测 + 企业现场 FDE']
    ],
    leftTitle: '传统数据外包模式',
    leftSub: '作用于静态一次性需求',
    leftCards: [
      ['众包单次标注', '按量计费、难以承接复杂规则变更'],
      ['主观经验打分', '缺乏可仲裁 Rubric 与回归验证'],
      ['通用公开语料', '缺少真实交互沙盒与物理同步传感'],
      ['交付即告结束', '跨模型迭代难以沉淀复用资产']
    ],
    leftFoot: '静态范式：人工固定规则，上限受限',
    bridgeTop: '工程化跃迁<br/>拓展能力边界',
    bridgeBottom: '从静态交付<br/>到长期数据运营',
    rightTitle: 'Muchen AI 长期数据工程体系',
    rightSub: '作用于复杂 AI 系统的跨代持续演进',
    rightCards: [
      ['长期 AI 数据运营', '跨版本治理任务规范、专家产能与质量 Gate'],
      ['模型能力定义与评测', '真实失败模式拆解 · Benchmark / Rubric / Verifier'],
      ['94 项全栈原创数据资产', 'RL 沙盒 · 语音 · 具身 · 多模态生成与理解', true],
      ['企业数据智能实施 & FDE', '客户独立 VPC · 人工审批 Gate · 结果负责']
    ],
    rightFoot: '演进范式：持续校准、可验证、可复核',
    loopCenter: '长期数据工程与评测闭环',
    loopTop: [
      ['1', '真实世界复杂问题'],
      ['2', '专家与规则定义'],
      ['3', '环境与数据工程'],
      ['4', 'Rubric / Verifier 验证'],
      ['5', '企业现场 FDE 落地']
    ],
    loopBottom: [
      '更新能力边界认知',
      '沉淀版本化数据资产',
      '双人盲测回归审计',
      '捕获真实失败模式',
      '生产反馈持续回流'
    ]
  },
  en: {
    curveTitle: 'Three Stages of AI Data Engineering',
    yAxis: 'Capability Frontier',
    xAxis: 'Evolution of Scalable Data & Eval Signals',
    curveNodes: ['Static Labels', 'Sandboxes / Traces', 'Verifiable Loops'],
    legend: [
      ['Static Crowd Labeling', 'Public corpora + one-off annotation'],
      ['Learning from Interaction', 'Executable sandboxes + expert traces + sync'],
      ['Continuous Verification', 'Auditable rubrics / verifiers + Enterprise FDE']
    ],
    leftTitle: 'Legacy Labeling Vendors',
    leftSub: 'Built for static one-off tasks',
    leftCards: [
      ['One-Off Crowd Labeling', 'Volume-driven; brittle on evolving specs'],
      ['Subjective Scoring', 'No auditable rubrics or regression gates'],
      ['Generic Public Data', 'Lacks executable environments & sensor sync'],
      ['Handoff & Forget', 'Assets decay across model generations']
    ],
    leftFoot: 'Static structure: fixed human specs',
    bridgeTop: 'Engineered Ops<br/>Expand the Frontier',
    bridgeBottom: 'From One-Off Tasks<br/>to Long-Horizon Ops',
    rightTitle: 'Muchen Long-Horizon Data Ops',
    rightSub: 'Built for continuous frontier model evolution',
    rightCards: [
      ['Long-Horizon AI Data Ops', 'Multi-release specs, experts & quality gates'],
      ['Capability & Evaluation', 'Failure modes · Benchmarks / Rubrics / Verifiers'],
      ['94 Curated Full-Stack Assets', 'RL Sandboxes · Voice · Embodied · Multimodal', true],
      ['Enterprise AI & FDE', 'Isolated VPC · Human Gates · Outcome delivery']
    ],
    rightFoot: 'Recursive system: verifiable & auditable',
    loopCenter: 'Recursive Data & Evaluation Loop',
    loopTop: [
      ['1', 'Real-World Complexity'],
      ['2', 'Domain Spec & Framing'],
      ['3', 'Data & Sandbox Build'],
      ['4', 'Rubric / Verifier Audit'],
      ['5', 'Frontline FDE Ship']
    ],
    loopBottom: [
      'Update Frontier Map',
      'Version Asset Ledger',
      'Blind Regression QA',
      'Capture Failure Modes',
      'Production Telemetry'
    ]
  }
};

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function initArchitectureBlueprint(container) {
  if (!container) return { setLang() {} };
  let lang = 'zh';

  function render() {
    const d = BP_DATA[lang] || BP_DATA.zh;

    container.innerHTML = `
      <div class="bp-root">
        <div class="bp-top-grid">
          <!-- COL 1: EVOLUTION CURVE -->
          <div class="bp-panel bp-col-curve">
            <h3 class="bp-panel-title">${esc(d.curveTitle)}</h3>

            <div class="bp-curve-box">
              <svg class="bp-curve-svg" viewBox="0 0 320 198" role="img" aria-label="${esc(d.curveTitle)}">
                <defs>
                  <linearGradient id="bpCurveStroke" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="var(--bp-accent)" stop-opacity="0.32" />
                    <stop offset="55%" stop-color="var(--bp-accent)" stop-opacity="0.88" />
                    <stop offset="100%" stop-color="var(--bp-accent-hi)" stop-opacity="1" />
                  </linearGradient>
                  <radialGradient id="bpNodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="var(--bp-accent-hi)" stop-opacity="0.45" />
                    <stop offset="100%" stop-color="var(--bp-accent)" stop-opacity="0" />
                  </radialGradient>
                </defs>

                <!-- Axes -->
                <line x1="36" y1="162" x2="300" y2="162" class="bp-axis" />
                <line x1="36" y1="162" x2="36" y2="16" class="bp-axis" />
                <polyline points="295,158 301,162 295,166" fill="none" class="bp-axis" />
                <polyline points="32,21 36,15 40,21" fill="none" class="bp-axis" />

                <!-- Axis Titles -->
                <text x="16" y="92" transform="rotate(-90 16 92)" text-anchor="middle" class="bp-axis-lbl">${esc(d.yAxis)}</text>
                <text x="168" y="185" text-anchor="middle" class="bp-axis-lbl">${esc(d.xAxis)}</text>

                <!-- Exponential Frontier Curve -->
                <path id="bpGrowthCurve" d="M 48 152 C 122 149, 206 130, 286 24" fill="none" stroke="url(#bpCurveStroke)" stroke-width="2" stroke-linecap="round" />
                <polyline points="278,24 287,22 286,32" fill="none" stroke="var(--bp-accent-hi)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />

                <!-- Animated traveling pulse along curve -->
                <circle r="3" fill="var(--bp-accent-hi)" class="bp-pulse">
                  <animateMotion dur="4.6s" repeatCount="indefinite" path="M 48 152 C 122 149, 206 130, 286 24" />
                </circle>

                <!-- Node 1 -->
                <circle cx="92" cy="147" r="9.5" class="bp-cnode" />
                <text x="92" y="150.5" text-anchor="middle" class="bp-cnum">1</text>
                <text x="92" y="131" text-anchor="middle" class="bp-clbl">${esc(d.curveNodes[0])}</text>

                <!-- Node 2 -->
                <circle cx="170" cy="128" r="9.5" class="bp-cnode" />
                <text x="170" y="131.5" text-anchor="middle" class="bp-cnum">2</text>
                <text x="208" y="144" text-anchor="middle" class="bp-clbl">${esc(d.curveNodes[1])}</text>

                <!-- Node 3 (Glowing Frontier) -->
                <circle cx="246" cy="70" r="24" fill="url(#bpNodeGlow)" />
                <circle cx="246" cy="70" r="11" class="bp-cnode is-hi" />
                <text x="246" y="73.5" text-anchor="middle" class="bp-cnum is-hi">3</text>
                <text x="200" y="68" text-anchor="end" class="bp-clbl is-hi">${esc(d.curveNodes[2])}</text>
              </svg>
            </div>

            <div class="bp-legend">
              ${d.legend.map(([t, s], idx) => `
                <div class="bp-legend-row${idx === 2 ? ' is-hi' : ''}">
                  <span class="bp-legend-dash"></span>
                  <div>
                    <div class="bp-legend-title">${esc(t)}</div>
                    <div class="bp-legend-sub">${esc(s)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- COL 2: LEGACY STATIC PARADIGM -->
          <div class="bp-panel bp-col-legacy">
            <div class="bp-col-head">
              <h3 class="bp-panel-title">${esc(d.leftTitle)}</h3>
              <p class="bp-panel-sub">${esc(d.leftSub)}</p>
            </div>

            <div class="bp-spine-list">
              ${d.leftCards.map(([title, sub]) => `
                <div class="bp-spine-item">
                  <span class="bp-spine-dot" aria-hidden="true"></span>
                  <div class="bp-node-card">
                    <div class="bp-node-copy">
                      <div class="bp-node-title">${esc(title)}</div>
                      <div class="bp-node-sub">${esc(sub)}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="bp-col-foot">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
              <span>${esc(d.leftFoot)}</span>
            </div>
          </div>

          <!-- CENTER LUMINOUS TRIPLE-CHEVRON BRIDGE -->
          <div class="bp-bridge" aria-hidden="true">
            <div class="bp-bridge-cap">${d.bridgeTop}</div>
            <svg class="bp-chevron-svg" viewBox="0 0 76 116">
              <polyline points="12,12 40,58 12,104" fill="none" class="bp-chev bp-chev-1" />
              <polyline points="28,12 56,58 28,104" fill="none" class="bp-chev bp-chev-2" />
              <polyline points="44,12 72,58 44,104" fill="none" class="bp-chev bp-chev-3" />
              <circle cx="38" cy="58" r="2.8" class="bp-chev-dot" />
            </svg>
            <div class="bp-bridge-cap">${d.bridgeBottom}</div>
          </div>

          <!-- COL 3: MUCHEN LONG-HORIZON SYSTEM (HIGHLIGHTED) -->
          <div class="bp-panel bp-col-muchen is-featured">
            <div class="bp-col-head">
              <h3 class="bp-panel-title">${esc(d.rightTitle)}</h3>
              <p class="bp-panel-sub">${esc(d.rightSub)}</p>
            </div>

            <div class="bp-spine-list is-featured">
              ${d.rightCards.map(([title, sub, checked]) => `
                <div class="bp-spine-item">
                  <span class="bp-spine-dot is-hi" aria-hidden="true"></span>
                  <div class="bp-node-card is-featured${checked ? ' is-verified' : ''}">
                    <div class="bp-node-copy">
                      <div class="bp-node-title">${esc(title)}</div>
                      <div class="bp-node-sub">${esc(sub)}</div>
                    </div>
                    ${checked ? `<span class="bp-check" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="bp-col-foot is-featured">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
              <span>${esc(d.rightFoot)}</span>
            </div>
          </div>
        </div>

        <!-- BOTTOM FULL-WIDTH RECURSIVE CLOSED LOOP -->
        <div class="bp-panel bp-loop-panel">
          <div class="bp-loop-canvas">
            <!-- Continuous Dashed Rounded-Rectangle Circuit + Orbiting Light Packets -->
            <svg class="bp-loop-svg" viewBox="0 0 1120 154" preserveAspectRatio="none" aria-hidden="true">
              <path id="bpLoopPath" d="M 48 34 L 1072 34 Q 1094 34 1094 56 L 1094 114 Q 1094 136 1072 136 L 48 136 Q 26 136 26 114 L 26 56 Q 26 34 48 34 Z"
                fill="none" class="bp-loop-dash" />
              <circle r="3.4" class="bp-loop-orb">
                <animateMotion dur="13s" repeatCount="indefinite" path="M 48 34 L 1072 34 Q 1094 34 1094 56 L 1094 114 Q 1094 136 1072 136 L 48 136 Q 26 136 26 114 L 26 56 Q 26 34 48 34 Z" />
              </circle>
              <circle r="2.6" class="bp-loop-orb is-dim">
                <animateMotion dur="13s" begin="-6.5s" repeatCount="indefinite" path="M 48 34 L 1072 34 Q 1094 34 1094 56 L 1094 114 Q 1094 136 1072 136 L 48 136 Q 26 136 26 114 L 26 56 Q 26 34 48 34 Z" />
              </circle>
            </svg>

            <!-- Top Row: 5 Numbered Stage Nodes -->
            <div class="bp-loop-nodes">
              ${d.loopTop.map(([num, label], idx) => `
                <div class="bp-loop-step${idx === 4 ? ' is-final' : ''}">
                  <div class="bp-step-circle">${esc(num)}</div>
                  <div class="bp-step-label">${esc(label)}</div>
                </div>
              `).join('')}
            </div>

            <!-- Center Title -->
            <div class="bp-loop-center">${esc(d.loopCenter)}</div>

            <!-- Bottom Return Flow Labels -->
            <div class="bp-loop-returns">
              ${d.loopBottom.map((txt) => `<span>${esc(txt)}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render();

  return {
    setLang(l) {
      lang = l === 'en' ? 'en' : 'zh';
      render();
    }
  };
}
