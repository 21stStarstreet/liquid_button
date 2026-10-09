<div align="center">

# 💎 Pulsar Series: Liquid Button Design System
### Apple HIG Standartlarında 4-Katmanlı Optik Sıvı Cam Buton & Bileşen Mimarisi

<br/>

<p align="center">
  <a href="https://github.com/mustafatiras">
    <img src="https://img.shields.io/badge/Versiyon-2.5.0-38BDF8.svg?style=for-the-badge&logo=semver&logoColor=white" alt="Version" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/120_FPS-Hardware_Accelerated-00F5FF.svg?style=for-the-badge&logo=speedtest&logoColor=black" alt="Performance" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Mühendislik-Apple_HIG_Standard-000000.svg?style=for-the-badge&logo=apple&logoColor=white" alt="Apple HIG" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Tema-Dark_%26_Light_Ready-818CF8.svg?style=for-the-badge&logo=color-lens&logoColor=white" alt="Dual Theme" />
  </a>
</p>

<p align="center">
  <a href="#">
    <img src="https://img.shields.io/badge/HTML5-E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/CSS3-1572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Blazor-Component_Ready-512BD4.svg?style=for-the-badge&logo=dotnet&logoColor=white" alt="Blazor" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Lisans-MIT-10B981.svg?style=for-the-badge" alt="License" />
  </a>
  <a href="https://github.com/mustafatiras">
    <img src="https://img.shields.io/badge/Geliştirici-Mustafa_Tıraş-0D9488.svg?style=for-the-badge&logo=github&logoColor=white" alt="Author" />
  </a>
</p>

<br/>

<p align="center">
  <strong>Modern web uygulamaları, SaaS yönetim panelleri ve modal etkileşimleri için sıfır bağımlılıklı (zero-dependency), 120 FPS GPU hızlandırmalı sıvı cam fizik kütüphanesi.</strong>
</p>

</div>

---

## 📖 Genel Bakış

**Pulsar Serisi Liquid Button**, sıradan ve cansız web butonlarını fiziksel bir optik cam mercek formuna dönüştüren kapsamlı bir tasarım sistemidir. Düz renkler ve tekil gölgeler yerine; ışığın geliş açısı, kırılma indisleri (`caustics`), mikro-yaylanma gerilimi ve akışkan morfolojik geçişler simüle edilmiştir.

> [!TIP]
> **Sıfır Dış Bağımlılık (Pure Vanilla):** React, Vue, Svelte veya Blazor gerektirmez; saf CSS3 ve modern JavaScript ile çalışır. Dilerseniz Blazor için hazır sunulan `LiquidButton.razor` bileşeniyle doğrudan enterprise .NET projelerinde de kullanılabilir.

---

## 🌟 Öne Çıkan Özellikler

```
                  Üst Işık Çizgisi: Specular Crest (1.5px Parlak / Beyaz)
           ┌────────────────────────────────────────────────────────┐
           │  Optik Taşıyıcı: Yüksek Geçirgenlikli Degrade         │
           │  Backdrop Blur: 16px - 24px (GPU-Accelerated)          │
           │  Sheen Sweep: 25° Açılı Işık Süzülmesi (::after)       │
           │                                                        │
           │  İç Yansıma (Inset): inset 0 1px 1px rgba(255,255,255) │
           └────────────────────────────────────────────────────────┘
                  Alt Yuva Derinliği & Dış Işıma Aurası (4-Katman Gölge)
```

- 🔆 **Specular Crest (Tepe Işığı):** Doğal ortam ışığını taklit eden 1.5px parlak üst sınır yansıması (`border-top`). Koyu temada ışık kırılması, açık temada kristal netliği sağlar.
- 🌊 **4-Katmanlı Derinlik Kaustiği (`Depth Caustics`):** Dış ışıma aurası, zemin derinliği, iç tepe yansıması ve dip oyuğu birleşerek gerçekçi bir 3D cam hissi sunar.
- ⚡ **Micro-Press Spring Fiziği:** Tıklama anında buton `scale(0.96-0.98)` ile yay gibi esner; bırakıldığında Apple spring eğrisiyle (`cubic-bezier(0.19, 1.35, 0.32, 1)`) pürüzsüzce geri seker.
- ✨ **Sheen Sweep:** Hover esnasında 25° açıyla cam yüzeyinden soldan sağa kayan pürüzsüz optik ışık huzmesi.
- 🔄 **Morphing Submit:** Tıklandığında kilitlenmeden kendi içine büzüşerek dönen spinner halkasına dönüşen akışkan form gönderme butonu.
- 🏝️ **Floating Island Navbar:** Ekran kenarlarından bağımsız havada süzülen, 9999px köşeli, İçindekiler açılır menüsü ve entegre tema düğmesi barındıran ada gezinti çubuğu.
- 🌓 **Akıllı Çift Tema (Dark & Light):** Sayfa temasını değiştirdiğiniz anda tüm cam yansımaları, bordür aydınlatmaları ve gölgeler anında adapte olur.

---

## 🏛️ 5 Temel Buton Arketipi

