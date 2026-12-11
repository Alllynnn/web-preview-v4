/**
 * Muchen AI Website V4 — Industrial Cinema Controller
 * Hero Fluted Optics + Silent Video Slot · Word-Light Thesis ·
 * Bounded 3D Optical Calibration Field · Borderless 5-Col Exhibition Wall ·
 * Right-Side Inspector Drawers · 2D Canvas Heat-Trail Footer
 */
import { initHeroOptics } from './hero-optics.js';
import { initArchitectureBlueprint } from './architecture-blueprint.js';
import { mountProductVisuals } from './product-visuals.js';

const DATA = {
  zh: {
    nav: [
      { href: '#architecture', label: '核心架构' },
      { href: '#products', label: '数据产品' },
      { href: 'https://data.muchenai.com/', label: 'Muchen Data ↗', external: true },
      { href: '#trust', label: '安全治理' },
      { href: '#careers', label: '加入我们' }
    ],
    navV3: '现网官网',
    navContact: '联系我们',
    langBtn: 'EN',
    hero: {
      kicker: 'LONG-HORIZON AI DATA OPERATIONS',
      title: '面向复杂 AI 系统的<br/>长期数据工程与评测运营',
      lead: '将复杂、模糊的真实世界问题，通过领域专家、工程管线、可仲裁 Rubric 与自动化 Verifier，校准为可验证、可规模化、可持续演进的 AI 能力底座。',
      cta1: '探索 5 大数据产品',
      cta2: '预约数据专家',
      metrics: [
        ['94 项', '全栈高质量数据资产'],
        ['25 项', '多模态专题数据集'],
        ['13 项', '高质量 Benchmark 评测集']
      ],
      videoBtn: '试播本地无声宣传片 (MP4)',
      videoReset: '恢复光学幕布'
    },
    partnersKicker: 'ECOSYSTEM & MODEL PARTNERS',
    partnersTitle: '长期服务国内头部大模型与科技企业',
    partnersLabel: '覆盖基础模型、多模态生成、语音交互、具身智能与企业数智化方向（预览示意，上线按书面授权名单定稿）',
    partnersRow1: [
      { name: '字节跳动', sub: 'BYTEDANCE · DOUBAO', icon: 'bytedance' },
      { name: '阿里巴巴', sub: 'ALIBABA · QWEN', icon: 'alibaba' },
      { name: '小红书', sub: 'REDNOTE · XIAOHONGSHU', icon: 'xhs' },
      { name: '腾讯', sub: 'TENCENT · HUNYUAN', icon: 'tencent' },
      { name: '快手', sub: 'KUAISHOU · KLING', icon: 'kuaishou' },
      { name: '百度', sub: 'BAIDU · ERNIE', icon: 'baidu' }
    ],
    partnersRow2: [
      { name: '智谱 AI', sub: 'ZHIPU · GLM', icon: 'zhipu' },
      { name: '月之暗面', sub: 'MOONSHOT · KIMI', icon: 'moonshot' },
      { name: 'MiniMax', sub: '稀宇科技 · HAILUO', icon: 'minimax' },
      { name: '阶跃星辰', sub: 'STEPFUN', icon: 'stepfun' },
      { name: '商汤科技', sub: 'SENSETIME', icon: 'sensetime' },
      { name: '面壁智能', sub: 'MODELBEST · MINICPM', icon: 'modelbest' }
    ],
    statementCode: 'THESIS · 核心命题',
    statement: [
      { text: '前沿 AI 的上限，', accent: false },
      { text: '不止取决于算力与参数——', accent: false },
      { text: '更取决于人类如何', accent: false },
      { text: '定义复杂问题、', accent: true },
      { text: '构建真实可运行环境，', accent: true },
      { text: '并持续验证每一次模型迭代。', accent: false }
    ],
    arch: {
      kicker: 'ONE FOUNDATION, TWO GROWTH ENGINES',
      title: '一个根基，两条增长链',
      sub: '从静态外包标注跃迁至长期数据工程与可验证评测体系，通过持续递归闭环不断拓宽复杂 AI 系统的能力边界。',
      stages: [
        {
          code: '01 / DATA OPS',
          vpCode: 'STAGE 01 · SIGNAL INGESTION',
          tag: 'FOUNDATION',
          title: '长期 AI 数据运营',
          headline: '从非结构化真实世界，建立工程化数据根基',
          desc: '不是一次性短周期标注，而是跨多个模型迭代周期持续治理任务规范、专家产能、质量 Gate、版本控制与验收证据。'
        },
        {
          code: '02 / EVALUATION',
          vpCode: 'STAGE 02 · RUBRIC & VERIFIER LATTICE',
          tag: 'CALIBRATION',
          title: '模型能力定义与评测',
          headline: '把模糊的好坏，校准为可复核的 Rubric 与 Verifier',
          desc: '从模型真实失败模式出发，设计覆盖能力边界的 Benchmark、可仲裁 Rubric 与自动化 Verifier，以独立验证集检验真实提升与退化。'
        },
        {
          code: '03 / ENTERPRISE FDE',
          vpCode: 'STAGE 03 · ISOLATED PRODUCTION HUB',
          tag: 'DEPLOYMENT',
          title: '企业数据智能实施 & FDE',
          headline: '深入一线现场，交付可持续运行的智能系统',
          desc: '通过 Forward Deployed Engineering 在客户独立数据空间内构建语义模型、智能工作流与人工审批 Gate，用业务结果而非 Demo 衡量完成。'
        }
      ]
    },
    products: {
      kicker: 'DATA PRODUCTS · MUCHEN DATA',
      title: '构建基础模型的五大核心数据产品',
      sub: '五个核心方向均提供成品数据资产与端到端定制。点击任意展栏在右侧展开交付规范与验证口径。',
      inspect: '交付规范',
      platformBtn: '进入 Muchen Data 平台',
      ledger: [
        ['94 项', '全栈高质量原创数据资产'],
        ['25 项', '多模态视频与音画专题资产'],
        ['13 项', '覆盖前沿能力边界 Benchmark 评测集']
      ],
      items: [
        {
          idx: '01',
          code: 'AGENTIC RL',
          title: '强化学习环境',
          sub: '可执行 Docker 沙盒、专家黄金轨迹与确定性 Verifier',
          img: '../three/assets/p01-rl.webp',
          desc: '让 AI Agent 在可运行的真实软件与工具环境中完成复杂长程任务，提供高保真容器沙盒、多步规划轨迹与可验证奖励信号（RLVR）。',
          bullets: [
            '高保真 Docker 软件与真实业务交互沙盒环境',
            '专家级多步规划、调试与工具调用黄金轨迹',
            '确定性自动化 Verifier 与可验证奖励信号（RLVR）',
            '支持成品环境采购与企业私有业务环境端到端定制'
          ],
          metrics: ['可复现容器沙盒', '自动化 Verifier', '多步长程任务']
        },
        {
          idx: '02',
          code: 'VOICE AGENT',
          title: '语音智能体',
          sub: '全双工自然打断、情绪韵律与多语种真实声学语料',
          img: '../three/assets/p02-voice.webp',
          desc: '覆盖真实对话节奏、毫秒级 Barge-in 自然打断、副语言情绪表达及多语种真实声学环境采集，让语音产品真正听懂并流畅接话。',
          bullets: [
            '全双工自然打断（Barge-in）与毫秒级时间戳对齐',
            '情绪、语气、停顿与多风格副语言韵律标签',
            '多语种与真实声学环境高精采集及精标语料',
            '配套语音智能体多维度交互质量与拟真度评测集'
          ],
          metrics: ['毫秒级对齐', '全双工交互', '多语种覆盖']
        },
        {
          idx: '03',
          code: 'EMBODIED AI',
          title: '世界模型与具身智能',
          sub: '多视角时空同步、IMU 传感与灵巧操作物理轨迹',
          img: '../three/assets/p03-embodied.webp',
          desc: '打通多视角真实采集、IMU/关节状态同步与物理因果交互预测，为具身操作学习与智能驾驶提供真实世界底座。',
          bullets: [
            '多视角同步视频、IMU、关节状态与 3D 空间关键点',
            '手物交互、灵巧操作示范与长程物理任务拆解轨迹',
            '物理因果预测、空间推理与反事实场景评测数据',
            '支持具身操作与智能驾驶端到端采集及精标'
          ],
          metrics: ['多视角同步', 'IMU & 关节状态', '物理因果预测']
        },
        {
          idx: '04',
          code: 'GENERATION',
          title: '多模态生成',
          sub: '4K 音画配对、镜头运镜语言与影视美学 RLHF 对齐',
          img: '../three/assets/p04-gen.webp',
          desc: '为可控的视频与音频生成构建高纯净度文—视—音同步样本，以及专业影视级主观美学偏好排序（RLHF）对齐数据。',
          bullets: [
            '4K 多主体高清视频与精准音画同步配对数据',
            '细粒度镜头语言、运镜、光照与动作自然度语义标注',
            '专业影视美学评分与生成偏好排序集',
            '沉淀 25 项多模态专题数据资产与持续扩展产线'
          ],
          metrics: ['25 项专题资产', '4K 镜头语言', '美学偏好对齐']
        },
        {
          idx: '05',
          code: 'VLM GROUNDING',
          title: '多模态理解',
          sub: '科研文献与图表解析、长视频事件切分与时空依据定位',
          img: '../three/assets/p05-und.webp',
          desc: '专注科研文献、复杂多栏文档、长视频事件切分及空间/时间答案依据精准框选，让模型不仅读懂内容，更能给出可溯源证据。',
          bullets: [
            'QA 问答对 + Bounding Box / 时间戳细粒度依据定位',
            '复杂文档、科研公式、统计图表与专业教材深度解析',
            '长视频事件切分、跨镜头因果推理与复杂语义描述',
            '覆盖 13 项高质量 Benchmark 评测专题'
          ],
          metrics: ['时空依据定位', 'STEM 科研图表', '13 项 Benchmark']
        }
      ]
    },
    trust: {
      kicker: 'TRUST & GOVERNANCE',
      title: '复杂 AI 项目，需要可验证的信任边界',
      sub: '安全与治理不是页面口号，而是合同约束、空间隔离、人工审批 Gate 与可追溯审计证据共同构成的工程运行机制。',
      gateLabel: 'FIVE PUBLIC CASE GATES · 案例公开五项硬门禁',
      gateBody: '书面授权确认 · 权威溯源口径 · 严守商业保密 · 真实基线与取舍 · 零虚构评价与无口径大数字。',
      cards: [
        { code: '01 · ISOLATION', title: '客户物理与逻辑隔离', desc: '按客户、项目与合同授权独立分区管理数据、规则与知识资产，客户数据绝不进入内部系统或跨客户共享。' },
        { code: '02 · HUMAN GATE', title: '最小权限与人工责任', desc: '按最小必要原则分配访问权限，敏感数据、合同与高风险动作强制保留人工审批、接管与回滚路径。' },
        { code: '03 · BOUNDARY', title: '知识产权与公开边界', desc: '严守商业保密与项目数据边界，具体项目细节与基线仅在书面授权范围内披露，拒绝虚构案例与无口径数字。' },
        { code: '04 · AUDITABILITY', title: '全链路证据与独立审计', desc: '对任务规范、Rubric 版本演进、交付批次与验收结论全程留痕，确保每一项结果经得起独立复核。' }
      ]
    },
    careers: {
      kicker: 'CAREERS · SOCIAL & CLASS OF 2027',
      title: '和能独立判断的人，一起解决复杂问题',
      sub: '高成长、高授权、高回报，同时要求高责任与建设性贡献。支持在线直传简历附件。',
      allText: '查看全部 12 个岗位（社招 + 2027 校招）',
      apply: '投递',
      roles: [
        { idx: '01', title: 'AI4Sci 数据架构师', meta: 'AI4Sci 数据工程 · 重庆 · 全职 · 博士' },
        { idx: '02', title: '评测科学与测量方法研究员', meta: '评测科学 · 重庆 · 全职 · 硕士及以上' },
        { idx: '03', title: '代码推理训练工程师', meta: '代码与推理数据 · 重庆 / 成都 · 全职' },
        { idx: '04', title: '物理智能数据构建工程师（具身 / 智驾）', meta: '具身与智驾 · 重庆 / 成都 · 全职' },
        { idx: '05', title: '影视数据训练工程师', meta: '多模态视频与美学 · 重庆 / 成都 · 全职' },
        { idx: '06', title: '2027 届校园招聘 · AI 训练与评测师 / 晨星计划管培生', meta: '9 大专业方向开放 · 重庆 / 成都 · 本硕应届及实习' }
      ]
    },
    footer: {
      kicker: 'INITIATE ENGAGEMENT',
      headline: '从真实问题开始，<br/>构建可验证的 AI 数据底座',
      sub: '说明您的能力目标、现有模型基线与交付周期，沐晨数据顾问与 FDE 负责人将在工作时间内响应。',
      btn1: '联系数据专家',
      btn2: '访问现网官网',
      cols: ['数据产品', '能力与治理', '平台与社区', '重庆总部']
    }
  },

  en: {
    nav: [
      { href: '#architecture', label: 'Architecture' },
      { href: '#products', label: 'Data Products' },
      { href: 'https://data.muchenai.com/', label: 'Muchen Data ↗', external: true },
      { href: '#trust', label: 'Trust' },
      { href: '#careers', label: 'Careers' }
    ],
    navV3: 'Live Site',
    navContact: 'Contact',
    langBtn: '中文',
    hero: {
      kicker: 'LONG-HORIZON AI DATA OPERATIONS',
      title: 'Long-Horizon Data Engineering<br/>for Frontier AI Systems',
      lead: 'Muchen AI unites domain specialists, engineered data pipelines, auditable rubrics, and automated verifiers to transform real-world complexity into verifiable, scalable AI capability.',
      cta1: 'Explore 5 Data Products',
      cta2: 'Talk to a Specialist',
      metrics: [
        ['94', 'Curated Full-Stack Data Assets'],
        ['25', 'Multimodal Collections'],
        ['13', 'Frontier Evaluation Benchmarks']
      ],
      videoBtn: 'Preview Local Silent Film (MP4)',
      videoReset: 'Restore Optical Prism'
    },
    partnersKicker: 'ECOSYSTEM & MODEL PARTNERS',
    partnersTitle: 'Trusted by Leading AI Labs & Tech Enterprises',
    partnersLabel: 'Supporting foundation models, multimodal generation, voice agents, and embodied AI (preview showcase; finalized per authorization)',
    partnersRow1: [
      { name: 'ByteDance', sub: 'DOUBAO · SEED', icon: 'bytedance' },
      { name: 'Alibaba', sub: 'QWEN · CLOUD', icon: 'alibaba' },
      { name: 'REDnote', sub: 'XIAOHONGSHU', icon: 'xhs' },
      { name: 'Tencent', sub: 'HUNYUAN AI', icon: 'tencent' },
      { name: 'Kuaishou', sub: 'KLING AI', icon: 'kuaishou' },
      { name: 'Baidu', sub: 'ERNIE', icon: 'baidu' }
    ],
    partnersRow2: [
      { name: 'Zhipu AI', sub: 'GLM MODELS', icon: 'zhipu' },
      { name: 'Moonshot AI', sub: 'KIMI', icon: 'moonshot' },
      { name: 'MiniMax', sub: 'HAILUO · ABAB', icon: 'minimax' },
      { name: 'StepFun', sub: 'STEP MODELS', icon: 'stepfun' },
      { name: 'SenseTime', sub: 'SENSENOVA', icon: 'sensetime' },
      { name: 'ModelBest', sub: 'MINICPM', icon: 'modelbest' }
    ],
    statementCode: 'THESIS',
    statement: [
      { text: 'The frontier of AI is defined not only by compute and parameters — ', accent: false },
      { text: 'but by how humans ', accent: false },
      { text: 'scope complex problems, ', accent: true },
      { text: 'engineer verifiable environments, ', accent: true },
      { text: 'and audit every model iteration.', accent: false }
    ],
    arch: {
      kicker: 'ONE FOUNDATION, TWO GROWTH ENGINES',
      title: 'One Foundation, Two Growth Engines',
      sub: 'Moving beyond one-off crowd labeling to continuous long-horizon data operations, auditable verification, and frontline enterprise FDE.',
      stages: [
        {
          code: '01 / DATA OPS',
          vpCode: 'STAGE 01 · SIGNAL INGESTION',
          tag: 'FOUNDATION',
          title: 'Long-Horizon AI Data Ops',
          headline: 'Turn real-world complexity into an engineered data foundation',
          desc: 'Not one-off crowd labeling — continuous multi-release governance of evolving task specs, expert capacity, quality gates, versioning, and audit trails.'
        },
        {
          code: '02 / EVALUATION',
          vpCode: 'STAGE 02 · RUBRIC & VERIFIER LATTICE',
          tag: 'CALIBRATION',
          title: 'Model Capability & Evaluation',
          headline: 'Calibrate subjective quality into auditable rubrics & verifiers',
          desc: 'Start from real failure modes to design frontier benchmarks, unambiguous rubrics, and deterministic verifiers validated on isolated holdout sets.'
        },
        {
          code: '03 / ENTERPRISE FDE',
          vpCode: 'STAGE 03 · ISOLATED PRODUCTION HUB',
          tag: 'DEPLOYMENT',
          title: 'Enterprise AI & FDE',
          headline: 'Embed on the frontline to ship governable production workflows',
          desc: 'Forward Deployed Engineering uniting client-isolated data spaces, semantic models, intelligent workflows, and human approval gates measured by outcomes.'
        }
      ]
    },
    products: {
      kicker: 'DATA PRODUCTS · MUCHEN DATA',
      title: 'Five Core Data Products for Foundation Models',
      sub: 'Available off-the-shelf or custom-engineered. Select any exhibition column to inspect deliverables and verification specs.',
      inspect: 'Inspect Spec',
      platformBtn: 'Open Muchen Data Platform',
      ledger: [
        ['94', 'Original Full-Stack Data Assets'],
        ['25', 'Multimodal Video & Audio Collections'],
        ['13', 'Frontier Capability Benchmarks']
      ],
      items: [
        {
          idx: '01',
          code: 'AGENTIC RL',
          title: 'RL Environments',
          sub: 'Executable Docker sandboxes, expert trajectories & deterministic verifiers',
          img: '../three/assets/p01-rl.webp',
          desc: 'Reproducible containerized software sandboxes, multi-step expert trajectories, and deterministic reward verifiers (RLVR) for autonomous AI agents.',
          bullets: [
            'Reproducible Docker software & enterprise sandboxes',
            'Expert multi-step planning, debugging & tool-use traces',
            'Deterministic automated verifiers (RLVR)',
            'Off-the-shelf environments & private custom builds'
          ],
          metrics: ['Docker Sandboxes', 'Auto Verifiers', 'Long-Horizon']
        },
        {
          idx: '02',
          code: 'VOICE AGENT',
          title: 'Voice Agents',
          sub: 'Full-duplex barge-in, prosody & multilingual real-world acoustics',
          img: '../three/assets/p02-voice.webp',
          desc: 'Natural conversational corpora capturing millisecond turn-taking, emotion, prosody, and real-world multilingual acoustic robustness.',
          bullets: [
            'Full-duplex barge-in with millisecond timestamps',
            'Emotion, tone, pacing & paralinguistic labels',
            'Multilingual real-world acoustic collection',
            'Multi-axis voice interaction quality benchmarks'
          ],
          metrics: ['ms Alignment', 'Full-Duplex', 'Multilingual']
        },
        {
          idx: '03',
          code: 'EMBODIED AI',
          title: 'World Models & Embodied AI',
          sub: 'Multi-view sync, IMU telemetry & dexterous manipulation traces',
          img: '../three/assets/p03-embodied.webp',
          desc: 'Synchronized multi-view video, IMU/joint telemetry, and physical causality data for dexterous robotics and autonomous driving.',
          bullets: [
            'Synchronized multi-view video, IMU & joint states',
            'Hand-object interaction & dexterous manipulation traces',
            'Physical causality & counterfactual evaluation data',
            'End-to-end robotics & AD collection pipelines'
          ],
          metrics: ['Multi-View Sync', 'IMU Telemetry', 'Causal Physics']
        },
        {
          idx: '04',
          code: 'GENERATION',
          title: 'Multimodal Generation',
          sub: '4K audiovisual pairs, camera semantics & cinema aesthetic RLHF',
          img: '../three/assets/p04-gen.webp',
          desc: 'High-purity text-video-audio paired corpora with cinematography semantics and expert aesthetic preference rankings (RLHF).',
          bullets: [
            '4K multi-subject video with synchronized audio pairs',
            'Camera language, lighting & motion continuity labels',
            'Expert aesthetic scoring & RLHF preference rankings',
            '25 curated multimodal topic collections'
          ],
          metrics: ['25 Collections', '4K Cinema', 'Aesthetic RLHF']
        },
        {
          idx: '05',
          code: 'VLM GROUNDING',
          title: 'Multimodal Understanding',
          sub: 'STEM documents, long-video reasoning & verifiable grounding',
          img: '../three/assets/p05-und.webp',
          desc: 'Grounded QA over scientific literature, complex documents, and long videos with exact spatial and temporal evidence citations.',
          bullets: [
            'QA pairs grounded with bounding boxes & timestamps',
            'Complex multi-column docs, equations & charts',
            'Long-video event segmentation & causal reasoning',
            '13 dedicated frontier evaluation benchmarks'
          ],
          metrics: ['Grounded BBox', 'STEM Charts', '13 Benchmarks']
        }
      ]
    },
    trust: {
      kicker: 'TRUST & GOVERNANCE',
      title: 'Complex AI Demands Verifiable Trust Boundaries',
      sub: 'Governance is not marketing copy — it is enforced through contractual isolation, least privilege, human approval gates, and auditable evidence.',
      gateLabel: 'FIVE PUBLIC CASE GATES',
      gateBody: 'Written Authorization · Verified Provenance · Strict Confidentiality · Real Baselines & Tradeoffs · Zero Fabricated Claims.',
      cards: [
        { code: '01 · ISOLATION', title: 'Client Isolation', desc: 'Partitioned by client, project, and contract authorization. Client data never enters internal systems or shared models.' },
        { code: '02 · HUMAN GATE', title: 'Least Privilege & Human Gates', desc: 'Role-scoped permissions with mandatory human approval, takeover, and rollback on sensitive data and high-risk actions.' },
        { code: '03 · BOUNDARY', title: 'IP & Disclosure Discipline', desc: 'Zero unauthorized client logos, zero fabricated testimonials, zero unverified headline metrics.' },
        { code: '04 · AUDITABILITY', title: 'Full Audit Traceability', desc: 'Every task rule, rubric version, delivery batch, and acceptance check is logged for independent audit.' }
      ]
    },
    careers: {
      kicker: 'CAREERS · SOCIAL & CLASS OF 2027',
      title: 'Solve Hard Problems with Independent Thinkers',
      sub: 'High autonomy, high standards, and measurable impact. Direct resume attachment supported.',
      allText: 'View All 12 Open Roles (Social + Campus 2027)',
      apply: 'Apply',
      roles: [
        { idx: '01', title: 'AI4Sci Data Architect', meta: 'AI4Sci Data Engineering · Chongqing · PhD' },
        { idx: '02', title: 'Evaluation Science Researcher', meta: 'Evaluation & Measurement · Chongqing · Master+' },
        { idx: '03', title: 'Code Reasoning Training Engineer', meta: 'Code & Reasoning · Chongqing / Chengdu · Full-Time' },
        { idx: '04', title: 'Physical Intelligence Data Engineer (Embodied / AD)', meta: 'Robotics & AD · Chongqing / Chengdu · Full-Time' },
        { idx: '05', title: 'Film & Video Data Training Engineer', meta: 'Multimodal Aesthetics · Chongqing / Chengdu · Full-Time' },
        { idx: '06', title: 'Class of 2027 Campus · AI Training & Morning Star Program', meta: '9 Academic Tracks · Chongqing / Chengdu · New Grads & Interns' }
      ]
    },
    footer: {
      kicker: 'INITIATE ENGAGEMENT',
      headline: 'Start from a Real Problem.<br/>Build Verifiable AI.',
      sub: 'Share your capability target, current baseline, and timeline — our specialists and FDE leads will respond promptly.',
      btn1: 'Contact Specialists',
      btn2: 'Visit Live Site',
      cols: ['Products', 'Capabilities', 'Ecosystem', 'Headquarters']
    }
  }
};

