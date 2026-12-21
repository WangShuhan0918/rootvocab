import { StyleSheet } from 'react-native';

/**
 * 全站滚动内容限宽列：宽屏（桌面浏览器）居中 720px 内，手机端不受影响。
 * 用法：contentContainerStyle={[styles.content, SCREEN_COLUMN]}
 */
export const SCREEN_COLUMN = StyleSheet.create({
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
}).column;
