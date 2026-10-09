---
name: liquid-button
description: Authoritative guide and engineering blueprint to transform any ordinary button, nav link, submit button, or interactive action into an ultra-premium Apple-grade Liquid Glass Button, Morphing Submit Button, or Responsive Glass Navigation Item across Vanilla JS, Blazor, React, and Vue.
---

# Liquid Button: Ultra-Premium Cam ve Akışkan Buton Dönüşüm Blueprint'i

Bu yetenek (skill), herhangi bir sıradan web butonunu, gezinme bağlantısını (nav link), form gönderme (submit) butonunu veya aksiyon elemanını **SEDA Klinik Karar Destek Sistemi** standartlarında **Apple seviyesinde Liquid Glass (Sıvı Cam)** butonuna dönüştürmek için hazırlanmış eksiksiz mühendislik kılavuzudur.

Kullanıcı sizden şunları istediğinde bu kılavuzu titizlikle uygulayın:
- Var olan bir butonu "SEDA tarzı sıvı cam butona", "liquid button'a" veya "sidebar butonuna" dönüştürmek,
- Bir form submit butonuna tıklanınca daireye dönüşen (`morphing`) yükleme animasyonu eklemek,
- Sidebar'daki daralan (collapsed) ve genişleyen menü butonlarını yapmak veya uyarlamak,
- Bir aksiyon butonuna hover'da pürüzsüz ışık süzülmesi (`sheen sweep`) ve 4 katmanlı optik derinlik kazandırmak,
- Butonları açık (Light) ve koyu (Dark) temada kusursuz kristal cam hissiyle çalıştırmak.

---

## 1. Tasarım Felsefesi ve Optik Cam Mimarisi

Standart butonlar düz renkler ve basit CSS gölgeleri (`box-shadow: 0 2px 4px`) kullanır. **Liquid Button** ise fiziksel bir optik cam lensi simüle eder. Her Liquid Button 4 temel fiziksel katmana sahiptir:

```
                  Üst Işık Çizgisi: Specular Crest (1.5px Parlak / Beyaz)
           ┌────────────────────────────────────────────────────────┐
           │  Optik Taşıyıcı: Yüksek Geçirgenlikli Degrade         │
           │  Backdrop Blur: 16px - 20px (GPU-Accelerated)          │
           │  Sheen Sweep: 25° Açılı Işık Süzülmesi (::after)       │
           │                                                        │
           │  İç Yansıma (Inset): inset 0 1px 1px rgba(255,255,255) │
           └────────────────────────────────────────────────────────┘
                  Alt Yuva Derinliği & Dış Işıma Aurası (4-Katman Gölge)
```

### Dört Temel Optik Kural
1. **Specular Crest (Tepe Işığı):** Doğal ışık yukarıdan gelir. Bu nedenle butonun `border-top` değeri, yan ve alt kenarlardan her zaman en az 2 kat daha parlaktır (Dark modda `rgba(255,255,255,0.45-0.70)`, Light modda saf `#FFFFFF`).
2. **Dört Katmanlı Derinlik Gölgesi (`Depth Caustics`):**
   - **Katman 1 (Aura):** `0 4px 20px rgba(accent, 0.35)` — Dışa yayılan renkli neon ışıma.
   - **Katman 2 (Taban):** `0 2px 6px rgba(0, 0, 0, 0.25)` — Butonu sayfadan ayıran zemin gölgesi.
   - **Katman 3 (İç Tepe):** `inset 0 1px 1px rgba(255, 255, 255, 0.50)` — Üst kenarın iç cam ışıması.
   - **Katman 4 (İç Dip):** `inset 0 -1px 2px rgba(0, 0, 0, 0.25)` — Alt kenarın iç cam kırılma oyuğu.
