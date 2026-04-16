import { reactive } from 'vue';

const STORAGE_KEY = 'wordswave-locale';
const DEFAULT_LOCALE = 'zh';

export const messages = {
  zh: {
    meta: {
      title: 'WordsWave - 企业级 AI 员工解决方案',
      description: 'WordsWave 提供企业级 AI 员工解决方案，覆盖数据查询、文档处理与流程协作等核心业务场景。',
    },
    common: {
      languageButton: 'EN',
      currentLanguage: '中文',
      switchLanguage: '切换到英文',
      close: '关闭',
    },
    nav: {
      software: '软件方案',
      industry: '行业案例',
      services: '服务流程',
      company: '关于我们',
      contact: '预约演示',
      openMenu: '打开菜单',
    },
    footer: {
      brandDescription: '企业级 AI 员工解决方案，帮助组织把数据、文档与流程真正连接起来。',
      navigationTitle: '站点导航',
      contactTitle: '联系信息',
      nextTitle: '下一步',
      submitRequest: '提交需求',
      address: '河南省郑州市苏荷中心12楼东区',
      copyright: '© 2026 河南智韵未来科技有限公司 · WordsWave. 保留所有权利。',
    },
    home: {
      hero: {
        badge: '企业级 AI 员工',
        title: '让 AI 真正成为企业里的可执行员工',
        subtitle: '面向金融、电商、数据中心等业务场景，帮助企业完成数据查询、文档处理与流程协作。',
        primaryAction: '预约演示',
        secondaryAction: '查看行业案例',
        highlights: [
          {
            label: '数据智能',
            title: '数据库智能分析',
            description: '支持自然语言查询、多库管理、报表生成与实时同步，帮助团队更快获取业务洞察。',
          },
          {
            label: '文档处理',
            title: '文档智能处理',
            description: '自动解析、提取、摘要与归档业务文档，减少重复整理和人工检索时间。',
          },
          {
            label: '流程协作',
            title: '系统协同执行',
            description: '连接邮件、文档、项目与数据库，在真实业务环境中完成跨系统操作。',
          },
        ],
      },
      featureSection: {
        badge: '核心优势',
        title: '为什么选择 AI 员工',
        subtitle: '区别于只会回答问题的通用 AI 工具，AI 员工具备组织记忆、任务执行和系统协作能力，能够真正进入企业工作流。',
        items: [
          { icon: '🏢', tint: 'tint-blue', title: '组织身份', description: '接入企业账号体系，像正式成员一样被分配、协作与审计。' },
          { icon: '🧠', tint: 'tint-purple', title: '组织记忆', description: '沉淀企业知识、项目背景与历史决策，减少重复解释和信息断层。' },
          { icon: '🎯', tint: 'tint-green', title: '自主任务执行', description: '围绕目标拆解、推进和反馈任务，而不只是被动生成答案。' },
          { icon: '🔗', tint: 'tint-amber', title: '深度系统集成', description: '连接邮件、文档、项目管理和数据库，在真实系统中完成操作。' },
          { icon: '🧩', tint: 'tint-mint', title: '平台化架构', description: '支持行业模板、企业配置和能力扩展，便于逐步落地和持续迭代。' },
          { icon: '🛡️', tint: 'tint-rose', title: '企业级安全', description: '提供权限控制、审计记录与合规治理，满足企业级部署要求。' },
        ],
      },
      coreSection: {
        badge: '核心能力',
        title: 'AI 员工的三层能力体系',
        subtitle: '组织记忆、任务执行、系统协作 — 构建完整的数字员工能力',
        ariaLabel: 'AI 员工能力切换',
        capabilities: [
          {
            id: 'memory',
            icon: '🧠',
            label: '组织记忆',
            title: '理解你的企业，记住每个决策',
            description: 'AI 员工基于企业知识库和历史项目沉淀形成长期组织记忆，理解团队结构、项目背景和历史决策，不再需要每次重复解释上下文。',
            points: [
              '企业知识库自动沉淀与持续更新',
              '理解组织结构、汇报关系和权限体系',
              '追溯项目历史决策和关键节点',
              '跨项目知识关联和经验复用',
              '多维度关联分析，发现潜在业务价值',
            ],
            panelItems: [
              { icon: '📂', label: '企业知识库', status: '已同步', statusClass: 'status-green' },
              { icon: '🏗️', label: '组织架构', status: '已映射', statusClass: 'status-green' },
              { icon: '📊', label: 'Q1 项目历史', status: '学习中', statusClass: 'status-blue' },
              { icon: '📝', label: '历史决策记录', status: '已索引', statusClass: 'status-green' },
              { icon: '🔄', label: '知识更新', status: '实时', statusClass: 'status-purple' },
            ],
          },
          {
            id: 'execution',
            icon: '🎯',
            label: '任务执行',
            title: '自主规划，主动推进工作',
            description: 'AI 员工能够围绕明确目标进行任务规划与执行，从文件整理到报告生成，从会议同步到流程推进，真正分担团队的日常知识工作。',
            points: [
              '智能文件整理、分类和归档',
              '会议安排同步和日程协调',
              '项目进度跟踪和对齐',
              '自动生成数据分析报告',
              '业务流程推进和节点提醒',
            ],
            panelItems: [
              { icon: '📋', label: '整理本周会议纪要', status: '已完成', statusClass: 'status-green' },
              { icon: '📊', label: '生成月度销售报告', status: '进行中', statusClass: 'status-blue' },
              { icon: '📅', label: '同步下周项目评审日程', status: '已完成', statusClass: 'status-green' },
              { icon: '🔔', label: '提醒：合同审批截止 T-2 天', status: '待处理', statusClass: 'status-purple' },
              { icon: '📁', label: '归档 Q4 项目文档', status: '已完成', statusClass: 'status-green' },
            ],
          },
          {
            id: 'systems',
            icon: '🔗',
            label: '系统协作',
            title: '连接一切，在真实环境中工作',
            description: 'AI 员工通过接口与企业内部系统和协作工具连接，在邮件、文档系统、项目管理工具等环境中完成具体操作，真正参与到企业工作流程中。',
            points: [
              '邮件系统：自动收发、分类和回复',
              '文档系统：创建、编辑和智能解析',
              '项目管理：同步状态、更新进度',
              '数据库：自然语言查询和分析',
              'IM 工具：接收指令、汇报结果',
            ],
            panelItems: [
              { icon: '📩', label: 'Outlook / 企业邮箱', status: '已接入', statusClass: 'status-green' },
              { icon: '📄', label: 'Office / 飞书文档', status: '已接入', statusClass: 'status-green' },
              { icon: '📌', label: 'Jira / 飞书项目', status: '已接入', statusClass: 'status-green' },
              { icon: '🗄️', label: 'MySQL / PostgreSQL / 10+ 数据库', status: '已接入', statusClass: 'status-green' },
              { icon: '💬', label: 'Slack / 飞书 / 钉钉', status: '适配中', statusClass: 'status-blue' },
            ],
          },
        ],
      },
      ecosystem: {
        title: '兼容现有系统，降低接入成本',
        subtitle: '支持主流文档格式、数据库与模型能力，帮助企业在现有技术环境中更快落地 AI 方案。',
        items: [
          '兼容主流业务文档格式，覆盖 Excel、PDF、Word、PPT、Markdown、HTML 等常见输入来源。',
          '连接数据库、数据仓库与协作系统，在现有业务链路中完成查询、同步与协同执行。',
          '支持商业模型、开源模型和定制化部署方式，便于企业根据场景与安全要求灵活选择。',
        ],
      },
    },
    software: {
      header: {
        badge: '软件方案',
        title: '企业级 AI 软件方案',
        description: '围绕数据库智能分析与文档智能处理两大核心能力，帮助企业缩短处理周期、提升查询效率与决策质量。',
      },
      overview: {
        badge: '方案概览',
        title: '围绕两类高频工作构建企业级 AI 能力',
        cards: [
          { title: '系统定位', description: '面向知识密集型业务场景，提供可接入企业系统、可适配行业流程、可持续优化的 AI 员工解决方案。' },
          { title: '适用场景', description: '适合存在多源数据查询、复杂文档处理、跨系统协作和流程自动化需求的团队与组织。' },
          { title: '交付目标', description: '帮助企业在真实业务环境中提升查询效率、缩短处理时间，并建立可持续沉淀的知识与流程能力。' },
        ],
      },
      modules: {
        badge: '核心模块',
        title: '两大产品模块，覆盖查询、处理与协同',
        items: [
          {
            kicker: 'AI Database',
            title: 'AI 数据库助手',
            summary: '帮助团队用更自然的方式查询、分析和理解企业数据。',
            details: [
              '支持自然语言转 SQL，降低业务人员使用门槛',
              '统一管理多源异构数据库，减少跨库查询成本',
              '自动生成图表与分析结论，提高报表产出效率',
              '支持实时同步与查询优化，适配持续变化的数据环境',
            ],
          },
          {
            kicker: 'AI Document',
            title: 'AI 文档处理系统',
            summary: '覆盖企业文档的解析、提取、摘要、分类与沉淀过程。',
            details: [
              '支持 PDF、Word、Excel、PPT、Markdown 等主流格式',
              '自动识别文档结构并提取关键字段与重点内容',
              '生成摘要、标签与归档结果，提升检索与复用效率',
              '便于与现有知识库和协作系统打通，形成长期积累',
            ],
          },
        ],
      },
    },
    industry: {
      page: {
        badge: '行业案例',
        title: '按行业场景落地 AI 能力',
        description: '围绕不同行业的数据结构、业务流程与合规要求，提供更贴近实际工作环境的 AI 解决方案。',
      },
      tabs: {
        cases: '行业案例',
        advantages: '我们的优势',
        comparison: '对比分析',
      },
      cases: {
        title: '行业案例',
        description: '我们的技术方案已在多个行业领域得到广泛应用，通过深度定制化的解决方案解决各行业痛点问题，提升业务效率和智能化水平。',
        scenarioTitle: '核心应用场景',
        industryLabel: '行业',
        items: [
          {
            iconClass: 'fas fa-landmark',
            title: '某金融公司',
            industry: '金融行业（银行、证券、保险、信托等）',
            points: [
              { title: '多源数据统一管理', description: '整合多源异构数据，实现统一查询与管理，打破数据孤岛。' },
              { title: '智能风险分析与报表生成', description: '快速生成风险分析报告，自动识别异常交易，实时监控市场波动。' },
              { title: '实时数据同步与合规监控', description: '自动同步业务系统数据，智能生成合规检查报告，满足监管要求。' },
            ],
          },
          {
            iconClass: 'fas fa-cart-shopping',
            title: '某电商公司',
            industry: '电子商务行业',
            points: [
              { title: '多源数据智能查询与分析', description: '统一管理商品、订单、用户行为数据，快速查询销售趋势和用户画像。' },
              { title: '商品文档智能处理与优化', description: '自动解析商品文档和用户评价，提取关键信息，生成商品摘要和标签。' },
              { title: '营销文档自动化生成', description: '基于销售数据自动生成营销文案和活动策划，实现精准投放和快速迭代。' },
            ],
          },
          {
            iconClass: 'fas fa-server',
            title: '某数据中心',
            industry: '数据中心/IT服务行业',
            points: [
              { title: '大规模数据库智能管理', description: '支持10+主流数据库统一管理，实现跨数据库查询和数据分析。' },
              { title: '自动化SQL优化与性能调优', description: '智能分析慢查询日志，自动生成优化SQL，提供索引和性能优化方案。' },
              { title: '智能监控与故障预警', description: '实时监控数据库健康状态，自动识别异常，提前预警并生成诊断报告。' },
            ],
          },
        ],
      },
      advantages: {
        title: '我们的优势',
        description: '相较于传统方案和通用大模型，我们提供专业化、定制化的解决方案，能有效解决各行业特定场景的实际问题。',
        items: [
          { iconClass: 'fas fa-shield-halved', title: '安全稳定，全天候服务', description: '提供私有化部署方案，保证敏感数据不出企业内网，满足各行业的合规要求。系统7×24小时稳定运行，确保服务不间断，随时响应企业需求。' },
          { iconClass: 'fas fa-route', title: '全程可溯，高效处理', description: '所有AI处理步骤全程可追溯，每个决策环节都有详细记录，确保透明度和可审计性。通过优化算法和专用模型，大幅提升处理速度，将耗时任务缩短至原来的1/10。' },
          { iconClass: 'fas fa-layer-group', title: '千万级数据处理能力', description: '已在行业内成功处理超过1000万份各类数据，涵盖文档、数据库、图像等多种格式，积累了丰富的处理经验和优化方案，能够应对大规模数据处理需求。' },
        ],
      },
      comparison: {
        title: '对比分析',
        description: '我们的解决方案专为解决大模型在专业领域的局限性而设计，提供更精准、更安全、更高效的服务体验。',
        problemTitle: '通用大模型的局限性：',
        solutionTitle: '我们的优势：',
        items: [
          {
            title: '某金融公司',
            problem: '通用大模型在数据查询和报表生成方面，虽能处理一定规模数据，但面对金融行业多数据库异构环境、高并发查询及实时数据同步需求时，缺乏专门的SQL优化和跨库管理能力，难以满足金融风控和合规监管的精准要求。',
            solution: '我们的AI数据库助手专注于金融数据管理，通过AI驱动自动生成优化SQL、支持10+数据库无缝管理、智能生成风险分析报表及实时数据同步，实现高效数据探索与实时监控，助力金融机构实现精准风控和数据驱动决策。',
          },
          {
            title: '某电商公司',
            problem: '通用大模型在处理电商多源异构数据查询时效率低下，难以快速整合商品、订单、用户等多数据库信息；在文档处理方面，无法高效处理海量商品描述、用户评价等非结构化文档，难以满足电商企业对数据分析和文档处理的实时性需求。',
            solution: '我们的AI数据库助手和AI文档处理系统协同工作，AI数据库助手实现多源数据的统一查询和智能分析，AI文档处理系统高效处理商品文档、用户评价等非结构化内容，两者结合帮助电商企业快速获取业务洞察，提升运营效率和决策速度。',
          },
          {
            title: '某数据中心',
            problem: '通用大模型在数据查询和报表生成方面，虽能处理一定规模数据，但面对数据中心多数据库异构环境、高并发查询、性能优化及故障预警需求时，缺乏专门的SQL优化、跨库管理和智能运维能力，容易导致效率低下和系统不稳定问题。',
            solution: '我们的AI数据库助手专注于数据中心运维，通过AI驱动自动生成优化SQL、支持10+数据库无缝管理、智能性能调优及故障预警，实现高效数据管理和实时监控，确保数据中心稳定运行，降低宕机风险，提升运维效率。',
          },
        ],
      },
      cta: {
        title: '想看更贴近你业务场景的演示方案？',
        description: '告诉我们你的行业、数据来源和协作方式，我们会给出更有针对性的落地建议。',
        button: '预约演示',
      },
    },
    services: {
      page: {
        badge: '服务流程',
        title: '服务流程与合作方案',
        description: '从需求沟通、方案验证到正式部署与持续支持，帮助企业以更低试错成本落地 AI 员工能力。',
      },
      process: {
        badge: '合作步骤',
        title: '从试点验证到正式落地',
        description: '先验证场景价值，再逐步扩展能力范围，让企业能够更稳妥地引入 AI 员工。',
        steps: [
          { index: '01', title: '需求梳理', description: '明确行业场景、数据来源、协作流程与交付目标，确认最适合的试点方向。' },
          { index: '02', title: '试点验证', description: '围绕核心业务场景快速搭建原型，验证 AI 员工在查询、分析与协作中的实际效果。' },
          { index: '03', title: '正式部署', description: '完成系统接入、权限配置、流程适配与知识沉淀，逐步进入真实业务环境。' },
          { index: '04', title: '持续优化', description: '根据使用反馈和业务变化持续迭代模型、流程与知识库，提升长期使用价值。' },
        ],
      },
      pricing: {
        badge: '产品定价',
        title: '选择适合当前阶段的合作方案',
        description: '从试点验证到企业级部署，按团队规模与业务复杂度灵活配置。',
        featuredBadge: '热门选择',
        button: '预约沟通',
        plans: [
          {
            name: 'Starter 初创方案',
            description: '适合从单一场景开始验证 AI 员工价值的团队',
            capacityPrefix: '',
            capacityNumber: '1',
            capacityUnit: '位 AI 员工',
            featured: false,
            features: ['基础组织记忆能力', '单一业务场景配置', '标准系统集成（邮件/文档）', '每月最多处理 5GB 数据', '标准技术支持'],
          },
          {
            name: 'Team 团队方案',
            description: '适合需要多角色协作和多场景联动的成长型企业',
            capacityPrefix: '最多',
            capacityNumber: '5',
            capacityUnit: '位 AI 员工',
            featured: true,
            features: ['完整组织记忆 + 行业模板', '多业务场景深度整合', '全渠道系统集成', '每月最多处理 50GB 数据', '定制化 AI 模型训练', '优先技术支持与咨询', 'API 开放接口'],
          },
          {
            name: 'Enterprise 旗舰方案',
            description: '适合需要深度定制、私有化部署和长期支持的企业',
            capacityPrefix: '',
            capacityNumber: '无限',
            capacityUnit: 'AI 员工',
            featured: false,
            features: ['全套企业级能力', '专属垂直领域模型定制', '无限数据处理能力', '行业专属知识库构建', '私有化部署选项', '专属客户成功团队', '全天候技术支持'],
          },
        ],
      },
    },
    company: {
      page: {
        badge: '公司介绍',
        title: '关于 WordsWave',
        description: '我们专注于企业级 AI 应用落地，帮助组织把数据、文档和业务流程连接起来，形成真正可执行的 AI 能力。',
      },
      tabs: {
        who: '公司简介',
        mission: '我们的使命',
        why: '为什么选择我们',
      },
      companyInfo: {
        name: '河南智韵未来科技有限公司',
        chineseName: '鸿观',
        englishName: 'WordsWave',
        vision: '让企业内部的数据更易触达、更易使用，并真正转化为决策与执行能力。',
        software: 'WordsWave 专注于企业级 AI 应用落地，围绕数据查询、文档处理和流程协同三类高频任务，帮助组织把分散的信息与系统连接起来，形成真正可执行的 AI 员工能力。',
        points: ['企业级 AI 员工方案', '支持试点验证与私有化部署', '面向真实业务流程落地'],
        officeAlt: '公司办公室',
      },
      mission: {
        title: '我们的使命',
        description: '我们希望让企业内部的数据、文档和流程真正变得可触达、可使用、可执行，让 AI 从辅助问答工具升级为能够参与实际工作的数字员工。',
        sections: [
          {
            title: '智能解析',
            summary: '从非结构化文档到结构化数据库，我们帮助企业把分散的信息重新组织成可检索、可理解、可复用的知识资产。',
            detail: '通过 AI 对文档、表格和业务数据进行结构化解析，自动提取重点信息、关键字段和潜在风险，减少人工筛查和重复整理。',
          },
          {
            title: '智能化处理',
            summary: 'AI 不只是理解信息，还会根据企业场景完成查询、摘要、分类、同步和流程推进等具体工作。',
            detail: '我们重视可落地的企业流程适配能力，让 AI 能够进入真实业务系统，在协作环境中持续执行和反馈，而不是停留在单次对话里。',
          },
          {
            title: '决策加速',
            summary: '把原本分散、重复、耗时的知识工作压缩为更短的处理链路，让团队把时间投入到更高价值的判断与执行中。',
            detail: '无论是数据查询、文档处理还是跨系统协同，我们都希望帮助企业缩短从信息获取到行动决策之间的时间差。',
          },
        ],
      },
      why: {
        title: '为什么选择我们',
        items: [
          { iconClass: 'fas fa-code', title: '面向场景的技术落地', description: '不止关注模型能力，更关注它是否能在企业真实业务环境中稳定运行。' },
          { iconClass: 'fas fa-industry', title: '行业理解与流程适配', description: '围绕行业数据结构、协作方式和合规要求做定制化能力配置。' },
          { iconClass: 'fas fa-user-shield', title: '企业级安全治理', description: '支持权限控制、审计记录与私有化部署，满足对安全和合规的更高要求。' },
          { iconClass: 'fas fa-users', title: '持续陪跑与优化', description: '从试点验证到正式落地，再到后续迭代，为企业提供连续支持。' },
        ],
      },
    },
    contact: {
      page: {
        badge: '联系咨询',
        title: '联系 WordsWave',
        description: '无论你正在评估场景、准备做试点，还是需要私有化部署方案，我们都可以先从一次针对性的沟通开始。',
      },
      banner: {
        title: '准备好迎接你的 AI 员工了吗？',
        subtitle: '立即预约产品演示，了解 AI 员工如何为你的团队分担工作',
        button: '预约演示',
      },
      info: {
        badge: '联系我们',
        title: '有任何疑问或合作需求？',
        description: '填写需求后，我们会尽快与你联系，沟通适合的演示与落地方案。',
        note: '通常会在 1 个工作日内完成首次回复。',
        addressLabel: '公司地址',
        addressValue: '河南省郑州市苏荷中心12楼东区',
        emailLabel: '电子邮箱',
        phoneLabel: '联系电话',
      },
      form: {
        name: '姓名',
        namePlaceholder: '您的姓名',
        company: '公司',
        companyPlaceholder: '公司名称',
        email: '邮箱',
        emailPlaceholder: 'email@company.com',
        industry: '行业',
        industryPlaceholder: '请选择行业',
        message: '需求描述',
        messagePlaceholder: '请简要描述您的需求或想了解的内容...',
        submitIdle: '发送需求',
        submitLoading: '发送中...',
        industries: [
          { value: 'finance', label: '金融' },
          { value: 'ecommerce', label: '电商' },
          { value: 'datacenter', label: '数据中心 / IT 服务' },
          { value: 'manufacturing', label: '制造业' },
          { value: 'education', label: '教育' },
          { value: 'other', label: '其他' },
        ],
      },
      mail: {
        subjectPrefix: 'WordsWave 咨询',
        fieldLabels: {
          name: '姓名',
          company: '公司',
          email: '邮箱',
          industry: '行业',
          message: '需求描述',
        },
      },
      notifications: {
        successTitle: '已打开邮件客户端',
        successMessage: '表单内容已自动填入默认邮件客户端，你可以直接发送给我们。',
        errorTitle: '打开失败',
        errorMessage: '未能调起默认邮件客户端，请直接发送邮件至 ywt000818@gmail.com。',
      },
    },
  },
  en: {
    meta: {
      title: 'WordsWave - Enterprise AI Employee Solutions',
      description: 'WordsWave provides enterprise AI employee solutions for data querying, document processing, and workflow collaboration.',
    },
    common: {
      languageButton: '中文',
      currentLanguage: 'English',
      switchLanguage: 'Switch to Chinese',
      close: 'Close',
    },
    nav: {
      software: 'Solutions',
      industry: 'Industries',
      services: 'Process',
      company: 'About',
      contact: 'Book Demo',
      openMenu: 'Open menu',
    },
    footer: {
      brandDescription: 'Enterprise AI employee solutions that connect data, documents, and workflows into real execution.',
      navigationTitle: 'Navigation',
      contactTitle: 'Contact',
      nextTitle: 'Next Step',
      submitRequest: 'Submit Request',
      address: '12F East Zone, Suhe Center, Zhengzhou, Henan, China',
      copyright: '© 2026 Henan Zhiyun Weilai Technology Co., Ltd. · WordsWave. All rights reserved.',
    },
    home: {
      hero: {
        badge: 'Enterprise AI Employees',
        title: 'Turn AI into an executable member of your team',
        subtitle: 'Built for finance, ecommerce, data center, and other business scenarios where data, documents, and workflows need to move together.',
        primaryAction: 'Book Demo',
        secondaryAction: 'View Use Cases',
        highlights: [
          {
            label: 'Data Intelligence',
            title: 'AI Database Analysis',
            description: 'Use natural language search, multi-database management, reporting, and real-time sync to accelerate business insight.',
          },
          {
            label: 'Document Work',
            title: 'AI Document Processing',
            description: 'Parse, extract, summarize, and archive business documents with less manual sorting and search time.',
          },
          {
            label: 'Workflow Execution',
            title: 'Cross-System Collaboration',
            description: 'Connect mail, documents, projects, and databases to complete work inside real operating environments.',
          },
        ],
      },
      featureSection: {
        badge: 'Core Advantages',
        title: 'Why Choose AI Employees',
        subtitle: 'Unlike general-purpose AI tools that only answer questions, AI employees bring organizational memory, task execution, and system collaboration into enterprise workflows.',
        items: [
          { icon: '🏢', tint: 'tint-blue', title: 'Organizational Identity', description: 'Fit into enterprise account systems and can be assigned, managed, and audited like real team members.' },
          { icon: '🧠', tint: 'tint-purple', title: 'Organizational Memory', description: 'Retain enterprise knowledge, project context, and historical decisions without repeated explanations.' },
          { icon: '🎯', tint: 'tint-green', title: 'Autonomous Execution', description: 'Break down goals, move tasks forward, and report progress instead of only generating answers.' },
          { icon: '🔗', tint: 'tint-amber', title: 'Deep System Integration', description: 'Work across mail, documents, project tools, and databases directly inside operational systems.' },
          { icon: '🧩', tint: 'tint-mint', title: 'Platform Architecture', description: 'Expand with industry templates, enterprise configuration, and modular capabilities over time.' },
          { icon: '🛡️', tint: 'tint-rose', title: 'Enterprise Security', description: 'Support permissions, audit trails, and governance for enterprise deployment requirements.' },
        ],
      },
      coreSection: {
        badge: 'Core Capabilities',
        title: 'A three-layer capability system for AI employees',
        subtitle: 'Organizational memory, task execution, and system collaboration — building a complete digital workforce capability.',
        ariaLabel: 'AI employee capability tabs',
        capabilities: [
          {
            id: 'memory',
            icon: '🧠',
            label: 'Organizational Memory',
            title: 'Understand your company and remember every decision',
            description: 'AI employees build long-term memory from enterprise knowledge bases and project history, so teams no longer need to restate context every time.',
            points: [
              'Continuously capture and update enterprise knowledge',
              'Understand org structures, reporting lines, and permissions',
              'Trace historical decisions and project milestones',
              'Connect knowledge across projects for reuse',
              'Reveal hidden business value through multi-dimensional analysis',
            ],
            panelItems: [
              { icon: '📂', label: 'Enterprise Knowledge Base', status: 'Synced', statusClass: 'status-green' },
              { icon: '🏗️', label: 'Org Structure', status: 'Mapped', statusClass: 'status-green' },
              { icon: '📊', label: 'Q1 Project History', status: 'Learning', statusClass: 'status-blue' },
              { icon: '📝', label: 'Decision Records', status: 'Indexed', statusClass: 'status-green' },
              { icon: '🔄', label: 'Knowledge Updates', status: 'Real-time', statusClass: 'status-purple' },
            ],
          },
          {
            id: 'execution',
            icon: '🎯',
            label: 'Task Execution',
            title: 'Plan autonomously and move work forward',
            description: 'AI employees can plan and execute around clear goals, from file organization and reporting to meeting coordination and process follow-through.',
            points: [
              'Organize, classify, and archive files intelligently',
              'Coordinate meetings and schedule synchronization',
              'Track project progress and alignment',
              'Generate analytical reports automatically',
              'Push workflows forward and remind on key nodes',
            ],
            panelItems: [
              { icon: '📋', label: 'Organize this week’s meeting notes', status: 'Done', statusClass: 'status-green' },
              { icon: '📊', label: 'Generate monthly sales report', status: 'In Progress', statusClass: 'status-blue' },
              { icon: '📅', label: 'Sync next week’s review schedule', status: 'Done', statusClass: 'status-green' },
              { icon: '🔔', label: 'Reminder: contract approval due in T-2 days', status: 'Pending', statusClass: 'status-purple' },
              { icon: '📁', label: 'Archive Q4 project files', status: 'Done', statusClass: 'status-green' },
            ],
          },
          {
            id: 'systems',
            icon: '🔗',
            label: 'System Collaboration',
            title: 'Connect everything and work in real environments',
            description: 'AI employees connect with enterprise systems and collaboration tools so they can take action directly inside real operating environments.',
            points: [
              'Mail systems: send, receive, classify, and reply',
              'Document systems: create, edit, and analyze',
              'Project tools: sync status and update progress',
              'Databases: query and analyze in natural language',
              'IM tools: receive instructions and report results',
            ],
            panelItems: [
              { icon: '📩', label: 'Outlook / Enterprise Mail', status: 'Connected', statusClass: 'status-green' },
              { icon: '📄', label: 'Office / Feishu Docs', status: 'Connected', statusClass: 'status-green' },
              { icon: '📌', label: 'Jira / Feishu Projects', status: 'Connected', statusClass: 'status-green' },
              { icon: '🗄️', label: 'MySQL / PostgreSQL / 10+ Databases', status: 'Connected', statusClass: 'status-green' },
              { icon: '💬', label: 'Slack / Feishu / DingTalk', status: 'Adapting', statusClass: 'status-blue' },
            ],
          },
        ],
      },
      ecosystem: {
        title: 'Fit into existing systems with lower adoption cost',
        subtitle: 'Support mainstream document formats, databases, and model options so enterprises can adopt AI faster inside their current stack.',
        items: [
          'Handle mainstream business document formats including Excel, PDF, Word, PPT, Markdown, and HTML.',
          'Connect databases, data warehouses, and collaboration systems to complete querying, syncing, and coordination inside existing workflows.',
          'Support commercial models, open-source models, and customized deployment for different security and scenario needs.',
        ],
      },
    },
    software: {
      header: {
        badge: 'Solutions',
        title: 'Enterprise AI Software Solutions',
        description: 'Built around AI database analysis and AI document processing to shorten processing cycles, improve query efficiency, and raise decision quality.',
      },
      overview: {
        badge: 'Overview',
        title: 'Enterprise AI capabilities built around two high-frequency workloads',
        cards: [
          { title: 'Positioning', description: 'Designed for knowledge-intensive operations with AI employee capabilities that connect systems, fit industry workflows, and improve continuously.' },
          { title: 'Best-fit Scenarios', description: 'Suitable for teams facing multi-source data queries, complex document handling, cross-system collaboration, and workflow automation.' },
          { title: 'Delivery Goal', description: 'Help enterprises improve query efficiency, reduce handling time, and build sustainable knowledge and process capabilities inside real operations.' },
        ],
      },
      modules: {
        badge: 'Core Modules',
        title: 'Two product modules covering query, processing, and collaboration',
        items: [
          {
            kicker: 'AI Database',
            title: 'AI Database Assistant',
            summary: 'Help teams query, analyze, and understand enterprise data more naturally.',
            details: [
              'Turn natural language into SQL for easier business access',
              'Manage heterogeneous data sources in one place',
              'Generate charts and conclusions automatically for faster reporting',
              'Support sync and query optimization in changing data environments',
            ],
          },
          {
            kicker: 'AI Document',
            title: 'AI Document Processing System',
            summary: 'Cover parsing, extraction, summarization, classification, and knowledge capture for enterprise documents.',
            details: [
              'Support PDF, Word, Excel, PPT, Markdown, and other mainstream formats',
              'Recognize document structure and extract key fields automatically',
              'Generate summaries, tags, and archive output for better reuse',
              'Connect with knowledge bases and collaboration systems for long-term accumulation',
            ],
          },
        ],
      },
    },
    industry: {
      page: {
        badge: 'Industry Use Cases',
        title: 'AI capabilities tailored to industry scenarios',
        description: 'Deliver AI solutions that match industry-specific data structures, workflows, and compliance requirements.',
      },
      tabs: {
        cases: 'Use Cases',
        advantages: 'Our Advantages',
        comparison: 'Comparison',
      },
      cases: {
        title: 'Industry Use Cases',
        description: 'Our solutions have been applied across multiple industries, solving scenario-specific pain points through deep customization and improving efficiency and intelligence levels.',
        scenarioTitle: 'Core Application Scenarios',
        industryLabel: 'Industry',
        items: [
          {
            iconClass: 'fas fa-landmark',
            title: 'A Financial Company',
            industry: 'Finance (banking, securities, insurance, trust, and related services)',
            points: [
              { title: 'Unified Multi-source Data Management', description: 'Integrate heterogeneous data sources for unified querying and management, breaking down data silos.' },
              { title: 'Intelligent Risk Analysis and Report Generation', description: 'Generate risk reports quickly, identify abnormal transactions automatically, and monitor market movement in real time.' },
              { title: 'Real-time Sync and Compliance Monitoring', description: 'Synchronize business system data automatically and generate compliance reports to meet regulatory requirements.' },
            ],
          },
          {
            iconClass: 'fas fa-cart-shopping',
            title: 'An Ecommerce Company',
            industry: 'Ecommerce',
            points: [
              { title: 'Intelligent Multi-source Query and Analysis', description: 'Manage product, order, and user behavior data in one place to see sales trends and customer profiles quickly.' },
              { title: 'Smart Product Document Processing', description: 'Parse product documents and user reviews automatically to extract key information, summaries, and tags.' },
              { title: 'Automated Marketing Content Generation', description: 'Generate marketing copy and campaign plans from sales data for faster targeting and iteration.' },
            ],
          },
          {
            iconClass: 'fas fa-server',
            title: 'A Data Center',
            industry: 'Data Center / IT Services',
            points: [
              { title: 'Large-scale Database Management', description: 'Manage 10+ mainstream databases centrally and support cross-database query and analysis.' },
              { title: 'Automated SQL Optimization and Performance Tuning', description: 'Analyze slow-query logs, generate optimized SQL, and recommend indexing and performance improvements.' },
              { title: 'Intelligent Monitoring and Early Warning', description: 'Monitor database health in real time, identify anomalies early, and produce diagnostic reports.' },
            ],
          },
        ],
      },
      advantages: {
        title: 'Our Advantages',
        description: 'Compared with traditional solutions and general-purpose large models, we provide specialized and customizable solutions for real industry scenarios.',
        items: [
          { iconClass: 'fas fa-shield-halved', title: 'Secure, Stable, Always On', description: 'Private deployment options keep sensitive data inside enterprise networks while ensuring 24/7 service availability.' },
          { iconClass: 'fas fa-route', title: 'Traceable and Efficient', description: 'Every AI step is traceable and auditable, while optimized workflows and specialized models significantly shorten processing time.' },
          { iconClass: 'fas fa-layer-group', title: 'Ten-million-scale Data Handling', description: 'We have processed over 10 million pieces of enterprise data across documents, databases, and images, with practical large-scale optimization experience.' },
        ],
      },
      comparison: {
        title: 'Comparison',
        description: 'Our solutions are designed specifically to address the limitations of large models in professional domains, delivering better precision, security, and efficiency.',
        problemTitle: 'Limits of General Models:',
        solutionTitle: 'Our Advantage:',
        items: [
          {
            title: 'A Financial Company',
            problem: 'General-purpose large models can handle some query and reporting tasks, but they lack specialized SQL optimization and cross-database management in financial environments with heterogeneous databases, high concurrency, and real-time synchronization.',
            solution: 'Our AI database assistant focuses on financial data operations, offering optimized SQL generation, support for 10+ databases, intelligent risk reporting, and real-time synchronization for precise risk control and data-driven decisions.',
          },
          {
            title: 'An Ecommerce Company',
            problem: 'General-purpose models struggle to efficiently integrate multi-source ecommerce data such as products, orders, and users, and are also inefficient with large volumes of unstructured product descriptions and reviews.',
            solution: 'Our AI database assistant and AI document processing system work together to unify multi-source analysis and process unstructured content efficiently, helping ecommerce teams move faster from raw data to business insight.',
          },
          {
            title: 'A Data Center',
            problem: 'General models lack specialized SQL optimization, cross-database management, and intelligent operations capabilities needed for heterogeneous, high-concurrency data center environments with performance tuning and fault warning requirements.',
            solution: 'Our AI database assistant focuses on data center operations, combining optimized SQL generation, 10+ database support, intelligent tuning, and fault warning to improve stability and reduce operational risk.',
          },
        ],
      },
      cta: {
        title: 'Want a demo tailored to your business scenario?',
        description: 'Tell us about your industry, data sources, and workflow patterns, and we will suggest a more targeted rollout approach.',
        button: 'Book Demo',
      },
    },
    services: {
      page: {
        badge: 'Process',
        title: 'Delivery Process and Engagement Plans',
        description: 'From discovery and pilot validation to deployment and long-term support, reduce trial cost while bringing AI employees into production.',
      },
      process: {
        badge: 'How We Work',
        title: 'From validation to enterprise rollout',
        description: 'Start by proving value in a focused scenario, then expand in a more controlled way across the organization.',
        steps: [
          { index: '01', title: 'Discovery', description: 'Clarify scenarios, data sources, workflow requirements, and delivery goals to define the best pilot direction.' },
          { index: '02', title: 'Pilot Validation', description: 'Build a focused prototype around core business scenarios to verify the practical value of AI employees.' },
          { index: '03', title: 'Production Deployment', description: 'Complete integrations, permissions, process fit, and knowledge setup to enter real operating environments.' },
          { index: '04', title: 'Continuous Optimization', description: 'Improve models, processes, and knowledge assets continuously based on usage feedback and business change.' },
        ],
      },
      pricing: {
        badge: 'Pricing',
        title: 'Choose the plan for your current stage',
        description: 'Flexible configurations for different team sizes and workflow complexity, from focused pilots to enterprise deployment.',
        featuredBadge: 'Popular',
        button: 'Talk to Us',
        plans: [
          {
            name: 'Starter',
            description: 'Best for teams validating AI employee value in a single scenario',
            capacityPrefix: '',
            capacityNumber: '1',
            capacityUnit: 'AI employee',
            featured: false,
            features: ['Basic organizational memory', 'Single-scenario setup', 'Standard system integration (mail/docs)', 'Up to 5GB data per month', 'Standard technical support'],
          },
          {
            name: 'Team',
            description: 'Best for growing businesses with multiple roles and linked scenarios',
            capacityPrefix: 'Up to',
            capacityNumber: '5',
            capacityUnit: 'AI employees',
            featured: true,
            features: ['Full organizational memory + industry templates', 'Deep multi-scenario integration', 'Omni-channel system integration', 'Up to 50GB data per month', 'Custom AI model training', 'Priority support and consulting', 'API access'],
          },
          {
            name: 'Enterprise',
            description: 'Best for enterprises needing custom rollout, private deployment, and long-term support',
            capacityPrefix: '',
            capacityNumber: 'Unlimited',
            capacityUnit: 'AI employees',
            featured: false,
            features: ['Complete enterprise capability set', 'Dedicated vertical model customization', 'Unlimited data handling capacity', 'Industry-specific knowledge base construction', 'Private deployment options', 'Dedicated customer success team', '24/7 support'],
          },
        ],
      },
    },
    company: {
      page: {
        badge: 'Company',
        title: 'About WordsWave',
        description: 'We focus on enterprise AI implementation, helping organizations connect data, documents, and workflows into truly executable AI capability.',
      },
      tabs: {
        who: 'Company',
        mission: 'Mission',
        why: 'Why Us',
      },
      companyInfo: {
        name: 'Henan Zhiyun Weilai Technology Co., Ltd.',
        chineseName: 'Hongguan',
        englishName: 'WordsWave',
        vision: 'Make enterprise data easier to access, easier to use, and able to drive better decisions and execution.',
        software: 'WordsWave focuses on enterprise AI implementation around data querying, document processing, and workflow coordination. We help organizations connect fragmented information and systems into practical AI employee capability.',
        points: ['Enterprise AI employee solutions', 'Supports pilot validation and private deployment', 'Built for real operating workflows'],
        officeAlt: 'Company office',
      },
      mission: {
        title: 'Our Mission',
        description: 'We want enterprise data, documents, and workflows to become truly accessible, usable, and executable, so AI can evolve from an assistant into a working digital employee.',
        sections: [
          {
            title: 'Intelligent Parsing',
            summary: 'From unstructured documents to structured databases, we reorganize fragmented information into knowledge that can be searched, understood, and reused.',
            detail: 'AI structures documents, tables, and business data to extract key information, critical fields, and potential risks with less manual screening and rework.',
          },
          {
            title: 'Intelligent Processing',
            summary: 'AI should do more than understand information. It should query, summarize, classify, synchronize, and help move workflows forward.',
            detail: 'We focus on practical enterprise process fit so AI can operate inside real systems and deliver continuous feedback instead of staying inside a single chat window.',
          },
          {
            title: 'Decision Acceleration',
            summary: 'Compress fragmented and repetitive knowledge work into a shorter operational chain so teams can focus on higher-value judgment and execution.',
            detail: 'Whether the task is querying data, processing documents, or coordinating across systems, we aim to shorten the time between information and action.',
          },
        ],
      },
      why: {
        title: 'Why Choose Us',
        items: [
          { iconClass: 'fas fa-code', title: 'Scenario-first Delivery', description: 'We care not only about model capability, but whether it runs reliably in real enterprise environments.' },
          { iconClass: 'fas fa-industry', title: 'Industry Fit and Workflow Adaptation', description: 'Capabilities are configured around industry data structures, collaboration patterns, and compliance requirements.' },
          { iconClass: 'fas fa-user-shield', title: 'Enterprise-grade Security', description: 'Support permissions, audit trails, and private deployment for stricter security and compliance demands.' },
          { iconClass: 'fas fa-users', title: 'Long-term Optimization', description: 'From pilot validation to production rollout and later iteration, we support the full implementation journey.' },
        ],
      },
    },
    contact: {
      page: {
        badge: 'Contact',
        title: 'Contact WordsWave',
        description: 'Whether you are evaluating a scenario, planning a pilot, or preparing for private deployment, we can start with a focused conversation.',
      },
      banner: {
        title: 'Ready to welcome AI employees into your team?',
        subtitle: 'Book a product demo to see how AI employees can share work with your team.',
        button: 'Book Demo',
      },
      info: {
        badge: 'Contact',
        title: 'Questions or partnership needs?',
        description: 'Tell us what you need and we will reach out with a suitable demo and implementation approach.',
        note: 'We usually respond within 1 business day.',
        addressLabel: 'Address',
        addressValue: '12F East Zone, Suhe Center, Zhengzhou, Henan, China',
        emailLabel: 'Email',
        phoneLabel: 'Phone',
      },
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        company: 'Company',
        companyPlaceholder: 'Company name',
        email: 'Email',
        emailPlaceholder: 'email@company.com',
        industry: 'Industry',
        industryPlaceholder: 'Select an industry',
        message: 'What You Need',
        messagePlaceholder: 'Briefly describe your use case or what you would like to learn...',
        submitIdle: 'Send Request',
        submitLoading: 'Sending...',
        industries: [
          { value: 'finance', label: 'Finance' },
          { value: 'ecommerce', label: 'Ecommerce' },
          { value: 'datacenter', label: 'Data Center / IT Services' },
          { value: 'manufacturing', label: 'Manufacturing' },
          { value: 'education', label: 'Education' },
          { value: 'other', label: 'Other' },
        ],
      },
      mail: {
        subjectPrefix: 'WordsWave Inquiry',
        fieldLabels: {
          name: 'Name',
          company: 'Company',
          email: 'Email',
          industry: 'Industry',
          message: 'Request Details',
        },
      },
      notifications: {
        successTitle: 'Mail client opened',
        successMessage: 'Your details have been filled into the default mail client and are ready to send.',
        errorTitle: 'Unable to open mail client',
        errorMessage: 'Please send your inquiry directly to ywt000818@gmail.com.',
      },
    },
  },
};

