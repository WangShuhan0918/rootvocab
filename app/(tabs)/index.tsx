/**
 * 首页 tab = 应用入口/登陆显示界面（用户 2026-12-12「把这个界面设置为登陆的显示界面」）。
 *
 * 此前首页 = 「今日复习」面板 + 全量根卡库；/plan 为独立配额预设页。
 * 调整后：学习计划整页升为首页（/ = 落地页第一屏），全量根卡库平移到词库 tab，
 * 消除「首页根列表 vs 词库简表」的重复陈列——首页管「今天做什么」，词库管「浏览与自由训练」。
 *
 * 视图本体在 src/components/StudyPlanScreen.tsx（与 /plan 同源，standalone=false 语境：
 * 不渲染「返回首页」自链，footer 为「浏览词库 / 调度设置」快捷链，底部 tab 栏即主导航）。
 */
import StudyPlanScreen from '@/components/StudyPlanScreen';

export default StudyPlanScreen;
