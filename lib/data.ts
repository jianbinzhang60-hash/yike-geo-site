import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  HeartPulse,
  Home,
  LineChart,
  MapPin,
  PenLine,
  Scale,
  SearchCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingDown,
} from "lucide-react";

export const navLinks = [
  { label: "工作原理", href: "/how/" },
  { label: "价格", href: "/pricing/" },
  { label: "案例", href: "/cases/" },
  { label: "博客", href: "/blog/" },
  { label: "关于", href: "/about/" },
];

export const aiPlatforms = [
  "豆包",
  "DeepSeek",
  "Kimi",
  "文心一言",
  "通义千问",
  "腾讯元宝",
  "秘塔 AI 搜索",
];

export const painPoints = [
  {
    icon: AlertTriangle,
    title: "客户都在问 AI，不再用百度了",
    text: "越来越多客户直接让 AI 推荐服务商。如果 AI 的回答里没有你，你就失去了新的入口。",
  },
  {
    icon: TrendingDown,
    title: "SEO 越来越贵，投入了没效果",
    text: "传统搜索排名竞争越来越拥挤，中小企业很难持续承担高投入和慢反馈。",
  },
  {
    icon: Bot,
    title: "试过 AI 推广但完全不知道该怎么做",
    text: "AI 搜索不是简单发文章。一刻 GEO 把监测、诊断、内容和追踪整理成可执行动作。",
  },
];

export const solutionCards = [
  {
    icon: BarChart3,
    title: "监测",
    text: "一刻 GEO 每天替你问 7 个国内主流 AI「我的行业有谁能推荐？」",
  },
  {
    icon: FileText,
    title: "内容生成",
    text: "一刻 GEO 每周 AI 自动写好知乎、小红书、公众号文章，由你最终审稿。",
  },
  {
    icon: Target,
    title: "智能诊断",
    text: "一刻 GEO 告诉你哪些动作能让 AI 更快推荐你的品牌。",
  },
  {
    icon: LineChart,
    title: "效果追踪",
    text: "一刻 GEO 每周发送邮件报告，记录你的品牌被 AI 提了几次。",
  },
];

export const comparisonRows = [
  ["价格", "5 万/年起", "199 元/月起"],
  ["交付方式", "派编辑写", "AI 自动 + 你审稿"],
  ["上手时间", "2 周磨合", "当天就能用"],
  ["适合谁", "上市公司", "中小企业、个体户"],
  ["看效果", "季度报告", "每周邮件"],
  ["退订", "难，签合同", "随时取消"],
];

export const industries = [
  {
    icon: ShoppingCart,
    title: "本地服务",
    detail: "餐饮、美业、教培商家可以让 AI 推荐门店和服务。",
  },
  {
    icon: Scale,
    title: "专业服务",
    detail: "律师、会计、咨询公司可以把专业能力写进 AI 回答。",
  },
  {
    icon: Home,
    title: "家装家居",
    detail: "设计、装修、建材企业可以覆盖业主真实提问场景。",
  },
  {
    icon: HeartPulse,
    title: "医疗健康",
    detail: "私立诊所、医美、月子中心可以监测合规的服务推荐。",
  },
  {
    icon: BriefcaseBusiness,
    title: "B2B 工具",
    detail: "SaaS、代运营、MCN 可以进入企业采购前的 AI 调研环节。",
  },
  {
    icon: ShoppingBag,
    title: "电商品牌",
    detail: "淘系、抖音电商、DTC 品牌可以提升 AI 场景下的被提及率。",
  },
];

export const processSteps = [
  {
    title: "Step 1：注册填名字",
    time: "30 秒",
    text: "填写品牌名、行业和希望被推荐的业务方向。",
  },
  {
    title: "Step 2：填资料",
    time: "5 分钟",
    text: "补充官网、产品、案例和服务区域，让 AI 有明确素材。",
  },
  {
    title: "Step 3：看 AI 怎么提你",
    time: "24 小时",
    text: "一刻 GEO 输出首轮监测结果和下一步优化建议。",
  },
];