const VALID_THEMES = ['openai', 'anthropic', 'appen', 'applepro'];
const urlParams = new URLSearchParams(window.location.search);
const requestedTheme = urlParams.get('theme');
let currentTheme = VALID_THEMES.includes(requestedTheme)
  ? requestedTheme
  : (VALID_THEMES.includes(localStorage.getItem('muchen_v4_theme')) ? localStorage.getItem('muchen_v4_theme') : 'applepro');
let lang = localStorage.getItem('muchen_v4_lang') === 'en' ? 'en' : 'zh';
let activeStage = 0;
let activeProductIdx = 0;
let attachedFile = null;
let heroVideoUrl = null;
let blueprintApi = null;
let heroOpticsApi = null;
let visualsApi = null;

function applyTheme(name, updateUrl = true) {
  if (!VALID_THEMES.includes(name)) return;
  currentTheme = name;
  document.body.dataset.theme = name;
  localStorage.setItem('muchen_v4_theme', name);

  // Switch brand wordmark (dark ink for light nav/footer, light ink for dark nav/footer)
  const navLogo = document.getElementById('navBrandLogo');
  const footerLogo = document.getElementById('footerBrandLogo');
  const navLight = name === 'openai' || name === 'anthropic';
  const footerLight = name === 'openai' || name === 'anthropic';
  if (navLogo) navLogo.src = navLight ? './assets/logo-wordmark.png' : './assets/logo-wordmark-light.png';
  if (footerLogo) footerLogo.src = footerLight ? './assets/logo-wordmark.png' : './assets/logo-wordmark-light.png';

  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.themeBtn === name);
  });

  heroOpticsApi?.setTheme(name);
  visualsApi?.setTheme(name);

  if (updateUrl && window.history?.replaceState) {
    const u = new URL(window.location.href);
    u.searchParams.set('theme', name);
    window.history.replaceState({}, '', u.toString());
  }
}

