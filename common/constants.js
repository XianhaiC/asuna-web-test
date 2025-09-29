export const AuthProvider = {
  GOOGLE: "GOOGLE",
  APPLE: "APPLE",
  EMAIL: "EMAIL",
};

export const Gender = {
  MALE: "MALE",
  FEMALE: "FEMALE",
};

export const ColorMode = {
  DARK: "DARK",
  LIGHT: "LIGHT",
};

export const Avatars = [
  {
    avatar_id: "asuna",
    avatar_name: "Asuna",
    avatar_name_localized: "アスナ",
    vrm_url: "/vrm/asuna.vrm",
    preview_url: "/img/asuna_transparent.png",
    audio_preview_url: "/audio/asuna_preview.wav",
    gender: Gender.FEMALE,
  },
  {
    avatar_id: "satoshi",
    avatar_name: "Satoshi",
    avatar_name_localized: "サトシ",
    vrm_url: "/vrm/satoshi.vrm",
    preview_url: "/img/satoshi_transparent.png",
    audio_preview_url: "/audio/satoshi_preview.wav",
    gender: Gender.MALE,
  },
];

export const BackgroundColors = [
  {
    id: "default",
    colorMode: null,
  },
  // dark themes
  {
    id: "yellow.900",
    value: "#422006",
    colorMode: ColorMode.DARK,
  },
  {
    id: "orange.900",
    value: "#3b1106",
    colorMode: ColorMode.DARK,
  },
  {
    id: "pink.900",
    value: "#45061f",
    colorMode: ColorMode.DARK,
  },
  {
    id: "red.900",
    value: "#300c0c",
    colorMode: ColorMode.DARK,
  },
  {
    id: "teal.900",
    value: "#032726",
    colorMode: ColorMode.DARK,
  },
  {
    id: "green.900",
    value: "#042713",
    colorMode: ColorMode.DARK,
  },
  {
    id: "cyan.900",
    value: "#072a38",
    colorMode: ColorMode.DARK,
  },
  {
    id: "blue.900",
    value: "#14204a",
    colorMode: ColorMode.DARK,
  },
  {
    id: "purple.900",
    value: "#2f0553",
    colorMode: ColorMode.DARK,
  },

  // light themes
  {
    id: "red.100",
    value: "#fee2e2",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "pink.100",
    value: "#fce7f3",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "purple.100",
    value: "#f3e8ff",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "cyan.100",
    value: "#cffafe",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "blue.100",
    value: "#dbeafe",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "teal.100",
    value: "#ccfbf1",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "green.100",
    value: "#dcfce7",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "yellow.100",
    value: "#fef9c3",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "orange.100",
    value: "#ffedd5",
    colorMode: ColorMode.LIGHT,
  },
];

export const ModelFamily = {
  ANTHROPIC: "ANTHROPIC",
  DEEPSEEK: "DEEPSEEK",
  GEMINI: "GEMINI",
  GROK: "GROK",
  KIMI: "KIMI",
  META: "META",
  OPENAI: "OPENAI",
  QWEN: "QWEN",
};

export const ModelFamilyName = {
  [ModelFamily.ANTHROPIC]: "Anthropic",
  [ModelFamily.DEEPSEEK]: "DeepSeek",
  [ModelFamily.GEMINI]: "Google",
  [ModelFamily.GROK]: "xAI",
  [ModelFamily.KIMI]: "Moonshot AI",
  [ModelFamily.META]: "Meta Platforms",
  [ModelFamily.OPENAI]: "OpenAI",
  [ModelFamily.QWEN]: "Alibaba",
};

export const SubscriptionTier = {
  FREE: "FREE",
  PRO: "PRO",
  ULTRA: "ULTRA",
};

