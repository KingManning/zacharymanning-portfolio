// Native links and disclosures work without JavaScript; this adds navigation feedback.
(() => {
    const nav = document.querySelector('.section-nav');
    const menuToggle = nav.querySelector('#menu-toggle');
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.querySelector(link.hash));
    const scrollTolerance = 2; // Allow for fractional scroll positions.
    let navOffset = 0;
    let selection = null;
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

    function currentSection() {
        const { scrollY, innerHeight } = window;
        const maxScroll = document.documentElement.scrollHeight - innerHeight;
        if (maxScroll <= scrollTolerance) return selection?.section || sections[0];

        const atBottom = scrollY >= maxScroll - scrollTolerance;
        if (selection) {
            const { section, landingY } = selection;
            const top = section.getBoundingClientRect().top;
            // On tall screens multiple sections share the last possible scroll position.
            if (atBottom && top >= navOffset - scrollTolerance) {
                selection.landingY = scrollY;
                return section;
            }
            // Expanding a disclosure can move the footer without the visitor scrolling.
            if (landingY !== null) {
                const stayedHere = Math.abs(scrollY - landingY) <= scrollTolerance;
                if (stayedHere && top >= 0 && top < innerHeight) return section;
                selection = null;
            }
        }
        if (atBottom) return sections[sections.length - 1];
        const threshold = nav.getBoundingClientRect().bottom + 32;
        let current = sections[0];
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= threshold) current = section;
        }
        return current;
    }

    function updateCurrentSection() {
        scheduled = false;
        const current = currentSection();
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

    function followHash() {
        const target = document.getElementById(location.hash.slice(1));
        selection = sections.includes(target) ? { section: target, landingY: null } : null;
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
    links.forEach((link, index) => {
        link.addEventListener('click', event => {
            const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
            if (event.defaultPrevented || modified) return;
            // Re-selecting the same anchor may trigger neither hashchange nor scroll.
            const section = sections[index];
            selection = { section, landingY: null };
            closeMenu();
            updateNavOffset();
            // Move focus out of the collapsed dropdown to the selected section.
            if (mobileMenu.matches) {
                section.setAttribute('tabindex', '-1');
                section.focus({ preventScroll: true });
            }
        });
    });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    // Wrapped navigation needs a matching anchor offset on narrow screens.
    function updateNavOffset() {
        navOffset = Math.ceil(nav.getBoundingClientRect().height) + 24;
        document.documentElement.style.setProperty('--nav-offset', `${navOffset}px`);
        scheduleUpdate();
    }
    if ('ResizeObserver' in window) {
        new ResizeObserver(updateNavOffset).observe(nav);
        // Fonts and the workflow diagram can change the page height after an anchor jump.
        new ResizeObserver(scheduleUpdate).observe(document.body);
        window.addEventListener('resize', scheduleUpdate);
    } else {
        window.addEventListener('resize', updateNavOffset);
    }
    updateNavOffset();
    window.addEventListener('hashchange', followHash);
    window.addEventListener('pageshow', scheduleUpdate);
    document.querySelectorAll('details').forEach(group => group.addEventListener('toggle', scheduleUpdate));
    followHash();
})();