function getStoredLocale() {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;

  const locale = window.localStorage.getItem(STORAGE_KEY);
  return locale && messages[locale] ? locale : DEFAULT_LOCALE;
}

function getValueByPath(source, path) {
  return path.split('.').reduce((current, key) => {
    if (current && Object.prototype.hasOwnProperty.call(current, key)) {
      return current[key];
    }

    return undefined;
  }, source);
}

export const localeState = reactive({
  locale: getStoredLocale(),
});

export function syncI18nMeta() {
  if (typeof document === 'undefined') return;

  const current = messages[localeState.locale] || messages[DEFAULT_LOCALE];
  document.documentElement.lang = localeState.locale === 'zh' ? 'zh-CN' : 'en';
  document.title = current.meta.title;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', current.meta.description);
  }
}

export function tm(path) {
  return getValueByPath(messages[localeState.locale], path) ?? getValueByPath(messages[DEFAULT_LOCALE], path);
}

export function t(path) {
  const value = tm(path);
  return typeof value === 'string' ? value : path;
}

export function setLocale(locale) {
  if (!messages[locale]) return;

  localeState.locale = locale;

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, locale);
  }

  syncI18nMeta();
}

export function toggleLocale() {
  setLocale(localeState.locale === 'zh' ? 'en' : 'zh');
}
