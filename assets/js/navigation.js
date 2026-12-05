// Native links and disclosures work without JavaScript; this adds navigation feedback.
(() => {
    const nav = document.querySelector('.section-nav');
    const menuToggle = nav.querySelector('#menu-toggle');
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.querySelector(link.hash));
    let scheduled = false;

    function closeMenu() {
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
    });
    nav.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            menuToggle.focus();
        }
    });
    nav.addEventListener('focusout', event => {
        if (!nav.contains(event.relatedTarget)) closeMenu();
    });
    document.addEventListener('click', event => {
        if (!nav.contains(event.target)) closeMenu();
    });
    const mobileMenu = window.matchMedia('(max-width: 807px)');
    mobileMenu.addEventListener('change', () => {
        if (mobileMenu.matches && nav.contains(document.activeElement)) menuToggle.focus();
        if (!mobileMenu.matches && document.activeElement === menuToggle) links[0].focus();
        closeMenu();
    });
    // Only collapse the links after the keyboard-operable control is ready.
    nav.classList.add('nav-enhanced');

    function updateCurrentSection() {
        scheduled = false;
        const threshold = nav.getBoundingClientRect().bottom + 32;
        let current = sections[0];
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= threshold) current = section;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = sections[sections.length - 1];
        }
        for (const link of links) {
            if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }

    function scheduleUpdate() {
        if (!scheduled) {
            scheduled = true;
            requestAnimationFrame(updateCurrentSection);
        }
    }

    function expandLinkedGroup() {
        const target = document.getElementById(location.hash.slice(1));
        if (target instanceof HTMLDetailsElement) target.open = true;
        const group = target?.closest('details');
        if (group && !group.open) {
            group.open = true;
            target.scrollIntoView();
        }
        scheduleUpdate();
    }

    document.querySelectorAll('[data-expand]').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById(link.dataset.expand).open = true;
        });
    });
    links.forEach(link => {
        link.addEventListener('click', () => {
            // Close the dropdown before the native anchor jump; keep its sticky control visible.
            closeMenu();
            updateNavOffset();
            // Move focus out of the collapsed dropdown to the selected section.
            if (mobileMenu.matches) {
                const section = document.querySelector(link.hash);
                section.setAttribute('tabindex', '-1');
                section.focus({ preventScroll: true });
            }
        });
    });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    // Wrapped navigation needs a matching anchor offset on narrow screens.
    function updateNavOffset() {
        const offset = Math.ceil(nav.getBoundingClientRect().height) + 24;
        document.documentElement.style.setProperty('--nav-offset', `${offset}px`);
        scheduleUpdate();
    }
    if ('ResizeObserver' in window) {
        new ResizeObserver(updateNavOffset).observe(nav);
        window.addEventListener('resize', scheduleUpdate);
    } else {
        window.addEventListener('resize', updateNavOffset);
    }
    updateNavOffset();
    window.addEventListener('hashchange', expandLinkedGroup);
    document.querySelectorAll('details').forEach(group => group.addEventListener('toggle', scheduleUpdate));
    expandLinkedGroup();
})();
