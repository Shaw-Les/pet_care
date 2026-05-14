// 导入元数据类型
import type { Metadata } from "next";
// 导入全局样式
import "./globals.css";

// 设置页面元信息
export const metadata: Metadata = {
  // 设置页面标题
  title: "萌爪宠物洗护 PawCare Studio",
  // 设置页面描述
  description: "预约制宠物洗护门店，提供洗澡、美容修剪、猫咪护理和宠物 SPA。",
};

// 定义根布局入参
type RootLayoutProps = {
  // 接收页面内容
  children: React.ReactNode;
};

// 渲染根布局
export default function RootLayout({ children }: RootLayoutProps) {
  // 返回页面骨架
  return (
    // 设置中文页面
    <html lang="zh-CN">
      {/* 渲染主体内容 */}
      <body>{children}</body>
    </html>
  );
}
