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
          content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover"
        />

        {/* RNW 全高根链：#root/body/html{height:100%} + #root{display:flex}——
            漏掉它会导致 Tabs 场景高度为 0，页面只剩底部 tab 栏（文字在 DOM 里但不可见）。 */}
        <ScrollViewStyleReset />
        {headNodes}

        {/* PWA / iOS 添加到主屏幕 */}
        <meta name="theme-color" content="#D5B665" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="RootVocab" />

        {/* 阶段 0：搜索与社交分享预览（微信/即刻/小红书等抓 og 标签） */}
        <meta
          name="description"
          content="RootVocab：以词根为单位背单词。词源拆解 + 四选一盲测 + 间隔复习，面向 GRE/GMAT/考研的高阶词汇训练器。打开即用，可添加到主屏幕。"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="RootVocab" />
        <meta property="og:title" content="RootVocab · 词根记忆训练器" />
        <meta
          property="og:description"
          content="以词根为单位背单词：词源拆解 + 盲测 + 间隔复习，打开即用，可添加到主屏幕。"
        />
        <meta property="og:url" content="https://rootvocab.expo.app/" />
        <meta property="og:image" content="https://rootvocab.expo.app/icon-512.png" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="RootVocab · 词根记忆训练器" />
        <meta
          name="twitter:description"
          content="以词根为单位背单词：词源拆解 + 盲测 + 间隔复习，打开即用。"
        />
        <meta name="twitter:image" content="https://rootvocab.expo.app/icon-512.png" />
        <link rel="canonical" href="https://rootvocab.expo.app/" />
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
