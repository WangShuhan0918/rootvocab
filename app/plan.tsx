/**
 * 学习计划独立全屏视图（D23 · 2026-12-11；用户 2026-12-12 指定整页升为首页后保留）。
 *
 * 与首页（app/(tabs)/index.tsx）渲染同一组件，区别只在语境：
 *  - 本路由在根 Stack（无底部 tab 栏），故 `standalone` 保留顶部「← 返回首页」
 *    与 footer「返回首页」，供设置页跳转、旧链接/收藏直接进入；
 *  - 首页语境由 tab 栏导航，不渲染自指的返回链。
 *
 * 视图本体在 src/components/StudyPlanScreen.tsx。
 */
import StudyPlanScreen from '@/components/StudyPlanScreen';

export default function PlanScreen() {
  return <StudyPlanScreen standalone />;
}
