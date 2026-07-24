import { Bell, CalendarDays, Check, Gift, X } from "lucide-react";
import { useState } from "react";
import { MobileShell, PageTop } from "./_shared/GlowBookShell";

const notifications = [
  { title: "Randevu hatırlatması", text: "Hydrafacial randevuna 1 gün kaldı.", time: "2 saat önce", icon: CalendarDays, unread: true },
  { title: "Paket seansın güncellendi", text: "Işıltı Paketi’nde 4 seansın kaldı.", time: "Dün", icon: Check, unread: true },
  { title: "Sana özel fırsat", text: "Cilt bakımında bu haftaya özel ayrıcalığı keşfet.", time: "3 gün önce", icon: Gift, unread: false },
];

export function Notifications() {
  const [items, setItems] = useState(notifications);
  return <MobileShell active="Bildirimler"><PageTop title="Bildirimler" subtitle="Randevuların ve fırsatların burada." action={<button className="gb-icon-button" onClick={() => setItems([])} aria-label="Bildirimleri temizle"><X size={16}/></button>}/><div className="gb-soft-card gb-notice" style={{ marginBottom: 18 }}><span className="gb-mark" style={{ width: 38, height: 38, borderRadius: 13 }}><Bell size={17}/></span><div><h4>GlowBook’ta her şey kontrolünde</h4><p>Randevu değişikliklerini ve salon duyurularını kaçırma.</p></div></div>{items.length ? <div style={{ display: "grid", gap: 10 }}>{items.map(({ title, text, time, icon: Icon, unread }) => <article className="gb-card" key={title} style={{ padding: 14, display: "flex", gap: 11, alignItems: "flex-start" }}><span className="gb-mark" style={{ width: 38, height: 38, borderRadius: 13 }}><Icon size={16}/></span><div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><h3 style={{ margin: 0, fontSize: 12 }}>{title}</h3>{unread && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--gb-rose)", marginTop: 4 }} />}</div><p style={{ margin: "5px 0 7px", fontSize: 10, lineHeight: 1.45, color: "var(--gb-muted)" }}>{text}</p><span style={{ fontSize: 9, color: "var(--gb-muted)" }}>{time}</span></div></article>)}</div> : <div className="gb-soft-card" style={{ padding: 24, textAlign: "center", color: "var(--gb-muted)", fontSize: 11 }}>Yeni bildirimin yok.</div>}</MobileShell>;
}