
        lucide.createIcons();

/* Tentang Saya: kartu Keahlian dan Organisasi bisa diklik */
(function () {
    function goTo(id, before) {
        const target = document.getElementById(id);
        if (!target) return;
        if (before) before();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function bind(selector, handler, label) {
        const card = document.querySelector(selector);
        if (!card) return;
        card.setAttribute('role', 'link');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', label);
        card.classList.add('ab-link');
        card.addEventListener('click', handler);
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
        });
    }

    /* Keahlian -> section Keahlian */
    bind('.ab-skill', () => goTo('skills'), 'Lihat bagian Keahlian');

    /* Organisasi -> section Pengalaman, tab Pengalaman Organisasi */
    bind('.ab-org', () => goTo('experience', () => {
        const orgBtn = document.querySelector('.exp-switch-btn[data-key="org"]');
        if (orgBtn && !orgBtn.classList.contains('active')) orgBtn.click();
    }), 'Lihat bagian Pengalaman Organisasi');
})();

/* Navbar: tandai menu aktif sesuai section */
(function () {
    const nav = document.querySelector('.nb-pill');
    const toggle = document.getElementById('nb-menu-toggle');
    const menu = document.getElementById('nb-links');
    if (!nav || !toggle || !menu) return;

    function setMenuOpen(isOpen) {
        nav.classList.toggle('is-menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    toggle.addEventListener('click', () => {
        setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', event => {
        if (!nav.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) setMenuOpen(false);
    });
})();

(function () {
    const wrap = document.getElementById('nb-links');
    const links = Array.from(wrap.querySelectorAll('a'));
    const map = links.map(a => ({ a, ids: a.dataset.spy.split(',') }));
    function update() {
        const line = window.innerHeight * 0.35;
        let current = map[0];
        map.forEach(m => m.ids.forEach(id => {
            const el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top <= line) current = m;
        }));
        links.forEach(a => a.classList.toggle('is-active', a === current.a));
        const a = current.a;
        if (wrap.scrollWidth > wrap.clientWidth) {
            wrap.scrollTo({ left: a.offsetLeft - (wrap.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
        }
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

/* Tentang Saya: animasi saat scroll + hitung IPK */
(function () {
    const items = document.querySelectorAll('.ab-reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function countUp(el) {
        const target = parseFloat(el.dataset.count);
        if (reduce || isNaN(target)) return;
        const start = performance.now();
        const dur = 1600;
        (function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(2);
            if (p < 1) requestAnimationFrame(tick);
        })(start);
    }

    if (!('IntersectionObserver' in window)) {
        items.forEach(i => i.classList.add('is-in'));
        return;
    }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            const num = e.target.querySelector('[data-count]');
            if (num) countUp(num);
            io.unobserve(e.target);
        });
    }, { threshold: 0.18 });
    items.forEach(i => io.observe(i));
})();

        const skillTabs = document.querySelectorAll('.skill-tab');
        const skillCards = document.querySelectorAll('.skill-card');
        const skillLogoCards = Array.from(document.querySelectorAll('#skill-grid .skill-logo'));
const skillGrid = document.getElementById('skill-grid');
const softCards = Array.from(document.querySelectorAll('#skill-grid .skill-card[data-category="soft"]'));
/* Penanda posisi tiap kartu untuk layout Bento (berdasarkan judul) */
softCards.forEach(card => {
    const t = (card.querySelector('h3')?.textContent || '').toLowerCase();
    card.dataset.slot = t.includes('tanggung') ? 'tj'
        : t.includes('kepemimpinan') ? 'kp'
        : t.includes('waktu') ? 'wk'
        : t.includes('kerja tim') ? 'tm'
        : t.includes('public') ? 'ps' : 'x';
});
        const skillMarquee = document.getElementById('skill-marquee');
        const skillMarqueeRails = Array.from(skillMarquee.querySelectorAll('.skill-marquee-rail'));

        skillMarqueeRails.forEach((rail, rowIndex) => {
            const rowCards = rowIndex === 2 ? softCards : skillLogoCards.filter((_, index) => index % 2 === rowIndex);
            const track = document.createElement('div');
            track.className = 'skill-marquee-track';

            [false, true].forEach(isDuplicate => {
                const group = document.createElement('div');
                group.className = 'skill-marquee-group';
                if (isDuplicate) group.setAttribute('aria-hidden', 'true');

                rowCards.forEach(card => {
                    const copy = card.cloneNode(true);
                    copy.classList.remove('is-hidden', 'is-visible');
                    group.appendChild(copy);
                });

                track.appendChild(group);
            });

            rail.appendChild(track);
        });

        skillTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const filter = tab.dataset.filter;
                skillMarquee.classList.toggle('is-hidden', filter !== 'all');