| # | Arketip | HIG Standardı | Temel Kullanım Alanı | Optik Karakteristik |
|---|---|---|---|---|
| **1** | **Sidebar Nav Linki** | 44px HIG | Panel menüleri, daraltılabilir (collapsed) mod | Yarı saydam gövde, daralınca yumuşak gizlenen metin |
| **2** | **Aktif Nav Linki** | 44px HIG | Aktif rota, seçili menü öğesi | Cyan/Teal aydınlatma, neon aurası ve iç kristal ışığı |
| **3** | **Logout / Risk Butonu** | 44px HIG | Çıkış yap, kalıcı sil, tehlikeli eylemler | Rose/Kırmızı cam tabanı, uyarıcı yumuşak aura |
| **4** | **Morphing Submit** | 155px → 44px | Form gönderimi, kayıt kaydetme | Dairesel spinner halkasına pürüzsüz geçiş (120 FPS) |
| **5** | **Banner Glass Aksiyon** | 48px HIG | Hero butonları, birincil CTA eylemleri | Güçlü sheen sweep, maksimum optik derinlik |

---

## 📂 Dosya ve Dizin Yapısı

```bash
pulsar-liquid-button/
├── 📄 index.html              # Canlı interaktif test laboratuvarı ve vitrin sayfası
├── 🎨 style.css               # Sayfa düzeni, kartlar, ada navbar ve tema stilleri
├── ⚡ app.js                  # Etkileşimler, olay günlüğü ve modal denetimleri
├── 🤖 skill.md                # AI kodlama ajanları (Antigravity, Cursor, Copilot) için blueprint
├── 📁 liquid_button/
│   ├── 🎨 liquid-button.css   # Temel Liquid Button tasarım sistemi ve fizik kuralları
│   ├── ⚡ liquid-button.js    # Spring mekaniği, ses simülasyonu ve morphing API'si
│   ├── 🧩 LiquidButton.razor  # Blazor WebAssembly / Server enterprise bileşeni
│   └── 📄 modal.html          # Bağımsız tam ekran interaktif buton stüdyosu
├── 📄 .gitignore              # Sistem ve geliştirme atıklarını önleyen konfigürasyon
└── 📘 README.md               # Proje dökümantasyonu
```

---

## 🚀 Hızlı Başlangıç

### 1. HTML & CSS Kullanımı

Stil dosyasını projenize dahil edin ve ilgili arketip sınıfını butonunuza ekleyin:

```html
<!-- Kütüphaneyi Dahil Edin -->
<link rel="stylesheet" href="liquid_button/liquid-button.css">

<!-- Birincil Cam Aksiyon Butonu -->
<button class="lb-btn lb-glass-teal">
  <i class="ph ph-sparkle"></i>
  <span>Keşfetmeye Başla</span>
</button>

<!-- Morfing Submit Butonu -->
<button class="lb-btn lb-morph-submit" id="save-btn">
  <span class="lb-morph-content">
    <i class="ph ph-floppy-disk"></i>
    <span>Değişiklikleri Kaydet</span>
  </span>
  <span class="lb-morph-spinner"></span>
</button>

<!-- JavaScript API Başlatımı -->
<script src="liquid_button/liquid-button.js"></script>
<script>
  LiquidButton.init(document);
</script>
```

### 2. Blazor Bileşen Entegrasyonu

```razor
<LiquidButton 
    Variant="LiquidButton.ButtonVariant.GlassTeal" 
    Size="LiquidButton.ButtonSize.Md" 
    IconClass="ph ph-sparkle" 
    OnClick="HandleSubmit">
    Blazor ile Sıvı Cam
</LiquidButton>
```

---

## 🎨 Tasarım Belirteçleri (CSS Değişkenleri)

```css
:root {
  /* Cam Fiziği & Işık Çizgisi */
  --lb-crest-default: 1.5px solid rgba(255, 255, 255, 0.45);
  --lb-crest-light:   1.5px solid #FFFFFF;
  --lb-border-subtle: rgba(255, 255, 255, 0.12);
  
  /* Derinlik & Auralar */
  --lb-shadow-teal: 
    0 4px 20px rgba(20, 184, 166, 0.40),
    0 2px 6px rgba(0, 0, 0, 0.25),
    inset 0 1px 1px rgba(255, 255, 255, 0.60),
    inset 0 -1px 2px rgba(0, 0, 0, 0.25);

  /* Apple Yaylanma Eğrisi */
  --lb-spring: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 🤖 AI Ajanları ile Otomasyon (`skill.md`)

Bu depoda bulunan `skill.md` dosyası, yapay zeka ajanlarına (Google Antigravity, Claude Code, Cursor, GitHub Copilot) projenizdeki butonları otomatik olarak Pulsar Cam mimarisine dönüştürme yeteneği kazandırır.

```markdown
"Bu projedeki tüm form butonlarını skill.md kurallarına göre Liquid Button Arketip 4'e dönüştür."
```

---

## 👨‍💻 Geliştirici

**Mustafa Tıraş**
- 🌐 GitHub: [@mustafatiras](https://github.com/21stStarstreet)
- 💼 Uzmanlık: Frontend Mimarisi, UI/UX Fizik Simülasyonları, Design Systems & AI Destekli Kodlama

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) kapsamında açık kaynak olarak lisanslanmıştır. Ticari ve kişisel projelerde dilediğiniz gibi kullanabilir, değiştirebilir ve geliştirebilirsiniz.

<div align="center">
  <sub>Liquid Button · Crafted with precision by <strong>Mustafa Tıraş</strong>.</sub>
</div>
