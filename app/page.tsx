// 启用客户端交互
"use client";

// 导入图片组件
import Image from "next/image";
// 导入事件类型
import type { FormEvent, ReactNode } from "react";
// 导入状态方法
import { useState } from "react";
// 导入页面图标
import {
  CalendarCheck,
  Cat,
  Clock,
  Eye,
  HandHeart,
  Heart,
  ListChecks,
  MapPin,
  Menu,
  MessageCircle,
  PawPrint,
  Phone,
  Scissors,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";

// 定义图标类型
type IconValue = ReactNode;

// 定义导航链接
const navLinks = [
  // 首页导航
  ["#home", "首页"],
  // 服务导航
  ["#services", "服务项目"],
  // 价格导航
  ["#pricing", "价格套餐"],
  // 环境导航
  ["#gallery", "环境展示"],
  // 评价导航
  ["#reviews", "客户评价"],
  // 联系导航
  ["#contact", "预约咨询"],
];

// 定义服务数据
const services = [
  // 基础洗护
  { icon: <Sparkles />, title: "基础洗护", text: "适合日常清洁、轻度异味和换季掉毛护理。", target: "猫咪、小中大型犬", items: "洗澡、吹干、梳毛、耳道清洁、脚底毛检查", time: "60 - 120 分钟" },
  // 美容修剪
  { icon: <Scissors />, title: "精致美容修剪", text: "适合需要造型、毛发修整和轮廓整理的宠物。", target: "贵宾、比熊、雪纳瑞、长毛犬", items: "全套洗护、造型设计、面部修剪、脚圆修整", time: "120 - 180 分钟" },
  // 猫咪护理
  { icon: <Cat />, title: "猫咪专属护理", text: "采用低压安抚流程，尽量降低陌生环境带来的紧张感。", target: "短毛猫、长毛猫、轻度打结猫咪", items: "梳毛、洗护、烘干、指甲修剪、毛结处理", time: "90 - 150 分钟" },
  // 宠物护理
  { icon: <Heart />, title: "宠物 SPA", text: "适合毛发干枯、皮肤易干和需要滋养护理的宠物。", target: "长毛犬、老年宠物、皮毛干燥宠物", items: "深层清洁、滋养护理、舒缓按摩、毛发养护", time: "90 - 160 分钟" },
  // 口腔清洁
  { icon: <Smile />, title: "牙齿清洁", text: "适合有轻度口腔异味、牙渍和日常口腔护理需求的宠物。", target: "配合度较高的猫咪和狗狗", items: "口腔检查、温和清洁、护理建议", time: "20 - 40 分钟" },
  // 细节护理
  { icon: <HandHeart />, title: "耳道与指甲护理", text: "适合日常细节维护，降低抓伤、打滑和耳道异味问题。", target: "所有猫狗，尤其幼宠和老年宠物", items: "耳道清洁、指甲修剪、脚底毛修整", time: "20 - 45 分钟" },
];

// 定义价格数据
const prices = [
  // 基础套餐
  { title: "基础清爽套餐", hot: false, rows: [["小型犬 / 猫咪", "88 元起"], ["中型犬", "128 元起"], ["大型犬", "188 元起"]] },
  // 推荐套餐
  { title: "精致美容套餐", hot: true, rows: [["小型犬", "168 元起"], ["中型犬", "228 元起"], ["大型犬", "328 元起"]] },
  // 高阶套餐
  { title: "豪华 SPA 套餐", hot: false, rows: [["小型犬 / 猫咪", "268 元起"], ["中型犬", "368 元起"], ["大型犬", "468 元起"]] },
];

// 定义优势数据
const reasons = [
  // 消毒优势
  { icon: <ShieldCheck />, title: "一客一消毒", text: "工具、浴缸和美容台按批次消毒，降低交叉接触风险。" },
  // 流程优势
  { icon: <Eye />, title: "透明护理流程", text: "护理前确认需求，护理中记录毛发和皮肤异常。" },
  // 人员优势
  { icon: <UserCheck />, title: "经验美容师", text: "熟悉常见品种毛发特点，能给出日常养护建议。" },
  // 环境优势
  { icon: <Heart />, title: "舒适低压环境", text: "预约制减少等待，独立护理区帮助宠物保持放松。" },
];

// 定义图库数据
const gallery = [
  // 洗护区域
  ["/images/wash-area.jpg", "洗护区"],
  // 美容区域
  ["/images/grooming-table.jpg", "美容台"],
  // 等候区域
  ["/images/waiting-area.jpg", "等候区"],
  // 猫咪区域
  ["/images/cat-care.jpg", "猫咪护理区"],
  // 消毒区域
  ["/images/disinfection.jpg", "消毒设备"],
  // 合影区域
  ["/images/photo-wall.jpg", "宠物合影墙"],
];

// 定义评价数据
const reviews = [
  // 第一条评价
  ["林女士和布丁", "店里很干净，美容师会先确认皮肤情况。布丁洗完香香的，回家也没有挠痒。"],
  // 第二条评价
  ["周先生和可乐", "修剪效果很自然，价格提前说清楚。接狗时还讲了耳朵护理和梳毛频率。"],
  // 第三条评价
  ["陈小姐和米粒", "我家猫比较胆小，这次护理过程很温柔。没有强行操作，回家状态也很放松。"],
];

// 渲染页面
export default function Home() {
  // 保存菜单状态
  const [menuOpen, setMenuOpen] = useState(false);
  // 处理表单提交
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // 阻止默认提交
    event.preventDefault();
    // 读取表单数据
    const data = new FormData(event.currentTarget);
    // 读取姓名
    const name = String(data.get("name") || "").trim();
    // 读取电话
    const phone = String(data.get("phone") || "").trim();
    // 校验必填信息
    if (!name || !phone) {
      // 提示补全信息
      alert("请填写姓名和手机号");
      // 结束提交流程
      return;
    }
    // 提示提交成功
    alert("预约信息已收到，我们会尽快联系您。");
    // 重置表单内容
    event.currentTarget.reset();
  };
  // 渲染首页内容
  return (
    // 首页容器
    <>
      {/* 顶部导航 */}
      <header className="nav">
        {/* 导航内部 */}
        <div className="container nav-inner">
          {/* 品牌链接 */}
          <a className="logo" href="#home"><PawPrint size={26} />萌爪宠物洗护</a>
          {/* 移动菜单按钮 */}
          <button className="burger" type="button" aria-label="展开菜单" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20} /></button>
          {/* 导航菜单 */}
          <nav className={`menu ${menuOpen ? "open" : ""}`}>
            {/* 渲染导航链接 */}
            {navLinks.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            {/* 渲染预约按钮 */}
            <a className="btn primary" href="#contact" onClick={() => setMenuOpen(false)}>立即预约</a>
          </nav>
        </div>
      </header>
      {/* 首屏区域 */}
      <main id="home" className="hero">
        {/* 首屏网格 */}
        <div className="container hero-grid">
          {/* 首屏文案 */}
          <div><p className="kicker">PawCare Studio · 预约制宠物洗护门店</p><h1>给毛孩子一次舒服又安心的洗护体验</h1><p className="lead">专业洗澡、美容修剪、SPA 护理和驱虫护理，一站式宠物洗护服务。每只宠物单独建档，护理前确认毛发、皮肤和性格状态。</p><div className="actions"><a className="btn primary" href="#contact"><CalendarCheck size={18} />立即预约</a><a className="btn secondary" href="#services"><ListChecks size={18} />查看服务</a></div><div className="tags"><span>专业美容师</span><span>透明消毒</span><span>预约制服务</span><span>猫狗皆可</span></div></div>
          {/* 首屏图片 */}
          <div className="pet-card"><Image src="/images/hero-pet-grooming.jpg" alt="宠物洗护中的狗狗" width={760} height={560} priority /><div className="hero-panel"><div><strong>今日可约</strong><span>10:00 - 20:00</span></div><div><strong>4.9 分</strong><span>到店评价</span></div><div><strong>1200+</strong><span>宠物服务经验</span></div></div></div>
        </div>
      </main>
      {/* 服务区域 */}
      <ContentSection id="services" title="服务项目" text="按宠物体型、毛量和状态安排护理流程，减少等待和应激。"><div className="grid cols-3">{services.map((item) => <ServiceCard key={item.title} {...item} />)}</div></ContentSection>
      {/* 价格区域 */}
      <ContentSection id="pricing" title="价格套餐" text="按体型清晰报价，进店前先了解基础区间。" soft><div className="grid cols-3">{prices.map((item) => <PriceCard key={item.title} {...item} />)}</div><p className="note">具体价格根据体型、毛量、打结和护理难度调整。</p></ContentSection>
      {/* 优势区域 */}
      <ContentSection id="why" title="为什么选择我们" text="让每一次洗护都有清晰标准和稳定体验。"><div className="grid cols-4">{reasons.map((item) => <SimpleCard key={item.title} {...item} />)}</div></ContentSection>
      {/* 图库区域 */}
      <ContentSection id="gallery" title="环境展示" text="真实门店分区，洗护、美容、等候和消毒流程清晰可见。" soft><div className="grid gallery">{gallery.map(([src, label]) => <div className="photo" key={src}><Image src={src} alt={label} width={520} height={340} /><span>{label}</span></div>)}</div></ContentSection>
      {/* 评价区域 */}
      <ContentSection id="reviews" title="客户评价" text="真实照护体验，来自附近宠物家庭。"><div className="grid cols-3">{reviews.map(([name, text]) => <div className="card" key={name}><div className="stars">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}</div><h3>{name}</h3><p>{text}</p></div>)}</div></ContentSection>
      {/* 联系区域 */}
      <section id="contact" className="soft"><div className="container contact"><ContactInfo /><AppointmentForm onSubmit={handleSubmit} /></div></section>
      {/* 页脚区域 */}
      <Footer />
    </>
  );
}