skillGrid.classList.toggle('is-all', filter === 'all');
skillGrid.classList.toggle('is-soft', filter === 'soft');

                skillTabs.forEach(t => {
                    const isActive = t === tab;
                    t.classList.toggle('active', isActive);
                    t.setAttribute('aria-selected', isActive);
                });

                skillCards.forEach(card => {
                    const show = filter === 'all'
                        ? card.dataset.category === 'soft'
                        : card.dataset.category === filter;
                    card.classList.toggle('is-hidden', !show);
                    card.classList.remove('is-visible');
                    if (show) {
                        void card.offsetWidth; // restart animasi
                        card.classList.add('is-visible');
                    }
                });
            });
        });
        skillTabs[0].click();

        const projectTabs = document.querySelectorAll('.project-tab');
        const projectPanels = document.querySelectorAll('.project-panel');
        const projectTabsContainer = document.getElementById('project-tabs');

        function closeProjectMenu() {
            projectTabsContainer.classList.remove('is-open');

            projectTabs.forEach(tab => {
                tab.classList.remove('active');
                tab.setAttribute('aria-selected', 'false');
            });

            projectPanels.forEach(panel => {
                panel.classList.add('is-hidden');
                panel.classList.remove('is-visible');
                panel.setAttribute('aria-hidden', 'true');
            });
        }

        projectTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.target;
                projectTabsContainer.classList.add('is-open');

                projectTabs.forEach(t => {
                    const isActive = t === tab;
                    t.classList.toggle('active', isActive);
                    t.setAttribute('aria-selected', isActive);
                });

                projectPanels.forEach(panel => {
                    const show = panel.id === target;
                    panel.classList.toggle('is-hidden', !show);
                    panel.classList.remove('is-visible');
                    panel.setAttribute('aria-hidden', String(!show));
                    if (show) {
                        void panel.offsetWidth; // restart animasi
                        panel.classList.add('is-visible');
                    }
                });
            });
        });

        const projectSectionObserver = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting) {
                closeProjectMenu();
            }
        });
        projectSectionObserver.observe(document.getElementById('projects'));

        /* ===== MODAL GAMBAR (Design & Sertifikat) ===== */
        const imageModal = document.getElementById('image-modal');
        const imageModalBody = document.getElementById('image-modal-body');
        const imageModalTitle = document.getElementById('image-modal-title');
        const imageModalClose = document.getElementById('image-modal-close');
        let lastModalTrigger = null;

        function openImageModal(images, title, trigger) {
            imageModalBody.innerHTML = '';
            images.forEach((src, i) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = images.length > 1 ? title + ' - lembar ' + (i + 1) : title;
                img.className = 'w-full h-auto rounded-xl bg-white shadow-sm';
                imageModalBody.appendChild(img);
            });
            imageModalTitle.textContent = title;
            imageModalBody.scrollTop = 0;
            lastModalTrigger = trigger;
            imageModal.classList.remove('hidden');
            imageModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            imageModalClose.focus();
        }

        function closeImageModal() {
            imageModal.classList.add('hidden');
            imageModal.classList.remove('flex');
            imageModalBody.innerHTML = '';
            document.body.style.overflow = '';
            if (lastModalTrigger) lastModalTrigger.focus();
        }

        document.querySelectorAll('#project-design article, #project-certs article').forEach(card => {
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');

            const openCard = () => {
                const captionEl = card.querySelector('p.text-center');
                const title = captionEl ? captionEl.textContent.trim() : '';
                const images = card.dataset.images
                    ? card.dataset.images.split(',').map(s => s.trim())
                    : [card.querySelector('img').getAttribute('src')];
                openImageModal(images, title, card);
            };

            card.addEventListener('click', openCard);
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCard();
                }
            });
        });

        /* ===== GALERI DOKUMENTASI APLIKASI ===== */
        const galleryModal = document.getElementById('gallery-modal');
        const galleryTitle = document.getElementById('gallery-title');
        const galleryCounter = document.getElementById('gallery-counter');
        const galleryMain = document.getElementById('gallery-main');
        const galleryThumbs = document.getElementById('gallery-thumbs');
        const galleryClose = document.getElementById('gallery-close');
        const galleryPrev = document.getElementById('gallery-prev');
        const galleryNext = document.getElementById('gallery-next');
        let galleryImages = [];
        let galleryIndex = 0;
        let galleryTrigger = null;

        function showGalleryImage(index) {
            galleryIndex = (index + galleryImages.length) % galleryImages.length;
            galleryMain.src = galleryImages[galleryIndex];
            galleryMain.alt = galleryTitle.textContent + ' - dokumentasi ' + (galleryIndex + 1);
            galleryCounter.textContent = 'Foto ' + (galleryIndex + 1) + ' dari ' + galleryImages.length;

            Array.from(galleryThumbs.children).forEach((thumb, i) => {
                const isActive = i === galleryIndex;
                thumb.classList.toggle('is-active', isActive);
                thumb.setAttribute('aria-current', String(isActive));
            });

            const activeThumb = galleryThumbs.children[galleryIndex];
            if (activeThumb) activeThumb.scrollIntoView({ block: 'nearest', inline: 'center' });
        }

        function openGallery(folder, count, title, trigger) {
            galleryImages = [];
            galleryThumbs.innerHTML = '';
            galleryTitle.textContent = title;

            for (let i = 1; i <= count; i++) {
                const src = folder + '/' + i + '.png';
                galleryImages.push(src);

                const thumb = document.createElement('button');
                thumb.type = 'button';
                thumb.className = 'gallery-thumb';
                thumb.setAttribute('aria-label', 'Tampilkan foto ' + i);
                const thumbImg = document.createElement('img');
                thumbImg.src = src;
                thumbImg.alt = '';
                thumbImg.loading = 'lazy';
                thumb.appendChild(thumbImg);
                thumb.addEventListener('click', () => showGalleryImage(i - 1));
                galleryThumbs.appendChild(thumb);
            }

            galleryTrigger = trigger;
            galleryModal.classList.remove('hidden');
            galleryModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            showGalleryImage(0);
            galleryClose.focus();
        }

        function closeGallery() {
            galleryModal.classList.add('hidden');
            galleryModal.classList.remove('flex');
            galleryMain.src = '';
            galleryThumbs.innerHTML = '';
            document.body.style.overflow = '';
            if (galleryTrigger) galleryTrigger.focus();
        }

        document.querySelectorAll('.app-gallery-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                openGallery(btn.dataset.folder, parseInt(btn.dataset.count, 10), btn.dataset.title, btn);
            });
        });

        galleryPrev.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
        galleryNext.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
        galleryClose.addEventListener('click', closeGallery);
        galleryModal.addEventListener('click', e => {
            if (e.target === galleryModal) closeGallery();
        });
        document.addEventListener('keydown', e => {
            if (galleryModal.classList.contains('hidden')) return;
            if (e.key === 'Escape') closeGallery();
            if (e.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
            if (e.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
        });

        /* ===== PENGALAMAN: tombol Detail (buka / tutup) ===== */
        document.querySelectorAll('.exp-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.exp-item');
                const isOpen = item.classList.toggle('is-open');
                btn.setAttribute('aria-expanded', String(isOpen));
            });
        });

        /* ===== BENTO Design & Sertifikat: deteksi portrait / landscape ===== */
        document.querySelectorAll('#project-design, #project-certs').forEach(panel => {
            panel.classList.add('bento');

            panel.querySelectorAll(':scope > article').forEach(card => {
                // Kartu berisi beberapa lembar (Sertifikat 1) selalu lebar
                if (card.dataset.images) {
                    card.classList.add('is-wide');
                    return;
                }

                // Bisa dipaksa manual: data-shape="landscape" atau "portrait"
                if (card.dataset.shape) {
                    card.classList.toggle('is-wide', card.dataset.shape === 'landscape');
                    return;
                }

                const firstImg = card.querySelector('img');
                if (!firstImg) return;

                const probe = new Image();
                probe.onload = () => {
                    const ratio = probe.naturalWidth / probe.naturalHeight;
                    card.classList.toggle('is-wide', ratio > 1.2);
                };
                probe.src = firstImg.getAttribute('src');
            });
        });

        /* ===== PENGALAMAN: toggle switch ===== */