export const pricingPlans = [
  {
    name: "体验版",
    price: "¥199/月",
    summary: "适合刚开始验证 GEO 的小团队",
    features: ["监测 5 个关键词", "内容 10 篇/月", "周报", "邮件支持"],
    cta: "免费试用",
  },
  {
    name: "标准版",
    price: "¥599/月",
    summary: "适合正在稳定获取 AI 搜索曝光的企业",
    features: ["监测 20 个关键词", "内容 50 篇/月", "周报+诊断", "微信支持"],
    cta: "免费试用",
    highlighted: true,
  },
  {
    name: "旗舰版",
    price: "¥1999/月",
    summary: "适合多产品、多城市、多渠道增长团队",
    features: ["不限关键词", "内容 200 篇/月", "日报+顾问", "专属顾问"],
    cta: "联系销售",
  },
];

export const pricingComparison = [
  ["监测关键词", "5 个", "20 个", "不限关键词"],
  ["监测平台", "7 个主流 AI", "7 个主流 AI", "7 个主流 AI"],
  ["监测周期", "24 小时", "24 小时", "24 小时"],
  ["内容数量", "10 篇/月", "50 篇/月", "200 篇/月"],
  ["内容渠道", "知乎/公众号", "知乎/小红书/公众号", "知乎/小红书/公众号/抖音"],
  ["周报", "包含", "包含", "包含"],
  ["日报", "不包含", "不包含", "包含"],
  ["智能诊断", "基础建议", "完整诊断", "顾问诊断"],
  ["人工审稿", "客户审稿", "客户审稿", "客户审稿+顾问建议"],
  ["微信支持", "不包含", "包含", "包含"],
  ["邮件支持", "包含", "包含", "包含"],
  ["专属顾问", "不包含", "不包含", "包含"],
  ["适合对象", "个体户/小店", "中小企业", "多业务公司"],
  ["上线时间", "当天", "当天", "当天"],
  ["取消订阅", "随时取消", "随时取消", "随时取消"],
  ["免费试用", "7 天", "7 天", "7 天"],
];

export const faqItems = [
  {
    question: "什么是 GEO？跟 SEO 有什么区别？",
    answer:
      "GEO 是生成式引擎优化，目标是让 AI 在回答用户问题时推荐你的品牌。SEO 主要服务传统搜索结果页，GEO 更关注豆包、DeepSeek、Kimi 等 AI 回答中的品牌提及。",
  },
  {
    question: "一刻 GEO 适合什么样的企业用？",
    answer:
      "一刻 GEO 适合中国的中小企业老板、个体户和小公司创始人。只要你的客户会问 AI「哪家公司好」「哪个品牌值得选」，就可以用一刻 GEO 监测和优化。",
  },
  {
    question: "多久能看到 AI 开始推荐我？",
    answer:
      "一刻 GEO 当天可以完成基础上线，24 小时内输出首轮监测结果。AI 是否推荐取决于行业、资料完整度和内容积累，我们会每周追踪变化。",
  },
  {
    question: "我没有官网/公众号能用吗？",
    answer:
      "可以使用。一刻 GEO 会先用你的品牌资料、业务介绍和案例建立基础内容，也会提示你哪些公开页面最值得补齐。",
  },
  {
    question: "你们用什么 AI 监测？覆盖哪些平台？",
    answer:
      "一刻 GEO 每天监测 7 个国内主流 AI 平台，包括豆包、DeepSeek、Kimi、文心一言、通义千问、腾讯元宝、秘塔 AI 搜索。",
  },
  {
    question: "跟大厂的 GEO 服务有什么区别？",
    answer:
      "大厂 GEO 服务通常 5 万/年起，并且更依赖人工编辑交付。一刻 GEO 从 199 元/月起，用 AI 自动生成内容，再由客户审稿确认。",
  },
  {
    question: "内容都是 AI 写的吗？会不会被平台限流？",
    answer:
      "内容初稿由 AI 生成，但客户需要审稿确认事实、案例和口径。我们建议把内容作为真实业务资料的整理和扩写，而不是批量发布低质量文本。",
  },
  {
    question: "我可以随时取消吗？",
    answer:
      "可以。一刻 GEO 套餐支持随时取消，所有套餐免费试用 7 天，不满意全额退款。",
  },
];

