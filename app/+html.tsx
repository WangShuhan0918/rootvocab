/**
 * Web 根 HTML（M5 · PWA，iPhone 添加到主屏幕）。
 *
 * ⚠️ SDK 58 契约（见 @expo/cli/static/template/+html.tsx）：
 * 必须调用 useServerDocumentContext() 并渲染 {headNodes} / {bodyNodes}——
 * bodyNodes 承载 app 的 script 注入。漏掉它会导致整页无 JS（App 变静态死页）。
 * 此文件 server-only，client bundle 会剥离。
 */
import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';

export default function Root({ children }: { children: React.ReactNode }) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();

  return (
    <html lang="zh-CN" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
        />

        {/* RNW 全高根链：#root/body/html{height:100%} + #root{display:flex}——
            漏掉它会导致 Tabs 场景高度为 0，页面只剩底部 tab 栏（文字在 DOM 里但不可见）。 */}
        <ScrollViewStyleReset />
        {headNodes}

        {/* PWA / iOS 添加到主屏幕 */}
        <meta name="theme-color" content="#2563EB" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="RootVocab" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