const expSwitch = document.getElementById('exp-switch');
const expSwitchBtns = expSwitch.querySelectorAll('.exp-switch-btn');
const expPanels = document.querySelectorAll('.exp-panel');

expSwitchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        expSwitch.dataset.active = btn.dataset.key;

        expSwitchBtns.forEach(b => {
            const isActive = b === btn;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-selected', String(isActive));
        });

        expPanels.forEach(panel => {
            const show = panel.id === btn.dataset.target;
            panel.classList.toggle('is-hidden', !show);
            panel.classList.remove('is-visible');
            panel.setAttribute('aria-hidden', String(!show));
            if (show) {
                void panel.offsetWidth; // restart animasi
                panel.classList.add('is-visible');
            }
        });
    });
});

/* Klik foto pengalaman -> buka modal gambar (memakai modal yang sudah ada) */
document.querySelectorAll('.exp-photos[data-count]').forEach(group => {
    const photos = Array.from(group.querySelectorAll('.exp-photo img'));
    const sources = photos.map(img => img.getAttribute('src'));
    const card = group.closest('.exp-card');
    const title = card.querySelector('h4').textContent.trim();

    group.querySelectorAll('.exp-photo').forEach(btn => {
        btn.addEventListener('click', () => openImageModal(sources, title, btn));
    });
});