3. **Mikro-Press Hissi:** Basıldığı anda (`:active` / pointer down) `transform: translateY(0) scale(0.96-0.98)` ile yay gibi esner; bırakıldığında Apple spring eğrisiyle (`cubic-bezier(0.19, 1.35, 0.32, 1)`) geri seker.
4. **Sheen Sweep (Işık Süzülmesi):** Hover anında `::after` sahte elemanı soldan sağa `-120%`den `150%`ye `skewX(-25deg)` açısıyla kayarak cam yüzeyindeki pürüzsüz yansımayı canlandırır.

---

## 2. Beş Temel Buton Arketipi

Herhangi bir buton dönüştürülürken projedeki ihtiyaca göre bu 5 arketipten biri seçilir:

| Arketip | Sınıf(lar) | Kullanım Amacı | Dokunma Alanı |
| :--- | :--- | :--- | :--- |
| **1. Sidebar Nav Link** | `.lb-btn.lb-nav` | Yan menü gezinme linkleri | 44px yükseklik, 10px radius |
| **2. Sidebar Nav (Aktif)**| `.lb-btn.lb-nav.active` | Seçili sayfa linki | Teal cam degrade, üst crest |
| **3. Logout / Danger Nav**| `.lb-btn.lb-logout` | Oturum kapatma / Riskli | Rose/Kırmızı cam, 44px sabit |
| **4. Morphing Submit** | `.lb-btn.lb-morph-submit` | Form gönderme / Hesaplama | 145px dikdörtgen → 44px daire |
| **5. Banner Glass Action**| `.lb-banner-glass` | Sonuç ekranı büyük eylemleri | 11px 20px padding, 12px radius |

---

## 3. Var Olan Bir Butonu Dönüştürme: 5 Adımlı Reçete

Kullanıcı "Bu butonu liquid button tarzında yap" dediğinde sırasıyla şu adımları uygulayın:

### Adım 1: Butonun Rolünü ve Arketipini Belirleyin
- Yan menüde mi? $\rightarrow$ **Arketip 1 (`.lb-nav`)**
- Form gönderimi veya uzun süren bir işlem mi? $\rightarrow$ **Arketip 4 (`.lb-morph-submit`)**
- Sayfadaki öne çıkan ana eylem butonu mu? $\rightarrow$ **Arketip 5 (`.lb-glass-teal` / `.lb-glass-indigo`)**
- İkincil / iptal butonu mu? $\rightarrow$ **`.lb-ghost`**

### Adım 2: Sabit HIG Geometrisini Uygulayın
Butonun yüksekliğini Apple Human Interface Guidelines standardı olan **44px** olarak sabitleyin:
```css
height: 44px;
padding: 10px 14px;
border-radius: 10px; /* var(--radius-sm) */
box-sizing: border-box;
```

### Adım 3: Cam Katmanlarını Ekleyin
Mevcut düz arka planı kaldırıp cam katmanlarını uygulayın:
```css
/* Arka plan: Yarı saydam degrade */
background: linear-gradient(135deg, rgba(20, 184, 166, 0.25) 0%, rgba(13, 148, 136, 0.12) 100%);
/* Cam bulanıklığı */
backdrop-filter: blur(16px) saturate(180%);
-webkit-backdrop-filter: blur(16px) saturate(180%);
/* Çerçeve ve Üst Işık Çizgisi */
border: 1px solid rgba(20, 184, 166, 0.35);
border-top: 1.5px solid rgba(94, 234, 212, 0.65);
/* 4 Katmanlı Gölgelendirme */
box-shadow: 
  0 4px 16px rgba(20, 184, 166, 0.15),
  inset 0 1px 0 rgba(255, 255, 255, 0.30);
```

### Adım 4: İkon ve Metin Hiyerarşisini Yapılandırın
İkonu asla çıplak metinle bitişik bırakmayın. İkona sabit bir $24\times24\text{px}$ yuva verin:
```html
<span class="lb-nav-icon"><i class="ph ph-microscope"></i></span>
<span class="lb-nav-text">Hasta Değerlendirme</span>
```