// 定义区块入参
function ContentSection({ id, title, text, soft, children }: { id: string; title: string; text: string; soft?: boolean; children: ReactNode }) {
  // 渲染内容区块
  return <section id={id} className={soft ? "soft" : undefined}><div className="container"><div className="section-head"><h2>{title}</h2><p>{text}</p></div>{children}</div></section>;
}

// 渲染服务卡片
function ServiceCard({ icon, title, text, target, items, time }: { icon: IconValue; title: string; text: string; target: string; items: string; time: string }) {
  // 返回服务卡片
  return <div className="card"><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p><div className="service-meta"><div><b>适合对象</b><span>{target}</span></div><div><b>包含项目</b><span>{items}</span></div><div><b>预计时长</b><span>{time}</span></div></div></div>;
}

// 渲染价格卡片
function PriceCard({ title, hot, rows }: { title: string; hot: boolean; rows: string[][] }) {
  // 返回价格卡片
  return <div className="card price-card">{hot && <span className="badge">推荐</span>}<h3>{title}</h3><ul className="price-list">{rows.map(([name, price]) => <li key={name}><span>{name}</span><strong>{price}</strong></li>)}</ul><a className={`btn ${hot ? "primary" : "secondary"}`} href="#contact">预约套餐</a></div>;
}