/* Foto dokumentasi landscape (Satgas PPKS) -> buka modal gambar */
document.querySelectorAll('.exp-doc').forEach(btn => {
    const title = btn.closest('.exp-card').querySelector('h4').textContent.trim();
    btn.addEventListener('click', () => {
        openImageModal([btn.querySelector('img').getAttribute('src')], title, btn);
    });
});

/* Form kontak -> buka aplikasi email dengan isi terisi */
document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const subject = encodeURIComponent('Pesan dari ' + name);
    const body = encodeURIComponent(message + '\n\nNama/Perusahaan: ' + name + '\nEmail: ' + email);
    window.location.href = 'mailto:fasniefwaj@gmail.com?subject=' + subject + '&body=' + body;
});

imageModalClose.addEventListener('click', closeImageModal);
        imageModal.addEventListener('click', e => {
            if (e.target === imageModal) closeImageModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !imageModal.classList.contains('hidden')) closeImageModal();
        });
    

/* ===== Scroll reveal: bertahap, berulang setiap masuk viewport ===== */
(function () {
    try {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window)) return;

        var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
        var kids = function (el) { return Array.prototype.slice.call(el.children); };
        var groups = [];

        /* list: [elemen atau array, efek, delay awal (ms), selisih antar elemen (ms)] */
        function add(root, list) {
            if (!root) return;
            var items = [];
            list.forEach(function (it) {
                var els = Array.isArray(it[0]) ? it[0] : [it[0]];
                els.forEach(function (el, i) {
                    if (!el) return;
                    el.classList.add('rv', 'rv-' + it[1]);
                    el.style.setProperty('--rv-d', (it[2] + (it[3] || 0) * i) + 'ms');
                    items.push(el);
                });
            });
            var g = { root: root, items: items };
            root._rvg = g;
            groups.push(g);
        }

        function header(sec) {
            var h = $('.text-center', sec)[0];
            if (h) add(h, [[kids(h), 'up', 0, 120]]);
        }

        /* ---- Keahlian ---- */
        var skills = $('#skills')[0];
        if (skills) {
            header(skills);
            var tabs = $('#skill-tabs')[0];
            if (tabs) add(tabs, [[$('.skill-tab', tabs), 'up', 0, 70]]);
            var mq = $('#skill-marquee')[0];
            if (mq) add(mq, [[mq, 'fade', 0]]);
            var grid = $('#skill-grid')[0];
            if (grid) add(grid, [[grid, 'up', 0]]);
        }

        /* ---- Portofolio ---- */
        var proj = $('#projects')[0];
        if (proj) {
            header(proj);
            var pt = $('#project-tabs')[0];
            if (pt) add(pt, [[$('.folder-card', pt), 'scale', 0, 130]]);
        }

        /* ---- Pengalaman ---- */
        var exp = $('#experience')[0];
        if (exp) {
            header(exp);
            var sw = $('#exp-switch')[0];
            if (sw) add(sw, [[sw, 'scale', 0]]);

            $('.exp-card', exp).forEach(function (card) {
                var mirror = !!card.querySelector('.exp-cutout-left');
                var photos = card.querySelector('.exp-photos');
                var text = card.querySelector(':scope > div:last-child');
                var list = [];
                if (photos) list.push([photos, mirror ? 'right' : 'left', 0]);
                if (text) {
                    var parts = kids(text).filter(function (el) { return !el.classList.contains('exp-cutout'); });
                    list.push([parts, mirror ? 'left' : 'right', 150, 110]);
                    var cut = text.querySelector('.exp-cutout');
                    if (cut) list.push([cut, 'scale', 450]);
                }
                add(card, list);
            });
        }

        /* ---- Kontak ---- */
        var cbox = $('#contact .container > div')[0];
        if (cbox) {
            var left = $('.grid > div', cbox)[0];
            var form = $('#contact-form')[0];
            var list = [[cbox, 'scale', 0]];
            if (left) {
                list.push([kids(left).slice(0, 3), 'up', 200, 120]);
                list.push([$('.space-y-4 > div', left), 'left', 560, 110]);
            }
            if (form) list.push([form, 'right', 400]);
            add(cbox, list);
        }

        /* ---- Footer ---- */
        var foot = $('footer')[0];
        if (foot) add(foot, [[$('.container > div', foot), 'up', 0, 140]]);

        /* ---- Observer: masuk viewport = tampil, keluar total = reset (bisa diputar ulang) ---- */
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var g = e.target._rvg;
                if (!g) return;
                var seen = e.isIntersecting && (e.intersectionRatio >= 0.12 || e.intersectionRect.height >= window.innerHeight * 0.25);
                if (seen) {
                    g.items.forEach(function (el) { el.classList.add('in'); });
                } else if (!e.isIntersecting) {
                    g.items.forEach(function (el) { el.classList.remove('in'); });
                }
            });
        }, { threshold: [0, 0.05, 0.1, 0.12, 0.2, 0.3, 0.5] });
        groups.forEach(function (g) { io.observe(g.root); });

        document.documentElement.classList.add('js-rv');

        /* Pengaman: jika ada grup di layar yang belum tampil, paksa tampil */
        setTimeout(function () {
            groups.forEach(function (g) {
                var r = g.root.getBoundingClientRect();
                if (r.bottom > 0 && r.top < window.innerHeight && r.height > 0) {
                    g.items.forEach(function (el) { el.classList.add('in'); });
                }
            });
        }, 2500);
    } catch (err) {
        document.documentElement.classList.remove('js-rv');
    }
})();

/* ===== Tentang Saya: animasi yang sudah ada kini bisa diputar ulang ===== */
(function () {
    try {
        if (!('IntersectionObserver' in window)) return;
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;

        function countUp(el) {
            var target = parseFloat(el.dataset.count);
            if (isNaN(target)) return;
            var start = performance.now();
            (function tick(now) {
                var p = Math.min((now - start) / 1600, 1);
                el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(2);
                if (p < 1) requestAnimationFrame(tick);
            })(start);
        }

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var el = e.target;
                if (!e.isIntersecting) {
                    if (el.classList.contains('is-in')) {
                        el.style.transition = 'none';
                        el.classList.remove('is-in');
                        void el.offsetWidth;
                        el.style.transition = '';
                        el._left = true;
                    }
                } else if (e.intersectionRatio >= 0.18 && !el.classList.contains('is-in')) {
                    el.classList.add('is-in');
                    var num = el.querySelector('[data-count]');
                    if (num && el._left) countUp(num);
                }
            });
        }, { threshold: [0, 0.18] });
        document.querySelectorAll('.ab-reveal').forEach(function (el) { io.observe(el); });
    } catch (err) {}
})();
