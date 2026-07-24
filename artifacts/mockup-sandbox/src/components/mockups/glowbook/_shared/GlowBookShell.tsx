import { Bell, CalendarDays, Check, ChevronRight, Clock3, Heart, Home, Menu, Search, Sparkles, Users, X } from "lucide-react";
import type { ReactNode } from "react";
import "./glowbook.css";

export const imagePath = (name: string) => `/__mockup/images/${name}`;

export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="gb-brand"><span className="gb-mark"><Sparkles /></span>{!compact && <span>GlowBook</span>}</div>;
}

export function MobileShell({ children, active = "Ana Sayfa" }: { children: ReactNode; active?: string }) {
  const items = [
    { label: "Ana Sayfa", icon: Home },
    { label: "Keşfet", icon: Search },
    { label: "Randevular", icon: CalendarDays },
    { label: "Bildirimler", icon: Bell },
    { label: "Profil", icon: Users },
  ];
  return <div className="gb-mobile-frame"><div className="gb-mobile-inner">{children}</div><div className="gb-bottom-nav">{items.map(({ label, icon: Icon }) => <button key={label} className={active === label ? "active" : ""} onClick={() => undefined}><Icon /><span>{label}</span></button>)}</div></div>;
}

export function PageTop({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="gb-mobile-top"><div><h1 className="gb-mobile-title gb-serif">{title}</h1>{subtitle && <p className="gb-mobile-subtitle">{subtitle}</p>}</div>{action}</div>;
}

export function MobileBack({ onClick }: { onClick?: () => void }) {
  return <button className="gb-icon-button" onClick={onClick}><ChevronRight style={{ transform: "rotate(180deg)" }} /></button>;
}

export function Toast({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return <div className="gb-soft-card" style={{ padding: 13, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15, fontSize: 11, color: "var(--gb-rose)" }}><span>{children}</span><button className="gb-link-button" onClick={onClose}><X size={14} /></button></div>;
}

export const CheckMark = () => <span className="gb-check"><Check size={12} /></span>;
export const TimeIcon = () => <Clock3 size={13} />;
export const BellButton = () => <button className="gb-icon-button" onClick={() => undefined}><Bell size={17} /></button>;