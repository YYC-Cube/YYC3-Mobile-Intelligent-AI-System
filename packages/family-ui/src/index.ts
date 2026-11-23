/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

// 🎨 YYC³ Family UI — 表现层
// 人从众曌众从人 · 亦师亦友亦伯乐

// Bindings
export {
  FamilyBinding,
  FamilyHomeBinding,
  FamilyChatBinding,
  AIAssistantBinding,
  EmotionRippleBinding,
  AchievementBinding,
  DynastyDashboardBinding,
  I18nBinding,
  AuthBinding,
} from './family-bindings/index.js';

// React Query — 数据请求层
export {
  QueryProvider,
  queryClient,
  useFamilyMembers,
  useFamilyActivities,
  useFamilyMessages,
  useSyncFamily,
  useFamilyDashboard,
  QUERY_KEYS,
} from './query/index.js';
export type { QueryProviderProps } from './query/index.js';

// Binding Types
export type {
  BindingStatus,
  FamilyBindingState,
  StateChangeCallback,
  EmotionChangeCallback,
  FamilyMemberCard,
  MembersChangeCallback,
  ChatMessage,
  MessageCallback,
  HistoryCallback,
  AssistantState,
  AssistantPosition,
  AssistantSession,
  RippleState,
  Achievement,
  AchievementProgress,
  AchievementCallback,
  DynastyDashboardState,
  SupportedLocale,
  TranslationEntry,
  I18nState,
  AuthState,
  AuthProvider,
  AuthUser,
  AuthSession,
} from './family-bindings/index.js';

// App Components
export {
  FamilyHome,
  FamilyChat,
  AIAssistant,
  EmotionRipple,
  EmotionRippleAnimator,
  AchievementPanel,
  DynastyDashboard,
} from './app/index.js';

// Dynasty 双架构 UI
export { DynastyRouter } from './dynasty/index.js';
export type { DynastyRouterProps } from './dynasty/index.js';

// App Component Types
export type {
  FamilyHomeProps,
  FamilyChatProps,
  AIAssistantProps,
  EmotionRippleProps,
  AchievementPanelProps,
  DynastyDashboardProps,
  ThemeSettingsProps,
} from './app/index.js';

// Theme
export {
  ThemeManager,
  LIGHT_THEME,
  DARK_THEME,
  DYNASTY_THEME,
  BUILT_IN_THEMES,
  themeToCSSVariables,
  applyThemeToDOM,
  removeThemeFromDOM,
  themeToStyleSheet,
} from './theme/index.js';

export type {
  ThemeConfig,
  ThemeColors,
  ThemeSpacing,
  ThemeBorderRadius,
  ThemeTypography,
  ThemeShadows,
  ThemeTransitions,
  ThemeLayout,
  ThemeAnimation,
  ThemeChangeCallback,
} from './theme/index.js';

// Persistence
export { LocalPersister } from './persistence/index.js';