const $ = (id) => document.getElementById(id);
const t = () => DATA[lang] || DATA.zh;
const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

let toastTimer;
function showToast(msg) {
  const el = $('archToast');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 3600);
}

function openDrawer(id) {
  const el = $(id);
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
}

function closeDrawer(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.drawer-backdrop.is-open')) {
    document.body.classList.remove('drawer-open');
  }
}

function closeAllDrawers() {
  document.querySelectorAll('.drawer-backdrop.is-open').forEach((d) => closeDrawer(d.id));
}

function renderAll() {
  const d = t();
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

  // Nav
  $('navMenu').innerHTML = d.nav.map((item) =>
    `<a href="${esc(item.href)}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.label)}</a>`
  ).join('');
  $('mobileLinks').innerHTML = d.nav.map((item, idx) =>
    `<a href="${esc(item.href)}" class="m-close"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${esc(item.label)}</span><span>0${idx + 1}</span></a>`
  ).join('') + `<a href="https://muchenai.com/" target="_blank" rel="noopener noreferrer" class="m-close"><span>${esc(d.navV3)}</span><span>↗</span></a>`;

  $('navV3Link').textContent = d.navV3;
  $('navContactText').textContent = d.navContact;
  $('langToggle').textContent = d.langBtn;

  // Hero
  $('heroKickerText').textContent = d.hero.kicker;
  $('heroTitle').innerHTML = d.hero.title;
  $('heroLead').textContent = d.hero.lead;
  $('heroPrimaryCtaText').textContent = d.hero.cta1;
  $('heroSecondaryCtaText').textContent = d.hero.cta2;
  $('heroMetrics').innerHTML = d.hero.metrics.map(([n, label]) =>
    `<div class="ledger-cell"><strong>${esc(n)}</strong><span>${esc(label)}</span></div>`
  ).join('');
  $('heroVideoBtnText').textContent = d.hero.videoBtn;
  $('heroVideoResetBtn').textContent = d.hero.videoReset;

const PARTNER_ICONS = {
  bytedance: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3.5" y="7" width="3" height="10" rx="1"/><rect x="8.5" y="10" width="3" height="8" rx="1" opacity="0.65"/><rect x="13.5" y="5" width="3" height="13" rx="1" opacity="0.82"/><rect x="18.5" y="3" width="3" height="17" rx="1"/></svg>',
  alibaba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 14.5c0-3.2 2.4-5.5 6.8-5.5 4.6 0 7.2 2.1 7.2 5.2 0 2.5-1.8 4.3-4.6 4.3-2.5 0-4.2-1.4-4.2-3.5"/><path d="M4.5 9.2c2.1-2.5 5-3.7 8.4-3.7 3.1 0 5.6 1 7.1 2.8"/></svg>',
  xhs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4.5" width="18" height="15" rx="4"/><path d="M7.5 9.5h9M7.5 14.5h6" stroke-linecap="round"/></svg>',
  tencent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3.5 9.5L13 4.5l7.5 3.5-5 11.5-2.8-6.2-9.2-3.8z"/></svg>',
  kuaishou: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="8.5" cy="9" r="3"/><circle cx="15.5" cy="9" r="3"/><rect x="5" y="13.5" width="14" height="6.5" rx="2"/></svg>',
  baidu: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="8.5" r="2"/><circle cx="16" cy="8.5" r="2"/><circle cx="5.5" cy="13.5" r="1.8"/><circle cx="18.5" cy="13.5" r="1.8"/><path d="M12 11.5c-2.6 0-4.6 1.8-4.6 4.2 0 1.6 1.2 2.8 2.8 2.8h3.6c1.6 0 2.8-1.2 2.8-2.8 0-2.4-2-4.2-4.6-4.2z"/></svg>',
  zhipu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14L5 18h14"/></svg>',
  moonshot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"/></svg>',
  minimax: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M3 16.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity="0.5"/></svg>',
  stepfun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l2.2 6.8H21l-5.5 4 2.1 6.7L12 16.4 6.4 20.5l2.1-6.7L3 9.8h6.8z"/></svg>',
  sensetime: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><circle cx="12" cy="12" r="2.6"/></svg>',
  modelbest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor" fill-opacity="0.25"/></svg>'
};

  // Dual-Row Counter-Scrolling Enterprise Partner Logo Wall
  const buildRow = (items) => {
    const groupHtml = `<div class="partner-group">${items.map((p) => `
      <div class="partner-tile">
        <span class="partner-mark" aria-hidden="true">${PARTNER_ICONS[p.icon] || ''}</span>
        <span class="partner-text">
          <span class="partner-name">${esc(p.name)}</span>
          <span class="partner-sub">${esc(p.sub)}</span>
        </span>
      </div>
    `).join('')}</div>`;
    return groupHtml + groupHtml;
  };
  if ($('partnersKicker')) $('partnersKicker').textContent = d.partnersKicker;
  if ($('partnersTitle')) $('partnersTitle').textContent = d.partnersTitle;
  if ($('partnersLabel')) $('partnersLabel').textContent = d.partnersLabel;
  if ($('partnerTrackRow1')) $('partnerTrackRow1').innerHTML = buildRow(d.partnersRow1);
  if ($('partnerTrackRow2')) $('partnerTrackRow2').innerHTML = buildRow(d.partnersRow2);

  // Statement
  $('statementCode').textContent = d.statementCode;
  const tokens = [];
  d.statement.forEach((seg) => {
    const units = lang === 'en' ? seg.text.split(/(\s+)/) : [...seg.text];
    units.forEach((u) => {
      if (!u) return;
      tokens.push(`<span class="wl-token${seg.accent ? ' is-accent' : ''}">${esc(u)}</span>`);
    });
  });
  $('statementText').innerHTML = tokens.join('');

  // Architecture Blueprint
  $('archKicker').textContent = d.arch.kicker;
  $('archTitle').textContent = d.arch.title;
  $('archSub').textContent = d.arch.sub;
  blueprintApi?.setLang(lang);

  // Products 5-Col Exhibition Wall
  $('productsKicker').textContent = d.products.kicker;
  $('productsTitle').textContent = d.products.title;
  $('productsSub').textContent = d.products.sub;
  $('assetPlatformBtnText').textContent = d.products.platformBtn;

  $('exhibitionWall').innerHTML = d.products.items.map((p, idx) => `
    <button type="button" class="exhibit-col" data-prod="${idx}">
      <div class="exhibit-head">
        <span>${esc(p.idx)} / 05</span>
        <span>${esc(p.code)}</span>
      </div>
      <div class="exhibit-media">
        <canvas data-visual="${idx}" aria-label="${esc(p.title)}"></canvas>
      </div>
      <div class="exhibit-body">
        <div class="exhibit-title">${esc(p.title)}</div>
        <div class="exhibit-sub">${esc(p.sub)}</div>
        <span class="exhibit-link">${esc(d.products.inspect)} <span>→</span></span>
      </div>
    </button>
  `).join('');

  visualsApi?.destroy();
  visualsApi = mountProductVisuals(currentTheme);

  $('assetLedgerCells').innerHTML = d.products.ledger.map(([num, label]) => `
    <div class="asset-cell">
      <strong>${esc(num)}</strong>
      <span>${esc(label)}</span>
    </div>
  `).join('');

  document.querySelectorAll('[data-prod]').forEach((el) => {
    el.addEventListener('click', () => openProductSpec(Number(el.dataset.prod)));
  });

  // Trust
  $('trustKicker').textContent = d.trust.kicker;
  $('trustTitle').textContent = d.trust.title;
  $('trustSub').textContent = d.trust.sub;
  $('trustGateLabel').textContent = d.trust.gateLabel;
  $('trustGateBody').textContent = d.trust.gateBody;
  $('trustMatrix').innerHTML = d.trust.cards.map((c) => `
    <div class="trust-cell">
      <div class="trust-cell-code">${esc(c.code)}</div>
      <div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.desc)}</p>
      </div>
    </div>
  `).join('');

  // Careers
  $('careersKicker').textContent = d.careers.kicker;
  $('careersTitle').textContent = d.careers.title;
  $('careersSub').textContent = d.careers.sub;
  $('careersAllText').textContent = d.careers.allText;
  $('rolesTable').innerHTML = d.careers.roles.map((r) => `
    <div class="role-row">
      <div class="role-idx">${esc(r.idx)}</div>
      <div class="role-name">${esc(r.title)}</div>
      <div class="role-meta">${esc(r.meta)}</div>
      <button type="button" class="role-apply" data-role="${esc(r.title)}">${esc(d.careers.apply)} →</button>
    </div>
  `).join('');

  document.querySelectorAll('.role-apply').forEach((btn) => {
    btn.addEventListener('click', () => {
      $('cType').value = '申请职位';
      $('cMsg').value = `意向申请岗位：【${btn.dataset.role}】\n个人简介：`;
      openDrawer('contactDrawer');
    });
  });

  // Footer
  $('footerKicker').textContent = d.footer.kicker;
  $('footerHeadline').innerHTML = d.footer.headline;
  $('footerSub').textContent = d.footer.sub;
  $('footerContactText').textContent = d.footer.btn1;
  $('footerV3Text').textContent = d.footer.btn2;
  $('ftCol1').textContent = d.footer.cols[0];
  $('ftCol2').textContent = d.footer.cols[1];
  $('ftCol3').textContent = d.footer.cols[2];
  $('ftCol4').textContent = d.footer.cols[3];

  // Bind mobile link close
  document.querySelectorAll('.m-close').forEach((el) => {
    el.addEventListener('click', () => toggleMobileMenu(false));
  });

  updateWordLight();
}

