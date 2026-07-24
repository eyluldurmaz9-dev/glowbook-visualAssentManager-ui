import { ArrowRight, Eye, EyeOff, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Brand } from "./_shared/GlowBookShell";

export function MemberLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return <main className="gb-auth">
    <div className="gb-auth-brand"><Brand/></div>
    <div className="gb-auth-card">
      <div className="gb-auth-mark"><Sparkles size={21}/></div>
      <span className="gb-eyebrow">GlowBook üye alanı</span>
      <h1 className="gb-serif">Tekrar hoş geldin.</h1>
      <p className="gb-auth-intro">Randevularını, paketlerini ve sana özel fırsatlarını tek yerden yönet.</p>
      {submitted && <div className="gb-auth-success"><ShieldCheck size={15}/> Giriş bilgilerin kontrol ediliyor.</div>}
      <label>E-posta adresi<input type="email" placeholder="ornek@mail.com" /><Mail size={15}/></label>
      <label>Şifre<div className="gb-auth-password"><input type={showPassword ? "text" : "password"} placeholder="Şifreni gir" /><button onClick={() => setShowPassword(!showPassword)} aria-label="Şifreyi göster">{showPassword ? <EyeOff size={15}/> : <Eye size={15}/>}</button></div></label>
      <button className="gb-auth-forgot">Şifremi Unuttum</button>
      <button className="gb-button gb-button-primary gb-auth-submit" onClick={() => setSubmitted(true)}>Giriş Yap <ArrowRight size={15}/></button>
      <div className="gb-auth-divider"><span>veya</span></div>
      <button className="gb-button gb-button-ghost gb-auth-alt">Misafir olarak devam et</button>
      <p className="gb-auth-bottom">Henüz üye değil misin? <button>Üye Ol</button></p>
    </div>
    <p className="gb-auth-foot">Güzelliği planlamanın en kolay yolu · Güvenli giriş</p>
  </main>;
}