import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Brand } from "./_shared/GlowBookShell";

export function EmployeeLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return <main className="gb-auth gb-auth-employee">
    <div className="gb-auth-brand"><Brand/></div>
    <div className="gb-auth-card">
      <div className="gb-auth-mark gb-auth-mark-gold"><Sparkles size={21}/></div>
      <span className="gb-eyebrow">Salon ekibi</span>
      <h1 className="gb-serif">İşine hoş geldin.</h1>
      <p className="gb-auth-intro">Günün randevularını, danışanlarını ve çalışma takvimini buradan yönet.</p>
      {submitted && <div className="gb-auth-success"><ShieldCheck size={15}/> Çalışma alanın hazırlanıyor.</div>}
      <label>Personel kodu<input placeholder="Örn. ELIF-24" /><LockKeyhole size={15}/></label>
      <label>Şifre<div className="gb-auth-password"><input type={showPassword ? "text" : "password"} placeholder="Şifreni gir" /><button onClick={() => setShowPassword(!showPassword)} aria-label="Şifreyi göster">{showPassword ? <EyeOff size={15}/> : <Eye size={15}/>}</button></div></label>
      <button className="gb-auth-forgot">Şifremi Unuttum</button>
      <button className="gb-button gb-button-primary gb-auth-submit" onClick={() => setSubmitted(true)}>Personel Girişi <ArrowRight size={15}/></button>
      <div className="gb-auth-help"><ShieldCheck size={15}/><span>Bu alan yalnızca salon ekibi içindir.<br/><b>Güvenli ve özel çalışma alanı</b></span></div>
      <p className="gb-auth-bottom">Yönetici misin? <button>Yönetici alanına geç</button></p>
    </div>
    <p className="gb-auth-foot">Güzelliği planlamanın en kolay yolu · Personel çalışma alanı</p>
  </main>;
}