### Adım 5: Daraltılmış (Collapsed) Mod Desteği Ekleyin
Sidebar daraltıldığında (70px) metin yumuşakça kaybolmalı ve ikon merkezlenmelidir:
```css
.sidebar.collapsed .lb-nav {
  width: 44px;
  padding: 10px 12px;
  justify-content: center;
  gap: 0;
}

.sidebar.collapsed .lb-nav .lb-nav-text {
  opacity: 0;
  transform: translateX(-8px);
  pointer-events: none;
  display: none;
}
```

---

## 4. Morfing Submit Butonunun Çalışma Mekanizması

Form butonlarında kullanıcı tıkladığında sayfa donmuş gibi görünmemelidir. Buton kendi içine büzüşerek bir yükleme dairesine dönüşür:

```
Normal Durum (145px × 44px)           Yükleniyor Durumu (44px × 44px)
┌─────────────────────────────────┐        ┌──────┐
│  🧠 Değerlendirmeyi Başlat      │  ───>  │  ⭕  │ (Spinning Ring)
└─────────────────────────────────┘        └──────┘
```

### Morfing HTML Yapısı:
```html
<button class="lb-btn lb-morph-submit" id="submitBtn">
  <span class="lb-morph-content">
    <i class="ph ph-brain"></i>
    <span>Değerlendirmeyi Başlat</span>
  </span>
  <span class="lb-morph-spinner"></span>
</button>
```

### Morfing CSS Kuralları:
```css
.lb-morph-submit {
  width: 145px;
  height: 44px;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              border-radius 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.25s ease;
}

/* Yükleme tetiklendiğinde eklenen sınıf */
.lb-morph-submit.is-loading {
  width: 44px;
  border-radius: 12px;
  pointer-events: none;
}

.lb-morph-submit.is-loading .lb-morph-content {
  opacity: 0;
  transform: scale(0.6);
  position: absolute;
}

.lb-morph-submit.is-loading .lb-morph-spinner {
  opacity: 1;
  animation: lb-spin 0.75s linear infinite;
}
```

### JavaScript ile Kontrol:
```javascript
// LiquidButton JS kütüphanesi ile:
LiquidButton.setLoading(document.getElementById('submitBtn'), true);

// Veya belirli bir süre simüle etmek için:
await LiquidButton.loadingFor(document.getElementById('submitBtn'), 2500);
```

---

## 5. Çift Tema (Dark / Light) Renk Formülleri

Liquid Button her iki temada da kusursuz kontrast sağlar:

| Özellik | Koyu Tema (Dark Mode) | Açık Tema (Light Mode) |
| :--- | :--- | :--- |
| **Zemin Rengi** | `#070D18` (Dumanlı lacivert) | `#EDF4FB` (Buz mavisi inci) |
| **Nav Normal Metin** | `#94A8BE` (Slate mavisi) | `#475569` (Koyu slate) |
| **Nav Hover Zemin** | `rgba(255, 255, 255, 0.06)` | `linear-gradient(135deg, #fff, #f0f9ff)` |
| **Nav Aktif Zemin** | Teal degrade (`rgba(20,184,166,0.25)`) | Kristal beyaz-buz degrade (`#ffffff` $\rightarrow$ `#ceebf9`) |
| **Nav Aktif Metin** | `#FFFFFF` | `#0F766E` (Derin medikal teal) |
| **Üst Işık Çizgisi** | `1.5px solid rgba(255,255,255,0.45)` | `1.5px solid #FFFFFF` |
| **Aktif Gölgelendirme** | `0 4px 16px rgba(20,184,166,0.15)` | `0 6px 18px rgba(14,165,233,0.12), inset 0 1.5px 2px #FFF` |

---

## 6. Framework Entegrasyon Örnekleri

### 6.1. Blazor (.NET 8)
`liquid_button/LiquidButton.razor` bileşenini kullanarak:

```razor
@using liquid_button

@* Standart Sayfa Linki *@
<LiquidButton Variant="LiquidButtonVariant.Nav"
              Href="/degerlendirme"
              IsNavLink="true"
              Icon="ph ph-microscope"
              Text="Hasta Değerlendirme" />

@* Daraltılmış (Collapsed) Sidebar Modu *@
<LiquidButton Variant="LiquidButtonVariant.Nav"
              SidebarMode="@(_isCollapsed ? LiquidSidebarMode.Collapsed : LiquidSidebarMode.Expanded)"
              Href="/kilavuz-danisan"
              IsNavLink="true"
              Icon="ph ph-books"
              Text="Kılavuz Danışmanı" />

@* Morfing Submit Butonu *@
<LiquidButton Variant="LiquidButtonVariant.MorphSubmit"
              Text="Değerlendir"
              Icon="ph ph-brain"
              IsLoading="@_hesaplaniyor"
              OnClick="HesaplaAsync" />

@* Çıkış Butonu *@
<LiquidButton Variant="LiquidButtonVariant.Logout"
              SidebarMode="@(_isCollapsed ? LiquidSidebarMode.Collapsed : LiquidSidebarMode.Expanded)"
              Icon="ph ph-sign-out"
              Text="Çıkış Yap"
              OnClick="CikisYapAsync" />
```

### 6.2. Vanilla JavaScript / HTML
```html
<link rel="stylesheet" href="liquid_button/liquid-button.css" />
<script src="liquid_button/liquid-button.js"></script>

<!-- Butonlar otomatik olarak initialize edilir (micro-press ve ripple aktifleşir) -->
<button class="lb-btn lb-glass-teal lb-banner-glass">
  <i class="ph ph-books"></i>
  Kılavuza Danış
</button>
```

### 6.3. React / Next.js (TSX)
```tsx
import 'liquid_button/liquid-button.css';
import { useState } from 'react';

export function MorphButton({ onAction }: { onAction: () => Promise<void> }) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try { await onAction(); } 
    finally { setLoading(false); }
  };

  return (
    <button 
      className={`lb-btn lb-morph-submit ${loading ? 'is-loading' : ''}`}
      onClick={handleClick}
      disabled={loading}
    >
      <span className="lb-morph-content">
        <i className="ph ph-lightning" />
        İşlemi Başlat
      </span>
      <span className="lb-morph-spinner" />
    </button>
  );
}
```

---

## 7. İnteraktif Yapılandırma Modalı (`modal.html`)

Kullanıcı kendi buton tasarımını görsel olarak denemek istediğinde:
1. Proje ana dizinindeki `liquid_button/modal.html` dosyasını tarayıcıda açmasını önerin.
2. Bu modal üzerinde:
   - İstediği butonu canlı olarak değiştirebilir (Varyant, İkon, Etiket, Durum),
   - Genişletilmiş veya daraltılmış sidebar simülasyonunu test edebilir,
   - Seçtiği butonun hazır **HTML**, **Blazor** ve **CSS** kodunu tek tıkla kopyalayabilir.

---

## 8. Performans ve Kalite Kontrol Listesi

Bir butonu dönüştürdükten sonra her zaman şu kalite kriterlerini doğrulayın:

- [ ] **120 FPS Akıcılık:** Hover ve active durumlarında `left`, `top`, `width` gibi reflow tetikleyen özellikler yerine `transform: translateY()` kullanıldı mı?
- [ ] **Üst Işık Çizgisi:** `border-top` değeri alt ve yan kenarlardan daha parlak mı?
- [ ] **HIG Dokunma Alanı:** Dokunma alanı en az 44px mi?
- [ ] **Collapsed Mod Uyumu:** Sidebar daraldığında buton metni taşma yapmadan gizleniyor mu? İkon ortalanıyor mu?
- [ ] **Çift Tema Testi:** Buton hem Dark hem Light modda okunabilir ve estetik mi?
- [ ] **Erişilebilirlik:** Buton `disabled` olduğunda `pointer-events: none` ve `opacity: 0.5` alıyor mu? İkon-only modda `title` etiketi mevcut mu?
