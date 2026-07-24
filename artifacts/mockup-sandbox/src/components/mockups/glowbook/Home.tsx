import { ArrowRight, Bell, CalendarDays, ChevronRight, Clock3, Heart, MapPin, Search, Sparkles, Star } from "lucide-react";
import { MobileShell, PageTop, imagePath } from "./_shared/GlowBookShell";

const services = [
  { name: "Hydrafacial", detail: "Derinlemesine temizlik", price: "1.850 TL", image: "glowbook-hydrafacial.jpg" },
  { name: "Kalıcı Oje", detail: "Uzun süreli ışıltı", price: "750 TL", image: "glowbook-nails.jpg" },
  { name: "İpek Kirpik", detail: "Zarif ve doğal görünüm", price: "1.200 TL", image: "glowbook-lashes.jpg" },
];

export function Home() {
  return <MobileShell active="Ana Sayfa">
    <PageTop title="Merhaba, Derya" subtitle="Güzelliği planlamanın en kolay yolu" action={<button className="gb-icon-button" aria-label="Bildirimleri aç"><Bell size={17}/></button>}/>
    <div className="gb-home-hero">
      <div className="gb-home-hero-copy">
        <span className="gb-eyebrow">Bugünün önerisi</span>
        <h2 className="gb-serif">Kendine ayırdığın<br/><em>zaman burada.</em></h2>
        <p>Sana iyi gelen hizmeti bul, uzmanını seç ve randevunu birkaç dokunuşla oluştur.</p>
        <button className="gb-button gb-button-primary">Randevu Oluştur <ArrowRight size={15}/></button>
      </div>
      <img src={imagePath("glowbook-hero.jpg")} alt="Aydınlık güzellik salonu"/>
    </div>
    <div className="gb-home-location"><MapPin size={14}/><span><strong>İstanbul</strong> · Sana yakın salonları keşfet</span><ChevronRight size={14}/></div>
    <div className="gb-home-section-head"><div><span className="gb-eyebrow">Özenle seçtik</span><h2>Popüler hizmetler</h2></div><button className="gb-link-button">Tümünü gör <ChevronRight size={13}/></button></div>
    <div className="gb-home-service-list">{services.map((service) => <article className="gb-card gb-home-service" key={service.name}><img src={imagePath(service.image)} alt={service.name}/><div><h3>{service.name}</h3><p>{service.detail}</p><div><Clock3 size={11}/> <span>60 dk</span><b>{service.price}</b></div></div><Heart size={16}/></article>)}</div>
    <div className="gb-home-section-head" style={{ marginTop: 26 }}><div><span className="gb-eyebrow">Yakınındaki salonlar</span><h2>İyi hissettiren yerler</h2></div><button className="gb-link-button">Haritayı aç <ChevronRight size={13}/></button></div>
    <article className="gb-card gb-home-salon"><img src={imagePath("glowbook-salon.jpg")} alt="Lal Beauty Studio"/><div><div className="gb-home-salon-title"><h3>Lal Beauty Studio</h3><span><Star size={11}/> 4,9</span></div><p><MapPin size={11}/> Nişantaşı · 1,2 km</p><div className="gb-home-salon-tags"><span>Hydrafacial</span><span>İpek kirpik</span><span>Manikür</span></div></div></article>
    <div className="gb-home-promo"><span className="gb-mark"><Sparkles size={17}/></span><div><strong>İlk ziyaretine özel</strong><p>Seçili cilt bakımlarında ayrıcalıklı deneyim.</p></div><ChevronRight size={15}/></div>
  </MobileShell>;
}