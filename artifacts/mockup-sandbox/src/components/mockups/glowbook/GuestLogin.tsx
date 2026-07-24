import { ArrowRight, CalendarDays, ChevronLeft, MapPin, Sparkles } from "lucide-react";
import { useState } from "react";
import { Brand } from "./_shared/GlowBookShell";

export function GuestLogin() {
  const [started, setStarted] = useState(false);
  return <main className="gb-auth gb-auth-guest">
    <div className="gb-auth-brand"><Brand/></div>
    <div className="gb-auth-card">
      <button className="gb-auth-back" aria-label="Geri dön"><ChevronLeft size={15}/> Geri dön</button>
      <div className="gb-auth-mark"><Sparkles size={21}/></div>
      <span className="gb-eyebrow">Hızlı başlangıç</span>
      <h1 className="gb-serif">Misafir olarak devam et.</h1>
      <p className="gb-auth-intro">Üye olmadan hizmetleri incele, uygun zamanı seç ve randevunu oluştur.</p>
      <div className="gb-guest-points"><div><CalendarDays size={16}/><span>Hızlı randevu<br/><small>Üyelik gerektirmez</small></span></div><div><MapPin size={16}/><span>Sana yakın salonlar<br/><small>Konumuna göre keşfet</small></span></div></div>
      <label>Adın<input placeholder="Adını yaz" /></label>
      <label>Telefon numaran<input type="tel" placeholder="05XX XXX XX XX" /></label>
      <button className="gb-button gb-button-primary gb-auth-submit" onClick={() => setStarted(true)}>{started ? "Hizmetleri Gör" : "Randevuya Başla"} <ArrowRight size={15}/></button>
      <p className="gb-auth-bottom">Randevularını kaydetmek ister misin? <button>Üye Ol</button></p>
    </div>
    <p className="gb-auth-foot">Güzelliği planlamanın en kolay yolu · Misafir deneyimi</p>
  </main>;
}