// 渲染通用卡片
function SimpleCard({ icon, title, text }: { icon: IconValue; title: string; text: string }) {
  // 返回通用卡片
  return <div className="card"><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p></div>;
}

// 渲染联系信息
function ContactInfo() {
  // 返回联系卡片
  return <div className="card"><div className="section-head left"><h2>预约咨询</h2><p>建议提前 1 天预约，高峰时段会优先安排已预约客户。</p></div><p className="info-row"><MapPin size={18} />上海市静安区萌爪路 88 号</p><p className="info-row"><Phone size={18} />021-8888-6666</p><p className="info-row"><Clock size={18} />周一至周日 10:00 - 20:00</p><p className="info-row"><MessageCircle size={18} />PawCare888</p></div>;
}

// 渲染预约表单
function AppointmentForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  // 返回表单内容
  return <form className="card" onSubmit={onSubmit}><div className="form-row"><input name="name" type="text" placeholder="姓名" /><input name="phone" type="tel" placeholder="手机号" /></div><div className="form-row"><label className="field"><span>宠物类型</span><select name="petType"><option>狗狗</option><option>猫咪</option><option>其他</option></select></label><label className="field"><span>宠物体型</span><select name="petSize"><option>小型</option><option>中型</option><option>大型</option><option>巨型</option></select></label></div><div className="form-row"><label className="field"><span>预约服务</span><select name="service"><option>基础洗护</option><option>精致美容修剪</option><option>猫咪专属护理</option><option>宠物 SPA</option><option>牙齿清洁</option><option>耳道与指甲护理</option></select></label><label className="field"><span>期望预约日期</span><input name="date" type="date" /></label></div><textarea name="note" placeholder="备注，例如宠物体重、品种、是否打结、性格特点" /><button className="btn primary" type="submit"><Send size={18} />提交预约</button></form>;
}

// 渲染页脚
function Footer() {
  // 返回页脚内容
  return <footer><div className="container"><div className="footer-grid"><div><a className="logo" href="#home"><PawPrint size={26} />萌爪宠物洗护</a><p>温暖、干净、专业的社区宠物洗护门店，为猫狗提供安心护理。</p></div><div><h3>快速链接</h3><p><a href="#services">服务项目</a></p><p><a href="#pricing">价格套餐</a></p><p><a href="#contact">预约咨询</a></p></div><div><h3>关注我们</h3><div className="social"><a href="#contact">微信</a><a href="#contact">微博</a><a href="#contact">咨询</a></div></div></div><div className="copy">© 2026 萌爪宠物洗护 PawCare Studio. All rights reserved.</div></div></footer>;
}
