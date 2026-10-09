/**
 * LiquidButton: Apple Seviyesinde Akışkan Cam Buton JavaScript API
 * Standart: Apple HIG & Modern Tasarım Sistemleri
 */

const LiquidButton = (() => {
  'use strict';

  /**
   * Bir butonun yükleme (morfing) durumunu ayarlar.
   * @param {HTMLElement} button - Hedef buton (.lb-morph-submit)
   * @param {boolean} isLoading - Yükleme durumu
   */
  function setLoading(button, isLoading) {
    if (!button) return;
    
    if (isLoading) {
      if (!button.dataset.defaultWidth || button.dataset.defaultWidth === '0px') {
        const measured = button.offsetWidth;
        button.dataset.defaultWidth = (measured > 44 ? `${measured}px` : '220px');
      }
      button.style.width = '44px';
      button.classList.add('is-loading');
      button.setAttribute('aria-busy', 'true');
      button.setAttribute('disabled', 'true');
    } else {
      button.classList.remove('is-loading');
      button.removeAttribute('aria-busy');
      button.removeAttribute('disabled');
      if (button.dataset.defaultWidth) {
        button.style.width = button.dataset.defaultWidth;
      }
    }
  }

  /**
   * Belirtilen milisaniye boyunca morphing yüklemesini simüle eder.
   * @param {HTMLElement} button - Hedef buton
   * @param {number} durationMs - Süre (ms cinsinden, varsayılan: 2000)
   * @returns {Promise<void>}
   */
  async function loadingFor(button, durationMs = 2000) {
    if (!button) return;
    setLoading(button, true);
    return new Promise(resolve => {
      setTimeout(() => {
        setLoading(button, false);
        resolve();
      }, durationMs);
    });
  }

  /**
   * Mikro-press ve yaylanma dokunma hissini başlatır.
   * @param {HTMLElement} btn - Buton öğesi
   */
  function bindMicroPress(btn) {
    // Pointerdown / up ile Apple Spring hissi
    btn.addEventListener('pointerdown', () => {
      if (btn.disabled || btn.classList.contains('is-loading')) return;
      btn.style.transition = 'transform 0.08s ease';
      btn.style.transform = 'translateY(1px) scale(0.97)';
    });

    const resetPress = () => {
      btn.style.transition = '';
      btn.style.transform = '';
    };

    btn.addEventListener('pointerup', resetPress);
    btn.addEventListener('pointerleave', resetPress);
    btn.addEventListener('pointercancel', resetPress);
  }

  /**
   * GPU hızlandırmalı transform X koordinatını DOMMatrix / WebKitCSSMatrix ile okur.
   * matrix3d Safari/WebKit hatasını ve sıfıra sıçrama bug'ını engeller.
   */
  function getTranslateX(el) {
    if (!el) return 0;
    try {
      const st = window.getComputedStyle(el);
      const tr = st.transform || st.webkitTransform || 'none';
      if (!tr || tr === 'none') return el.offsetLeft || 0;
      if (typeof DOMMatrix !== 'undefined' || typeof WebKitCSSMatrix !== 'undefined') {
        const MatrixClass = window.DOMMatrix || window.WebKitCSSMatrix;
        const mat = new MatrixClass(tr);
        return mat.m41 || 0;
      }
      const m3d = tr.match(/matrix3d\(([^)]+)\)/);
      if (m3d) return parseFloat(m3d[1].split(',')[12]) || 0;
      const m = tr.match(/matrix\(([^)]+)\)/);
      if (m) return parseFloat(m[1].split(',')[4]) || 0;
    } catch (_) {}
    return el.offsetLeft || 0;
  }

  /**
   * Pulsar Glass: 120 FPS Akışkan Cam Sekmeli Kontrol (Segmented Slider)
   * Tıklanabilir ve Basılı Tutup Kaydırılabilir (Press & Drag) Mimari
   */
  class LiquidSegmentedControl {
    constructor(track, options = {}) {
      if (typeof track === 'string') track = document.querySelector(track);
      if (!track) return;
      this.track = track;
      this.options = options;
      this.track._liquidSlider = this;

      this.slider = track.querySelector('.lb-segmented-slider');
      if (!this.slider) {
        this.slider = document.createElement('div');
        this.slider.className = 'lb-segmented-slider';
        this.slider.setAttribute('aria-hidden', 'true');
        track.prepend(this.slider);
      }

      this.items = Array.from(track.querySelectorAll('.lb-segmented-item'));
      if (this.items.length === 0) return;

      this.currentIndex = Math.max(0, this.items.findIndex(el => el.classList.contains('active')));
      this.targetIndex = this.currentIndex;

      this.isDragging = false;
      this.hasDragged = false;
      this.isPointerDown = false;
      this.startPointerX = 0;
      this.initialSliderX = 0;
      this.currentX = 0;
      this.activePointerId = null;

      // Fiziksel sabitler (Apple HIG & Pulsar Glass)
      this.maxOvershoot = 44;
      this.pullResistance = 110;

      this._metrics = [];
      this._measureMetrics();

      this._bindEvents();
      this._initObserver();

      // İlk yerleşim
      this.snapToIndex(this.currentIndex, false);
    }

    _measureMetrics() {
      this._metrics = this.items.map((item, idx) => {
        const left = item.offsetLeft;
        const width = item.offsetWidth;
        return {
          index: idx,
          item,
          left,
          width,
          right: left + width,
          center: left + width / 2
        };
      });
    }

    _initObserver() {
      if (typeof window !== 'undefined' && window.ResizeObserver) {
        this.resizeObserver = new ResizeObserver(() => {
          this._measureMetrics();
          // Sürükleme veya dokunma anında asla slider'ı başa resetleme!
          if (!this.isDragging && !this.isPointerDown) {
            this.snapToIndex(this.currentIndex, false);
          }
        });
        this.resizeObserver.observe(this.track);
      }
    }

    _bindEvents() {
      // Tıklama desteği
      this.items.forEach((item, idx) => {
        item.addEventListener('click', (e) => {
          if (this.hasDragged) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          this.selectIndex(idx, true);
        });
      });

      // Basılı tutup kaydırma (Pointer Events)
      this.track.addEventListener('pointerdown', (e) => this._onPointerDown(e));
      window.addEventListener('pointermove', (e) => this._onPointerMove(e));
      window.addEventListener('pointerup', (e) => this._onPointerUp(e));
      window.addEventListener('pointercancel', (e) => this._onPointerUp(e));
    }

    _onPointerDown(e) {
      if (e.button !== 0) return;
      this._measureMetrics();

      this.isPointerDown = true;
      this.hasDragged = false;
      this.isDragging = false;
      this.startPointerX = e.clientX;
      this.activePointerId = e.pointerId;

      // Slider'ın şu anki fiziksel X koordinatını DOMMatrix ile güvenli şekilde oku
      const currentPhysicalX = getTranslateX(this.slider);
      const currentMetric = this._metrics[this.currentIndex];

      this.initialSliderX = (typeof currentPhysicalX === 'number' && !isNaN(currentPhysicalX))
        ? currentPhysicalX
        : (currentMetric ? currentMetric.left : 0);
      this.currentX = this.initialSliderX;
    }

    _onPointerMove(e) {
      if (!this.isPointerDown || e.pointerId !== this.activePointerId) return;

      const deltaX = e.clientX - this.startPointerX;

      if (!this.isDragging && Math.abs(deltaX) > 4) {
        this.isDragging = true;
        this.hasDragged = true;
        this.track.classList.add('is-dragging');
        this.slider.classList.add('is-dragging');
        try {
          this.track.setPointerCapture(e.pointerId);
        } catch (_) {}
      }

      if (this.isDragging) {
        let rawX = this.initialSliderX + deltaX;
        const first = this._metrics[0];
        const last = this._metrics[this._metrics.length - 1];

        // Sınırlarda elastik yaylanma (Rubber-band)
        if (rawX < first.left) {
          const over = first.left - rawX;
          rawX = first.left - this.maxOvershoot * (1 - Math.exp(-over / this.pullResistance));
        } else if (rawX > last.left) {
          const over = rawX - last.left;
          rawX = last.left + this.maxOvershoot * (1 - Math.exp(-over / this.pullResistance));
        }

        this.currentX = rawX;

        // Yumuşak genişlik geçişi (Hermite smoothstep)
        const computedWidth = this._calculateInterpolatedWidth(rawX);

        this.slider.style.transform = `translate3d(${rawX}px, 0, 0)`;
        this.slider.style.width = `${computedWidth}px`;

        // Lensin altındaki en yakın sekmeyi dinamik olarak algıla ve vurgula
        const sliderCenter = rawX + computedWidth / 2;
        let closestIdx = 0;
        let minDistance = Infinity;

        this._metrics.forEach((m, idx) => {
          const dist = Math.abs(sliderCenter - m.center);
          if (dist < minDistance) {
            minDistance = dist;
            closestIdx = idx;
          }
        });

        if (closestIdx !== this.targetIndex) {
          this.targetIndex = closestIdx;
          this._updateActiveClasses(closestIdx);
        }
      }
    }

    _onPointerUp(e) {
      if (!this.isPointerDown || (this.activePointerId !== null && e.pointerId !== this.activePointerId)) return;
      this.isPointerDown = false;

      if (this.isDragging) {
        this.isDragging = false;
        this.track.classList.remove('is-dragging');
        this.slider.classList.remove('is-dragging');

        try {
          this.track.releasePointerCapture(e.pointerId);
        } catch (_) {}

        // En yakın sekmeye manyetik yaylanarak yerleş
        this.selectIndex(this.targetIndex, true);

        setTimeout(() => {
          this.hasDragged = false;
        }, 60);
      }
      this.activePointerId = null;
    }

    _calculateInterpolatedWidth(sliderX) {
      if (this._metrics.length === 0) return 38;
      if (sliderX <= this._metrics[0].left) return this._metrics[0].width;
      if (sliderX >= this._metrics[this._metrics.length - 1].left) {
        return this._metrics[this._metrics.length - 1].width;
      }

      for (let i = 0; i < this._metrics.length - 1; i++) {
        const cur = this._metrics[i];
        const next = this._metrics[i + 1];
        if (sliderX >= cur.left && sliderX <= next.left) {
          const span = next.left - cur.left;
          if (span === 0) return cur.width;
          const progress = Math.max(0, Math.min(1, (sliderX - cur.left) / span));
          const smooth = progress * progress * (3 - 2 * progress);
          return cur.width + (next.width - cur.width) * smooth;
        }
      }

      return this._metrics[this.currentIndex].width;
    }

    _updateActiveClasses(index) {
      this.items.forEach((item, idx) => {
        const isActive = idx === index;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    selectIndex(index, animate = true) {
      this.currentIndex = index;
      this.targetIndex = index;
      this._updateActiveClasses(index);
      this.snapToIndex(index, animate);

      const activeItem = this.items[index];
      if (activeItem) {
        const tabName = activeItem.innerText.trim();
        const tabValue = activeItem.getAttribute('data-tab') || tabName;
        
        if (typeof this.options.onSelect === 'function') {
          this.options.onSelect(index, tabName, tabValue, activeItem);
        }

        const event = new CustomEvent('tabchange', {
          detail: { index, tabName, tabValue, element: activeItem },
          bubbles: true
        });
        this.track.dispatchEvent(event);
      }
    }

    snapToIndex(index, animate = true) {
      if (this._metrics.length === 0) this._measureMetrics();
      const metric = this._metrics[index];
      if (!metric) return;

      if (!animate) {
        this.slider.style.transition = 'none';
      } else {
        this.slider.style.transition = 'transform 0.38s cubic-bezier(0.19, 1.35, 0.32, 1), width 0.38s cubic-bezier(0.19, 1.35, 0.32, 1)';
      }

      this.slider.style.transform = `translate3d(${metric.left}px, 0, 0)`;
      this.slider.style.width = `${metric.width}px`;

      if (!animate) {
        this.slider.offsetHeight;
        this.slider.style.transition = '';
      }
    }

    destroy() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
      }
    }
  }

  /**
   * Sayfadaki veya bir container içindeki tüm liquid butonları ilklendirir.
   * @param {HTMLElement|Document} root 
   */
  function init(root = document) {
    const buttons = root.querySelectorAll('.lb-btn');
    buttons.forEach(btn => {
      bindMicroPress(btn);

      // Morphing butonlar için doğal genişliği hesapla ve ferah boşluk bırak
      if (btn.classList.contains('lb-morph-submit')) {
        const content = btn.querySelector('.lb-morph-content');
        if (content) {
          const textWidth = Math.ceil(content.scrollWidth + 48);
          const computedWidth = Math.max(textWidth, 190);
          btn.style.width = `${computedWidth}px`;
          btn.dataset.defaultWidth = `${computedWidth}px`;
        }
      }
    });

    // Otomatik Segmented Slider ilklendirme
    const tracks = root.querySelectorAll('.lb-segmented-track');
    tracks.forEach(track => {
      if (!track._liquidSlider) {
        track._liquidSlider = new LiquidSegmentedControl(track);
      }
    });
  }

  /**
   * Seçilen özelliklere göre temiz kod şablonları üretir.
   */
  function generateSnippet({ variant, icon, text, isLoading, isCollapsed }) {
    let htmlCode = '';
    let blazorCode = '';
    let cssClass = 'lb-btn ';

    if (variant === 'nav') {
      cssClass += 'lb-nav';
      htmlCode = `<button class="${cssClass}">\n  <span class="lb-nav-icon"><i class="${icon}"></i></span>\n  <span class="lb-nav-text">${text}</span>\n</button>`;
      blazorCode = `<LiquidButton Variant="LiquidButtonVariant.Nav"\n              Icon="${icon}"\n              Text="${text}"\n              SidebarMode="@(${isCollapsed ? 'LiquidSidebarMode.Collapsed' : 'LiquidSidebarMode.Expanded'})" />`;
    } else if (variant === 'nav-active') {
      cssClass += 'lb-nav active';
      htmlCode = `<button class="${cssClass}">\n  <span class="lb-nav-icon"><i class="${icon}"></i></span>\n  <span class="lb-nav-text">${text}</span>\n</button>`;
      blazorCode = `<LiquidButton Variant="LiquidButtonVariant.Nav"\n              IsActive="true"\n              Icon="${icon}"\n              Text="${text}" />`;
    } else if (variant === 'logout') {
      cssClass += 'lb-logout';
      htmlCode = `<button class="${cssClass}">\n  <span class="lb-nav-icon"><i class="${icon}"></i></span>\n  <span class="lb-nav-text">${text}</span>\n</button>`;
      blazorCode = `<LiquidButton Variant="LiquidButtonVariant.Logout"\n              Icon="${icon}"\n              Text="${text}"\n              OnClick="CikisYapAsync" />`;
    } else if (variant === 'morph-submit') {
      cssClass += 'lb-morph-submit';
      htmlCode = `<button class="${cssClass}${isLoading ? ' is-loading' : ''}">\n  <span class="lb-morph-content">\n    <i class="${icon}"></i>\n    <span>${text}</span>\n  </span>\n  <span class="lb-morph-spinner"></span>\n</button>`;
      blazorCode = `<LiquidButton Variant="LiquidButtonVariant.MorphSubmit"\n              Icon="${icon}"\n              Text="${text}"\n              IsLoading="@_hesaplaniyor"\n              OnClick="HesaplaAsync" />`;
    } else {
      // Banner Glass veya renk varyantı
      const colorClass = variant.startsWith('lb-') ? variant : `lb-${variant}`;
      cssClass += `${colorClass} lb-banner-glass`;
      htmlCode = `<button class="${cssClass}">\n  <i class="${icon}"></i>\n  <span>${text}</span>\n</button>`;
      blazorCode = `<LiquidButton Variant="LiquidButtonVariant.BannerGlass"\n              Color="${variant}"\n              Icon="${icon}"\n              Text="${text}" />`;
    }

    const cssSnippet = `/* Buton Sınıfı */\n.${cssClass.split(' ').join('.')} {\n  /* Liquid Button Cam Efektleri */\n}`;

    return { html: htmlCode, blazor: blazorCode, css: cssSnippet };
  }

  // DOMContentLoaded olduğunda otomatik çalış
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => init());
  }

  return {
    init,
    setLoading,
    loadingFor,
    generateSnippet,
    createSegmentedControl: (track, opts) => {
      if (typeof track === 'string') track = document.querySelector(track);
      if (!track) return null;
      if (track._liquidSlider) {
        if (opts) track._liquidSlider.options = Object.assign(track._liquidSlider.options || {}, opts);
        return track._liquidSlider;
      }
      return new LiquidSegmentedControl(track, opts);
    },
    SegmentedControl: LiquidSegmentedControl
  };
})();

// ES Module & Global Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LiquidButton;
}