export const Models = [
  // meta
  {
    model_id: "us.meta.llama4-maverick-17b-instruct-v1:0",
    model_name: "Llama 4 Maverick 17B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.PRO,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama4-scout-17b-instruct-v1:0",
    model_name: "Llama 4 Scout 17B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.PRO,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-3-70b-instruct-v1:0",
    model_name: "Llama 3.3 Instruct 70B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.PRO,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-2-90b-instruct-v1:0",
    model_name: "Llama 3.2 Instruct 90B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.PRO,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-2-11b-instruct-v1:0",
    model_name: "Llama 3.2 Instruct 11B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-2-3b-instruct-v1:0",
    model_name: "Llama 3.2 Instruct 3B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-2-1b-instruct-v1:0",
    model_name: "Llama 3.2 Instruct 1B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-1-405b-instruct-v1:0",
    model_name: "Llama 3.1 Instruct 405B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-1-70b-instruct-v1:0",
    model_name: "Llama 3.1 Instruct 70B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },
  {
    model_id: "us.meta.llama3-1-8b-instruct-v1:0",
    model_name: "Llama 3.1 Instruct 8B",
    model_family: ModelFamily.META,
    subscription_tier: SubscriptionTier.FREE,
    tags: "meta,meta platforms",
  },

  // anthropic
  // {
  //   model_id: "us.anthropic.claude-opus-4-1-20250805-v1:0",
  //   model_name: "Claude Opus 4.1",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.ULTRA,
  //   tags: "anthropic",
  // },
  // {
  //   model_id: "us.anthropic.claude-opus-4-20250514-v1:0",
  //   model_name: "Claude Opus 4",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.ULTRA,
  //   tags: "anthropic",
  // },
  // {
  //   model_id: "us.anthropic.claude-sonnet-4-20250514-v1:0",
  //   model_name: "Claude Sonnet 4",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "anthropic",
  // },
  // {
  //   model_id: "us.anthropic.claude-3-7-sonnet-20250219-v1:0",
  //   model_name: "Claude Sonnet 3.7",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "anthropic",
  // },
  // {
  //   model_id: "us.anthropic.claude-3-5-sonnet-20240620-v1:0",
  //   model_name: "Claude Sonnet 3.5",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "anthropic",
  // },
  // {
  //   model_id: "us.anthropic.claude-3-5-sonnet-20241022-v2:0",
  //   model_name: "Claude Sonnet 3.5 v2",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "anthropic",
  // },
  {
    model_id: "us.anthropic.claude-3-5-haiku-20241022-v1:0",
    model_name: "Claude Haiku 3.5",
    model_family: ModelFamily.ANTHROPIC,
    subscription_tier: SubscriptionTier.FREE,
    tags: "anthropic",
  },
  // {
  //   model_id: "us.anthropic.claude-3-opus-20240229-v1:0",
  //   model_name: "Claude Opus 3",
  //   model_family: ModelFamily.ANTHROPIC,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "anthropic",
  // },
  {
    model_id: "us.anthropic.claude-3-sonnet-20240229-v1:0",
    model_name: "Claude Sonnet 3",
    model_family: ModelFamily.ANTHROPIC,
    subscription_tier: SubscriptionTier.PRO,
    tags: "anthropic",
  },
  {
    model_id: "us.anthropic.claude-3-haiku-20240307-v1:0",
    model_name: "Claude Haiku 3",
    model_family: ModelFamily.ANTHROPIC,
    subscription_tier: SubscriptionTier.FREE,
    tags: "anthropic",
  },

  // openai
  // {
  //   model_id: "openai.gpt-oss-120b-1:0",
  //   model_name: "GPT OSS 120B",
  //   model_family: ModelFamily.OPENAI,
  //   subscription_tier: SubscriptionTier.FREE,
  //   tags: "openai",
  // },
  // {
  //   model_id: "openai.gpt-oss-20b-1:0",
  //   model_name: "GPT OSS 20B",
  //   model_family: ModelFamily.OPENAI,
  //   subscription_tier: SubscriptionTier.FREE,
  //   tags: "openai",
  // },

  // deepseek
  // {
  //   model_id: "deepseek.r1-v1:0",
  //   model_name: "Deepseek R1",
  //   model_family: ModelFamily.DEEPSEEK,
  //   subscription_tier: SubscriptionTier.PRO,
  //   tags: "",
  // },
  // {
  //   model_id: "deepseek.v3-v1:0",
  //   model_name: "Deepseek V3.1",
  //   model_family: ModelFamily.DEEPSEEK,
  //   subscription_tier: SubscriptionTier.FREE,
  //   tags: "",
  // },

  // qwen
  {
    model_id: "qwen.qwen3-coder-480b-a35b-v1:0",
    model_name: "Qwen3 Coder 480B",
    model_family: ModelFamily.QWEN,
    subscription_tier: SubscriptionTier.FREE,
    tags: "alibaba",
  },
  {
    model_id: "qwen.qwen3-235b-a22b-2507-v1:0",
    model_name: "Qwen3 235B",
    model_family: ModelFamily.QWEN,
    subscription_tier: SubscriptionTier.FREE,
    tags: "alibaba",
  },
  {
    model_id: "qwen.qwen3-coder-30b-a3b-v1:0",
    model_name: "Qwen3 Coder 30B",
    model_family: ModelFamily.QWEN,
    subscription_tier: SubscriptionTier.FREE,
    tags: "alibaba",
  },
  {
    model_id: "qwen.qwen3-32b-v1:0",
    model_name: "Qwen3 32B",
    model_family: ModelFamily.QWEN,
    subscription_tier: SubscriptionTier.FREE,
    tags: "alibaba",
  },
];

export const Language = {
  EN_US: "en-US",
  ZH_CN: "zh-CN",
  JA_JP: "ja-JP",
  KO_KR: "ko-KR",
  TH_TH: "th-TH",
  VI_VN: "vi-VN",
  FR_FR: "fr-FR",
  ES_ES: "es-ES",
  IT_IT: "it-IT",
  PT_BR: "pt-BR",
  DE_DE: "de-DE",
  RU_RU: "ru-RU",
};

export const Languages = [
  {
    id: Language.EN_US,
    name: "English",
  },
  {
    id: Language.ZH_CN,
    name: "中文",
  },
  {
    id: Language.JA_JP,
    name: "日本語",
  },
  {
    id: Language.KO_KR,
    name: "한국어",
  },
  {
    id: Language.TH_TH,
    name: "ภาษาไทย",
  },
  {
    id: Language.VI_VN,
    name: "Tiếng Việt",
  },
  {
    id: Language.FR_FR,
    name: "Français",
  },
  {
    id: Language.ES_ES,
    name: "Español",
  },
  {
    id: Language.IT_IT,
    name: "Italiano",
  },
  {
    id: Language.PT_BR,
    name: "Português",
  },
  {
    id: Language.DE_DE,
    name: "Deutsch",
  },
  {
    id: Language.RU_RU,
    name: "Русский",
  },
];
