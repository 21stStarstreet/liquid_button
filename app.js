/**
 * Liquid Button Laboratuvarı - Etkileşim ve Olay Yönetimi
 * Standart: Apple HIG & Modern Tasarım Sistemleri
 */

document.addEventListener('DOMContentLoaded', () => {
  const logContainer = document.getElementById('log-container');
  const clearLogBtn = document.getElementById('clear-log-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const themeBtnLabel = document.getElementById('theme-btn-label');
  
  // Sidebar Elemanları
  const sidebar = document.getElementById('demo-sidebar');
  const toggleSidebarBtn = document.getElementById('toggle-sidebar-collapse');
  const collapseBtnText = document.getElementById('collapse-btn-text');
  const navButtons = document.querySelectorAll('.sidebar-demo .lb-nav');

  // Morfing Elemanları
  const morphBtn1 = document.getElementById('morph-btn-1');
  const morphBtn2 = document.getElementById('morph-btn-2');
  const manualToggleMorphBtn = document.getElementById('manual-toggle-morph');

  // Modal Elemanları
  const studioModal = document.getElementById('studio-modal');
  const openStudioModalBtn = document.getElementById('open-studio-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalConfirmBtn = document.getElementById('modal-confirm-btn');
  const modalMorphTestBtn = document.getElementById('modal-morph-test-btn');

  // Segmented Tabs
  const segmentedItems = document.querySelectorAll('.lb-segmented-item');

  // LiquidButton API'sini başlat (Micro-press ve spring)
  LiquidButton.init(document);

  /**
   * Canlı Günlüğe (Event Log) biçimlendirilmiş kayıt ekler.
   */
  function addLog(type, message) {
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `
      <span class="log-time">[${time}]</span>
      <span class="log-tag">${type}</span>
      ${message}
    `;

    const placeholder = logContainer.querySelector('.log-placeholder');
    if (placeholder) {
      placeholder.remove();
    }

    logContainer.prepend(entry);
  }

  // Log Temizleme
  clearLogBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    logContainer.innerHTML = '<div class="log-placeholder">Günlük temizlendi. Yeni optik tetiklemeler bekleniyor...</div>';
  });

  // Genel Buton Tıklama İzleyicisi (Event Logger)
  document.querySelectorAll('.lb-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Temizle butonunu es geç
      if (btn.id === 'clear-log-btn') return;

      const text = btn.innerText.trim().replace(/\s+/g, ' ') || btn.getAttribute('aria-label') || 'Buton';
      let archetype = 'Standart';

      if (btn.classList.contains('lb-nav')) archetype = btn.classList.contains('active') ? 'Arketip 2 (Nav Aktif)' : 'Arketip 1 (Nav)';
      else if (btn.classList.contains('lb-logout')) archetype = 'Arketip 3 (Logout)';
      else if (btn.classList.contains('lb-morph-submit')) archetype = 'Arketip 4 (Morph Submit)';
      else if (btn.classList.contains('lb-banner-glass')) archetype = 'Arketip 5 (Banner Glass)';

      addLog(archetype, `Tıklandı: <strong>"${text}"</strong> <span style="opacity:0.6; font-size:0.75rem;">(${btn.id ? '#' + btn.id : '.' + btn.className.split(' ')[1]})</span>`);
    });
  });

  // Tema Değiştirme (Dark / Light)
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'light') {
      themeIcon.className = 'ph ph-sun';
      themeBtnLabel.textContent = 'Açık Mod';
      addLog('Tema', 'Açık Tema (Buz Mavisi / İnci) etkinleştirildi.');
    } else {
      themeIcon.className = 'ph ph-moon';
      themeBtnLabel.textContent = 'Koyu Mod';
      addLog('Tema', 'Koyu Tema (Dumanlı Lacivert) etkinleştirildi.');
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // Sayfa verileri haritası
  const navPageData = {
    dashboard: {
      title: 'Gösterge Paneli',
      desc: 'Proje metriklerini, kullanıcı aktivitelerini ve sistem durumunu canlı olarak izleyin.',
      primaryBtn: 'Yeni Kayıt Oluştur',
      metrics: [
        { label: 'Aktif Projeler', val: '28 Proje', sub: '+4 bu hafta', icon: 'ph-folder' },
        { label: 'Kullanıcılar', val: '1,420 Üye', sub: '%99.4 memnuniyet', icon: 'ph-users' },
        { label: 'Sistem Durumu', val: '%99.9 Açık', sub: 'Kesintisiz 120 FPS', icon: 'ph-check-circle' }
      ]
    },
    projects: {
      title: 'Projeler & Görevler',
      desc: 'Aktif geliştirme süreçlerini, sprint hedeflerini ve görev kuyruklarını yönetin.',
      primaryBtn: 'Yeni Görev Ekle',
      metrics: [
        { label: 'Tamamlanan', val: '142 Görev', sub: 'Son 30 günde', icon: 'ph-check-square' },
        { label: 'Bekleyen', val: '18 Görev', sub: '3 yüksek öncelik', icon: 'ph-clock' },
        { label: 'Sprint İlerlemesi', val: '%86', sub: 'Hedef tamamlanıyor', icon: 'ph-chart-line-up' }
      ]
    },
    analytics: {
      title: 'Analitik & Raporlar',
      desc: 'Kullanıcı etkileşimlerini, API çağrı sürelerini ve performans istatistiklerini inceleyin.',
      primaryBtn: 'Rapor Oluştur',
      metrics: [
        { label: 'Ort. Yanıt', val: '42 ms', sub: 'Son 24 saat', icon: 'ph-lightning' },
        { label: 'Aylık İstek', val: '240K İstek', sub: '+%18 artış', icon: 'ph-chart-bar' },
        { label: 'Hata Oranı', val: '%0.02', sub: 'Kritik alarm yok', icon: 'ph-shield-check' }
      ]
    },
    team: {
      title: 'Ekip & Kullanıcılar',
      desc: 'Organizasyon üyelerini, erişim yetkilerini ve aktif oturumları denetleyin.',
      primaryBtn: 'Kullanıcı Davet Et',
      metrics: [
        { label: 'Toplam Üye', val: '48 Kişi', sub: '8 yönetici', icon: 'ph-users' },
        { label: 'Çevrimiçi', val: '31 Aktif', sub: 'Şu an sistemde', icon: 'ph-user-check' },
        { label: 'Rol Tanımı', val: '6 Rol', sub: 'RBAC güvenli erişim', icon: 'ph-key' }
      ]
    },
    settings: {
      title: 'Sistem Ayarları',
      desc: 'Uygulama tercihlerini, tema entegrasyonlarını ve güvenlik anahtarlarını yapılandırın.',
      primaryBtn: 'Ayarları Kaydet',
      metrics: [
        { label: 'Görsel Tema', val: 'Akışkan Cam', sub: 'Çift tema desteği', icon: 'ph-paint-brush' },
        { label: 'Güvenlik', val: '2FA Aktif', sub: 'TLS v1.3 şifreleme', icon: 'ph-shield' },
        { label: 'Yedekleme', val: 'Otomatik', sub: 'Her gece 03:00', icon: 'ph-database' }
      ]
    }
  };

  const activePageHeading = document.getElementById('active-page-heading');
  const activePageDesc = document.getElementById('active-page-desc');
  const currentPageLabel = document.getElementById('current-page-label');
  const stageActionPrimaryText = document.getElementById('stage-action-primary-text');
  const metricCards = [
    document.getElementById('metric-card-1'),
    document.getElementById('metric-card-2'),
    document.getElementById('metric-card-3')
  ];

  // Sidebar Daraltma / Genişletme (120 FPS Testi)
  toggleSidebarBtn.addEventListener('click', () => {
    const isCollapsed = sidebar.classList.toggle('collapsed');
    collapseBtnText.textContent = isCollapsed ? "Sidebar'ı Genişlet (270px)" : "Sidebar'ı Daralt (68px)";
    addLog('Sidebar', isCollapsed ? 'Sidebar 68px ikon moduna daraltıldı, çalışma alanı genişledi.' : 'Sidebar 270px genişletildi, metinler akıcı şekilde belirdi.');
  });

  // Sidebar Nav Link Seçimi (Dinamik İçerik Güncelleme)
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const navKey = btn.getAttribute('data-nav');
      const pageInfo = navPageData[navKey];

      if (pageInfo) {
        if (activePageHeading) activePageHeading.textContent = pageInfo.title;
        if (currentPageLabel) currentPageLabel.textContent = pageInfo.title;
        if (activePageDesc) activePageDesc.textContent = pageInfo.desc;
        if (stageActionPrimaryText) stageActionPrimaryText.textContent = pageInfo.primaryBtn;

        // Metrik kartlarını güncelle
        pageInfo.metrics.forEach((metric, index) => {
          const card = metricCards[index];
          if (card) {
            card.innerHTML = `
              <div class="metric-header">
                <span>${metric.label}</span>
                <i class="metric-icon ph ${metric.icon}"></i>
              </div>
              <div class="metric-value">${metric.val}</div>
              <div class="metric-sub">${metric.sub}</div>
            `;
          }
        });
      }
    });
  });

  // Sahne Aksiyon Butonları Dinleyicileri
  const stageActionPrimary = document.getElementById('stage-action-primary');
  const stageActionRefresh = document.getElementById('stage-action-refresh');
  const stageActionFilter = document.getElementById('stage-action-filter');

  if (stageActionPrimary) {
    stageActionPrimary.addEventListener('click', () => {
      addLog('Çalışma Alanı', `"${stageActionPrimary.innerText.trim()}" işlemi tetiklendi.`);
    });
  }

  if (stageActionRefresh) {
    stageActionRefresh.addEventListener('click', () => {
      addLog('Çalışma Alanı', 'Çalışma alanı verileri ve metrikleri yenilendi.');
      stageActionRefresh.classList.add('lb-rotate-spin');
      setTimeout(() => stageActionRefresh.classList.remove('lb-rotate-spin'), 600);
    });
  }

  if (stageActionFilter) {
    stageActionFilter.addEventListener('click', () => {
      addLog('Çalışma Alanı', 'Filtreleme paneli açıldı.');
    });
  }

  // Morfing Submit Butonları Simülasyonu (Arketip 4)
  function triggerMorphing(btn, label) {
    if (btn.classList.contains('is-loading')) return;
    addLog('Arketip 4', `"${label}" büzüşerek dönen halkaya (is-loading) dönüştü.`);
    LiquidButton.loadingFor(btn, 2500).then(() => {
      addLog('Arketip 4', `"${label}" işlemi başarıyla tamamladı ve Apple spring eğrisiyle geri açıldı.`);
    });
  }

  if (morphBtn1) {
    morphBtn1.addEventListener('click', () => triggerMorphing(morphBtn1, 'Değişiklikleri Kaydet'));
  }

  if (morphBtn2) {
    morphBtn2.addEventListener('click', () => triggerMorphing(morphBtn2, 'Raporu Gönder'));
  }

  // Manuel Toggle Morph
  if (manualToggleMorphBtn) {
    manualToggleMorphBtn.addEventListener('click', () => {
      const isLoading = morphBtn1.classList.contains('is-loading');
      LiquidButton.setLoading(morphBtn1, !isLoading);
      addLog('Arketip 4', `Manuel toggle: is-loading = ${!isLoading}`);
    });
  }

  // Segmented Kontrol (Pulsar Glass Slider - Tıkla & Basılı Tutup Kaydır)
  const segmentedTrack = document.getElementById('segmented-track');
  let segmentedSliderInstance = null;
  if (segmentedTrack) {
    segmentedSliderInstance = LiquidButton.createSegmentedControl(segmentedTrack, {
      onSelect: (index, tabName) => {
        addLog('Segmented', `Sekme değişti (Akışkan Cam Lens): <strong>"${tabName}"</strong>`);
      }
    });
  }

  // Modal Yönetimi
  function openModal() {
    studioModal.classList.add('open');
    studioModal.setAttribute('aria-hidden', 'false');
    addLog('Modal', 'Liquid Studio Modalı açıldı.');

    // Modal açıldığında morphing butonun genişliğini ölç ve sabitle
    if (modalMorphTestBtn && !modalMorphTestBtn.dataset.defaultWidth) {
      const content = modalMorphTestBtn.querySelector('.lb-morph-content');
      if (content) {
        const textWidth = Math.ceil(content.scrollWidth + 48);
        const computedWidth = Math.max(textWidth, 210);
        modalMorphTestBtn.style.width = `${computedWidth}px`;
        modalMorphTestBtn.dataset.defaultWidth = `${computedWidth}px`;
      }
    }
  }

  function closeModal() {
    studioModal.classList.remove('open');
    studioModal.setAttribute('aria-hidden', 'true');
    addLog('Modal', 'Liquid Studio Modalı kapatıldı.');
  }

  openStudioModalBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);
  modalCancelBtn.addEventListener('click', closeModal);
  modalConfirmBtn.addEventListener('click', () => {
    addLog('Modal', 'Modal içi onaylama işlemi tamamlandı.');
    closeModal();
  });

  modalMorphTestBtn.addEventListener('click', () => {
    triggerMorphing(modalMorphTestBtn, 'Modal İçi Yükleme Testi');
  });

  studioModal.addEventListener('click', (e) => {
    if (e.target === studioModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && studioModal.classList.contains('open')) {
      closeModal();
    }
  });

  // Yüzen Bağımsız Navbar & İçindekiler Menüsü Etkileşimleri
  const tocDropdown = document.getElementById('nav-toc-dropdown');
  const tocTriggerBtn = document.getElementById('toc-trigger-btn');
  const tocItems = document.querySelectorAll('.floating-toc-menu .toc-item');
  const floatingNavCta = document.getElementById('floating-nav-cta');

  if (tocDropdown && tocTriggerBtn) {
    // Tıklamayla Aç / Kapa (Mobil ve Masaüstü Tıklama Desteği)
    tocTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = tocDropdown.classList.toggle('is-open');
      tocTriggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Menü öğesine tıklandığında menüyü kapat
    tocItems.forEach(item => {
      item.addEventListener('click', () => {
        tocDropdown.classList.remove('is-open');
        tocTriggerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Dışarıya tıklandığında menüyü kapat
    document.addEventListener('click', (e) => {
      if (!tocDropdown.contains(e.target)) {
        tocDropdown.classList.remove('is-open');
        tocTriggerBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // ESC tuşuna basıldığında menüyü kapat
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && tocDropdown.classList.contains('is-open')) {
        tocDropdown.classList.remove('is-open');
        tocTriggerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (floatingNavCta) {
    floatingNavCta.addEventListener('click', () => {
      openModal();
    });
  }

  addLog('Sistem', 'Liquid Button Optik Laboratuvarı ve 5 Arketip hazır.');
});