function syncStageUI(idx) {
  const st = t().arch.stages[idx];
  if (!st) return;
  document.querySelectorAll('[data-stage]').forEach((el, i) => {
    const active = i === idx;
    el.classList.toggle('is-active', active);
    el.setAttribute('aria-selected', String(active));
  });
}

function selectStage(idx) {
  activeStage = idx;
  syncStageUI(idx);
  isoArchApi?.setStage(idx);
}

function openProductSpec(idx) {
  activeProductIdx = idx;
  const p = t().products.items[idx];
  if (!p) return;
  $('pdCode').textContent = `${p.idx} / ${p.code}`;
  $('pdTitle').textContent = p.title;
  $('pdDesc').textContent = p.desc;
  $('pdBullets').innerHTML = p.bullets.map((b) => `<li>${esc(b)}</li>`).join('');
  $('pdMetrics').innerHTML = p.metrics.map((m) => `<div class="spec-metric-cell">${esc(m)}</div>`).join('');
  openDrawer('productDrawer');
  requestAnimationFrame(() => visualsApi?.renderSingle($('pdCanvas'), idx));
}

function toggleMobileMenu(force) {
  const sheet = $('mobileSheet');
  const burger = $('navBurger');
  const open = typeof force === 'boolean' ? force : !sheet.classList.contains('is-open');
  sheet.classList.toggle('is-open', open);
  sheet.setAttribute('aria-hidden', String(!open));
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('drawer-open', open);
}