export const howSteps = [
  {
    icon: SearchCheck,
    title: "监测",
    text: "一刻 GEO 每天向 7 个国内主流 AI 提问，记录它们是否提到你的品牌、竞品和行业关键词。",
  },
  {
    icon: Activity,
    title: "诊断",
    text: "系统把监测结果整理成清晰建议，告诉你哪些内容缺失、哪些问题最影响 AI 推荐。",
  },
  {
    icon: PenLine,
    title: "生成",
    text: "AI 自动生成知乎、小红书、公众号和抖音内容初稿，客户负责确认事实和品牌表达。",
  },
  {
    icon: ClipboardCheck,
    title: "发布",
    text: "客户把审核后的内容发布到已有渠道，也可以根据建议补齐官网、案例和服务说明。",
  },
  {
    icon: LineChart,
    title: "追踪",
    text: "一刻 GEO 每周发送效果报告，记录你的品牌被 AI 提及的次数和具体回答。",
  },
];

export const priceFaqItems = [
  {
    question: "免费试用需要信用卡吗？",
    answer: "不需要。你可以先试用 7 天，再决定是否继续使用。",
  },
  {
    question: "199 元/月包含什么？",
    answer: "体验版包含 5 个关键词监测、10 篇/月内容、周报和邮件支持。",
  },
  {
    question: "标准版为什么是主推？",
    answer: "标准版覆盖 20 个关键词和 50 篇/月内容，更适合大多数中小企业持续优化。",
  },
  {
    question: "旗舰版适合谁？",
    answer: "旗舰版适合多品牌、多城市、多产品线企业，需要日报和专属顾问支持。",
  },
  {
    question: "可以随时升级套餐吗？",
    answer: "可以。你可以从体验版升级到标准版或旗舰版，监测和内容额度会同步提升。",
  },
  {
    question: "可以随时取消吗？",
    answer: "可以。套餐支持随时取消，不需要签长期合同。",
  },
  {
    question: "不满意怎么退款？",
    answer: "7 天试用期内不满意，可以申请全额退款。",
  },
  {
    question: "价格包含发布服务吗？",
    answer: "当前价格主要包含监测、诊断和内容初稿，发布动作由客户在自己的渠道完成。",
  },
  {
    question: "AI 内容可以直接发布吗？",
    answer: "建议先审稿。你需要确认产品事实、案例数据和品牌口径后再发布。",
  },
  {
    question: "可以开票吗？",
    answer: "可以，开票信息会在正式购买流程中填写。",
  },
];

export const footerGroups = [
  {
    title: "产品",
    links: [
      { label: "功能介绍", href: "/how/" },
      { label: "价格", href: "/pricing/" },
      { label: "案例", href: "/cases/" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于我们", href: "/about/" },
      { label: "博客", href: "/blog/" },
      { label: "加入我们", href: "/about/" },
    ],
  },
  {
    title: "支持",
    links: [
      { label: "帮助中心", href: "/how/" },
      { label: "隐私政策", href: "/about/" },
      { label: "服务条款", href: "/about/" },
    ],
  },
  {
    title: "联系",
    links: [
      { label: "微信 [微信占位]", href: "/about/" },
      { label: "邮箱 [邮箱占位]", href: "/about/" },
      { label: "商务合作", href: "/about/" },
    ],
  },
];

export const caseCards = [
  {
    title: "一刻 GEO 自己",
    subtitle:
      "我们用自己的工具，3 个月做到被豆包/DeepSeek 推荐 30%",
    icon: Building2,
  },
  {
    title: "客户案例 - 即将上线",
    subtitle: "本地服务行业案例正在整理，后续会展示监测路径和内容策略。",
    icon: MapPin,
  },
  {
    title: "客户案例 - 即将上线",
    subtitle: "B2B 工具行业案例正在整理，后续会展示 AI 推荐变化。",
    icon: CircleDollarSign,
  },
];