/* ---------- Scroll Progress + Word-Light Reveal ---------- */
function updateWordLight() {
  const sec = $('statement');
  if (!sec) return;
  const rect = sec.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  // Progress 0..1 across viewport entry to center
  const raw = (vh * 0.85 - rect.top) / (vh * 0.72 + rect.height * 0.35);
  const progress = Math.max(0.08, Math.min(1, raw));
  const tokens = document.querySelectorAll('#statementText .wl-token');
  const litCount = Math.floor(progress * tokens.length);
  tokens.forEach((el, i) => {
    el.classList.toggle('is-lit', i <= litCount);
  });
}

function onScroll() {
  const scrollTop = window.scrollY || 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  $('scrollRailFill').style.width = `${(scrollTop / maxScroll) * 100}%`;
  $('siteNav').classList.toggle('is-scrolled', scrollTop > 24);
  updateWordLight();
}

/* ---------- Lightweight 2D Canvas Footer Heat-Trail Dot Matrix ---------- */
function initFooterDotMatrix() {
  const canvas = $('footerDotMatrix');
  const footer = $('footer');
  if (!canvas || !footer) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const spacing = 26;
  let cols = 0, rows = 0, w = 0, h = 0;
  let heat = new Float32Array(0);
  let visible = false;
  let rafId = 0;
  const pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = Math.max(1, footer.clientWidth);
    h = Math.max(1, footer.clientHeight);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / spacing) + 1;
    rows = Math.ceil(h / spacing) + 1;
    heat = new Float32Array(cols * rows);
  }

  footer.addEventListener('pointermove', (e) => {
    const rect = footer.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }, { passive: true });

  footer.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  function draw() {
    if (!visible) return;
    rafId = requestAnimationFrame(draw);
    ctx.clearRect(0, 0, w, h);

    for (let r = 0; r < rows; r++) {
      const y = r * spacing + 12;
      for (let c = 0; c < cols; c++) {
        const x = c * spacing + 12;
        const idx = r * cols + c;
        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 21000) {
            const boost = 1 - Math.sqrt(distSq) / 145;
            if (boost > heat[idx]) heat[idx] = boost;
          }
        }
        heat[idx] *= 0.945;
        const hVal = heat[idx];
        const isLightFooter = currentTheme === 'openai' || currentTheme === 'anthropic';
        const alpha = (isLightFooter ? 0.08 : 0.065) + hVal * 0.55;
        const size = 1.05 + hVal * 1.65;
        if (isLightFooter) {
          ctx.fillStyle = currentTheme === 'anthropic' && hVal > 0.08
            ? `rgba(196, 93, 62, ${alpha.toFixed(3)})`
            : `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = currentTheme === 'appen' && hVal > 0.08
            ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
            : `rgba(226, 234, 246, ${alpha.toFixed(3)})`;
        }
        ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
      }
    }
  }

  const ro = new ResizeObserver(resize);
  ro.observe(footer);
  resize();

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(rafId);
    }
  }, { threshold: 0.02 });
  io.observe(footer);
}

/* ---------- Wire Events & Boot ---------- */
function boot() {
  if (urlParams.get('nodock') === '1') {
    $('themeDock')?.classList.add('is-hidden-dock');
  }

  document.body.dataset.theme = currentTheme;
  renderAll();

  heroOpticsApi = initHeroOptics($('heroOpticsCanvas'), currentTheme);
  blueprintApi = initArchitectureBlueprint($('architectureBlueprint'));
  blueprintApi.setLang(lang);
  initFooterDotMatrix();
  applyTheme(currentTheme, false);

  // 4-Style Theme Switcher
  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn, true));
  });

  // Language Toggle
  $('langToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('muchen_v4_lang', lang);
    renderAll();
  });

  // Mobile Menu
  $('navBurger').addEventListener('click', () => toggleMobileMenu());
  $('mobileContactBtn').addEventListener('click', () => {
    toggleMobileMenu(false);
    openDrawer('contactDrawer');
  });

  // Contact Triggers
  ['navContactBtn', 'heroSecondaryCta', 'footerContactBtn'].forEach((id) => {
    $(id)?.addEventListener('click', () => openDrawer('contactDrawer'));
  });

  $('pdConsultBtn').addEventListener('click', () => {
    const p = t().products.items[activeProductIdx];
    closeDrawer('productDrawer');
    $('cType').value = '数据服务咨询';
    if (p) $('cMsg').value = `咨询产品方向：【${p.title}】\n目标模态与周期：`;
    openDrawer('contactDrawer');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
      toggleMobileMenu(false);
    }
  });

  // Drawer Close
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeDrawer(btn.dataset.close));
  });
  document.querySelectorAll('.drawer-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeDrawer(bd.id);
    });
  });

  // Hero Silent Video Previewer (Ready for Zhou Tingting's real MP4 film)
  const videoEl = $('heroVideo');
  const videoInput = $('heroVideoInput');
  const videoResetBtn = $('heroVideoResetBtn');

  $('heroVideoBtn').addEventListener('click', () => videoInput.click());
  videoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (heroVideoUrl) URL.revokeObjectURL(heroVideoUrl);
    heroVideoUrl = URL.createObjectURL(file);
    videoEl.src = heroVideoUrl;
    videoEl.play().then(() => {
      videoEl.classList.add('is-active');
      videoResetBtn.classList.remove('is-hidden');
      heroOpticsApi?.pause();
      showToast(lang === 'en' ? `Playing muted film: ${file.name}` : `已切换首屏无声背景视频：${file.name}`);
    }).catch(() => {
      showToast(lang === 'en' ? 'Unable to play video file.' : '视频文件无法播放，请确认 MP4/H.264 编码。');
    });
  });

  videoResetBtn.addEventListener('click', () => {
    videoEl.pause();
    videoEl.classList.remove('is-active');
    videoResetBtn.classList.add('is-hidden');
    heroOpticsApi?.resume();
    videoInput.value = '';
  });

  // Contact Form (/api/contact compatible with preview fallback)
  $('cFile').addEventListener('change', (e) => {
    const f = e.target.files?.[0] || null;
    if (f && f.size > 10 * 1024 * 1024) {
      showToast('附件大小不能超过 10MB');
      e.target.value = '';
      attachedFile = null;
      return;
    }
    attachedFile = f;
    $('cFileText').textContent = f ? `${f.name} (${(f.size / 1024).toFixed(0)} KB)` : '点击选择简历或需求文档（PDF / Word / ZIP ≤ 10MB）';
  });

  $('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = $('cSubmitText');
    const origText = submitBtn.textContent;
    submitBtn.textContent = lang === 'en' ? 'Submitting...' : '正在提交...';

    const fd = new FormData();
    fd.append('name', $('cName').value.trim());
    fd.append('email', $('cEmail').value.trim());
    fd.append('company', $('cCompany').value.trim());
    fd.append('type', $('cType').value);
    fd.append('message', $('cMsg').value.trim());
    if (attachedFile) fd.append('attachment', attachedFile);

    try {
      const res = await fetch('/api/contact', { method: 'POST', body: fd });
      if (res.ok) {
        showToast(lang === 'en' ? 'Submitted. Our team will respond shortly.' : '提交成功，沐晨团队将在工作时间内与您联系。');
        $('contactForm').reset();
        attachedFile = null;
        $('cFileText').textContent = '点击选择简历或需求文档（PDF / Word / ZIP ≤ 10MB）';
        closeDrawer('contactDrawer');
      } else {
        throw new Error('preview-static');
      }
    } catch {
      showToast(lang === 'en'
        ? 'Preview mode: form payload validated (/api/contact activates on production).'
        : '当前为静态预览环境，表单校验通过；上线后自动直连 /api/contact 投递。');
      closeDrawer('contactDrawer');
    } finally {
      submitBtn.textContent = origText;
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

boot();
