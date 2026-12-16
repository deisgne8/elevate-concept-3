(() => {
  const updateScrollbarWidth = () => {
    document.documentElement.style.setProperty('--viewport-scrollbar-width', `${Math.max(0, window.innerWidth - document.documentElement.clientWidth)}px`);
  };
  updateScrollbarWidth();
  window.addEventListener('resize', updateScrollbarWidth, { passive: true });
  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('.menu-toggle');
  const bannerMenu = document.querySelector('.banner-menu');
  const mobileMenu = document.querySelector('#mobile-menu');
  const menuOverlayClose = document.querySelector('.menu-overlay-close');
  const menuImage = document.querySelector('.mobile-menu-image img');
  const menuImageOverlay = document.querySelector('.menu-image-overlay');
  let menuImageRequest = 0;
  let menuImageOverlayActive = false;

  const philosophyTrigger = document.querySelector('.nav-trigger');
  const philosophyMenu = document.querySelector('#philosophy-menu');
  const selectionGallery = document.querySelector('.selection-gallery');
  const selectionControls = document.querySelectorAll('[data-selection-view]');
  const workflowSection = document.querySelector('.workflow-section');
  const workflowCards = document.querySelector('.workflow-card-grid');
  const leadershipImage = document.querySelector('.leadership-image');
  const tenetsSection = document.querySelector('.tenets-section');
  const tenetsCard = tenetsSection?.querySelector('.tenets-card');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealItems = document.querySelectorAll('.contact-panel-image img, .footer-wordmark img, .footer-panel-column');
    const contentObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-content-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .1 });
    revealItems.forEach((item, index) => {
      item.classList.add('content-entrance');
      if (item.matches('.footer-panel-column')) {
        item.style.setProperty('--content-reveal-delay', `${Array.from(item.parentElement.children).indexOf(item) * 90}ms`);
      }
      contentObserver.observe(item);
    });
  }
  const philosophyIntroSection = document.querySelector('.pillars-editorial');
  if (philosophyIntroSection && !reducedMotion && 'IntersectionObserver' in window) {
    philosophyIntroSection.classList.add('philosophy-intro-reveal');
    const philosophyIntroObserver = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      philosophyIntroSection.classList.add('is-intro-visible');
      observer.disconnect();
    }, { threshold: .15 });
    philosophyIntroObserver.observe(philosophyIntroSection);
  }
  const workSection = document.querySelector('.collection-work');
  const workGallery = workSection?.querySelector('.collection-work-gallery');
  if (workSection && workGallery && !reducedMotion) {
    const originalWorkItems = [...workGallery.querySelectorAll('.collection-work-item')];
    originalWorkItems.forEach(item => {
      const copy = item.cloneNode(true);
      copy.classList.add('collection-work-clone');
      copy.setAttribute('aria-hidden', 'true');
      workGallery.appendChild(copy);
    });
    let workTicking = false;
    let workReady = !('IntersectionObserver' in window);
    let workPosition = 0;
    if ('IntersectionObserver' in window) {
      workSection.classList.add('work-reveal-ready');
      const workObserver = new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        workSection.classList.add('work-revealed');
        window.setTimeout(() => { workReady = true; requestWorkUpdate(); }, 1450);
        observer.disconnect();
      }, {threshold: .12});
      workObserver.observe(workSection);
    }
    const updateWorkGallery = () => {
      workTicking = false;
      if (window.innerWidth <= 700) { workGallery.style.transform = ''; workPosition = 0; return; }
      const bounds = workSection.getBoundingClientRect();
      const hold = window.innerHeight * .4;
      const progress = workReady ? Math.max(0, Math.min(1, (-bounds.top - hold) / Math.max(1, bounds.height - window.innerHeight - hold))) : 0;
      const firstCopy = workGallery.querySelector('.collection-work-clone');
      const loopWidth = firstCopy ? firstCopy.offsetLeft - originalWorkItems[0].offsetLeft : 0;
      const target = loopWidth * 2 * progress;
      workPosition += (target - workPosition) * .18;
      if (Math.abs(target - workPosition) < .1) workPosition = target;
      const visiblePosition = loopWidth ? workPosition % loopWidth : 0;
      workGallery.style.transform = `translate3d(${-visiblePosition}px,0,0)`;
      if (workPosition !== target) requestWorkUpdate();
    };
    const requestWorkUpdate = () => { if (!workTicking) { workTicking = true; requestAnimationFrame(updateWorkGallery); } };
    window.addEventListener('scroll', requestWorkUpdate, {passive:true});
    window.addEventListener('resize', requestWorkUpdate, {passive:true});
    requestWorkUpdate();
  }
  const partnerShowcase = document.querySelector('.partners-showcase');
  const partnersEyebrow = document.querySelector('.partners-eyebrow');
  const partnersHeading = document.querySelector('#partners-title');
  const partnerCards = [...document.querySelectorAll('.partners-editorial-card')];
  if (partnersEyebrow && partnersHeading && !reducedMotion && 'IntersectionObserver' in window) {
    partnersEyebrow.classList.add('partners-eyebrow-reveal');
    partnersHeading.classList.add('section-heading-reveal');
    partnerCards.forEach((card, index) => {
      card.classList.add('partner-card-reveal');
      card.style.setProperty('--partner-reveal-delay', `${850 + index * 900}ms`);
    });
    const cardsObserver = new IntersectionObserver((entries, cardObserver) => {
      entries.forEach(cardEntry => {
        if (!cardEntry.isIntersecting) return;
        cardEntry.target.classList.add('is-visible');
        cardObserver.unobserve(cardEntry.target);
      });
    }, {threshold:0, rootMargin:'0px 0px 12% 0px'});
    partnerCards.forEach(card => cardsObserver.observe(card));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      partnersEyebrow.classList.add('is-visible');
      window.setTimeout(() => partnersHeading.classList.add('is-visible'), 350);
      observer.disconnect();
    }, {threshold:.1});
    observer.observe(partnersEyebrow);
  } else {
    partnersHeading?.classList.add('section-heading-reveal', 'is-visible');
  }
  if (partnerShowcase) {
    const partnerVisual = partnerShowcase.querySelector('.partners-showcase-visual');
    if (partnerVisual && !reducedMotion && 'IntersectionObserver' in window) {
      partnerVisual.classList.add('partner-image-reveal');
      const visualObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        partnerVisual.classList.add('is-visible');
        visualObserver.disconnect();
      }, {threshold:.05});
      visualObserver.observe(partnerShowcase);
    }
    const partnerData = {
      ennismore: ['Ennismore', 'Bringing hospitality expertise and lifestyle-led thinking to create meaningful experiences and places that inspire connection.', 'assets/partner-ennismore-mondrian-clean.png', 'assets/partner-ennismore.png', 'Mondrian beachfront residences and pool'],
      gensler: ['Gensler', 'Combining architectural vision and thoughtful design to shape environments that balance functionality, creativity and purpose.', 'assets/partner-gensler-mondrian.png', 'assets/partner-gensler.png', 'Mondrian Al Marjan Island Beach Residences'],
      bergman: ['Bergman Design House', 'Crafting considered interiors through refined aesthetics, materiality and detail, creating spaces that feel distinctive and timeless.', 'assets/partner-bergman-beach.png', 'assets/partner-bergman-new.png', 'Beachfront residences overlooking the pools and sea']
    };
    const tabs = [...partnerShowcase.querySelectorAll('[data-partner]')];
    const visual = partnerShowcase.querySelector('[data-partner-image]');
    const partnerLogos = Object.fromEntries(Object.entries(partnerData).map(([key, partner]) => {
      const image = new Image();
      image.src = partner[3];
      return [key, image];
    }));
    let partnerSelection = 0;
    const selectPartner = async (tab) => {
      const partner = partnerData[tab.dataset.partner];
      if (!partner || tab.getAttribute('aria-selected') === 'true') return;
      const selection = ++partnerSelection;
      tabs.forEach(item => item.setAttribute('aria-selected', String(item === tab)));
      const logo = partnerLogos[tab.dataset.partner];
      if (logo.decode) await logo.decode().catch(() => {});
      if (selection !== partnerSelection) return;
      visual.src = partner[2];
      visual.alt = partner[4];
      const logoElement = partnerShowcase.querySelector('[data-partner-logo]');
      logoElement.style.visibility = 'hidden';
      logoElement.src = partner[3];
      logoElement.alt = partner[0];
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (selection === partnerSelection) logoElement.style.visibility = '';
      }));
      partnerShowcase.querySelector('[data-partner-description]').textContent = partner[1];
      if (!reducedMotion && visual.animate) {
        visual.getAnimations().forEach(animation => animation.cancel());
        visual.animate([{opacity: .35}, {opacity: 1}], {duration: 450, easing: 'ease-out'});
        const description = partnerShowcase.querySelector('[data-partner-description]');
        description.getAnimations().forEach(animation => animation.cancel());
        description.animate([{opacity: .3, transform:'translateY(8px)'}, {opacity: 1, transform:'translateY(0)'}], {duration: 450, easing: 'ease-out'});
      }
    };
    tabs.forEach(tab => tab.addEventListener('click', () => selectPartner(tab)));
    if (!reducedMotion) {
      const section = partnerShowcase.closest('.partners');
      let ticking = false;
      const updatePartnerScroll = () => {
        ticking = false;
        if (window.innerWidth <= 700) return;
        const rect = section.getBoundingClientRect();
        const padding = 100;
        if (rect.top + padding > 0 || rect.bottom - padding < window.innerHeight) return;
        const progress = Math.max(0, Math.min(1, (-rect.top - padding) / Math.max(1, rect.height - padding * 2 - window.innerHeight)));
        selectPartner(tabs[Math.min(tabs.length - 1, Math.floor(progress * tabs.length))]);
      };
      const requestPartnerScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(updatePartnerScroll); } };
      window.addEventListener('scroll', requestPartnerScroll, {passive: true});
      window.addEventListener('resize', requestPartnerScroll, {passive: true});
      requestPartnerScroll();
    }
  }

  const sectionHeadings = [...document.querySelectorAll('main > section:not(.hero) h1, main > section:not(.hero) h2:not(.tenets-final-heading):not(#leadership-title):not(#pillars-editorial-title):not(#partners-title):not(#overview-title)')];
  const founderTitle = document.querySelector('#leadership-title');
  const founderPortrait = document.querySelector('.founder-portrait');
  if (founderPortrait && !reducedMotion && 'IntersectionObserver' in window) {
    founderPortrait.classList.add('portrait-reveal');
    const portraitObserver = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      founderPortrait.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.15 });
    portraitObserver.observe(founderPortrait);
  }
  if (founderTitle && !reducedMotion && 'IntersectionObserver' in window) {
    const founderEditorial = founderTitle.closest('.founder-editorial');
    founderEditorial?.classList.add('founder-section-reveal');
    const label = founderTitle.textContent.trim();
    let letterIndex = 0;
    founderTitle.setAttribute('aria-label', label);
    founderTitle.replaceChildren(...label.split(' ').flatMap((word, wordIndex) => {
      const group = document.createElement('span');
      group.className = 'founder-reveal-word';
      group.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(letter => {
        const character = document.createElement('span');
        character.className = 'founder-reveal-letter';
        character.textContent = letter;
        character.style.transitionDelay = `${letterIndex++ * 14}ms`;
        group.appendChild(character);
      });
      if (wordIndex === 5) {
        const lineBreak = document.createElement('br');
        lineBreak.className = 'founder-quote-break';
        return [document.createTextNode(' '), lineBreak, group];
      }
      return wordIndex ? [document.createTextNode(' '), group] : [group];
    }));
    founderTitle.classList.add('founder-letter-reveal');
    const founderObserver = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      founderEditorial?.classList.add('is-visible');
      window.setTimeout(() => founderTitle.classList.add('is-visible'), 700);
      window.setTimeout(() => founderEditorial?.classList.add('founder-copy-visible'), 700 + letterIndex * 14 + 650);
      observer.disconnect();
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
    founderObserver.observe(founderEditorial || founderTitle);
  }
  sectionHeadings.forEach((heading) => heading.classList.add('section-heading-reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    sectionHeadings.forEach((heading) => heading.classList.add('is-visible'));
  } else {
    const headingObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const revealDelay = entry.target.id === 'leadership-title' ? 250 : 0;
        window.setTimeout(() => {
          entry.target.classList.add('is-visible');
          entry.target.closest('.blank-section')?.classList.add('is-visible');
        }, revealDelay);
        observer.unobserve(entry.target);
      });
    }, { threshold: .22 });
    sectionHeadings.forEach((heading) => headingObserver.observe(heading));
  }

  const sectionParagraphs = [...document.querySelectorAll(
    '.workflow-description, .leadership-copy > p, .contact-copy > p, .social-card > p:not(.social-card-meta):not(.social-card-date)'
  )];
  sectionParagraphs.forEach((paragraph) => paragraph.classList.add('section-paragraph-reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    sectionParagraphs.forEach((paragraph) => paragraph.classList.add('is-visible'));
  } else {
    const paragraphObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .22 });
    sectionParagraphs.forEach((paragraph) => paragraphObserver.observe(paragraph));
  }

  const overviewSection = document.querySelector('.blank-section');
  const heroSection = document.querySelector('.hero');
  const discoverHeading = document.querySelector('#overview-title');
  const discoverLetters = [];
  if (discoverHeading && !reducedMotion) {
    discoverHeading.setAttribute('aria-label', [...discoverHeading.querySelectorAll(':scope > span')].map(line => line.textContent.trim()).join(' '));
    discoverHeading.querySelectorAll(':scope > span').forEach(line => {
      const characters = Array.from(line.textContent, character => {
        if (character === ' ') return document.createTextNode(' ');
        const letter = document.createElement('span');
        letter.className = 'discover-heading-letter';
        letter.setAttribute('aria-hidden', 'true');
        letter.textContent = character;
        discoverLetters.push(letter);
        return letter;
      });
      line.replaceChildren(...characters);
    });
  }
  if (overviewSection && heroSection) {
    let overviewLayerTicking = false;
    const updateOverviewLayer = () => {
      overviewLayerTicking = false;
      const bounds = overviewSection.getBoundingClientRect();
      heroSection.classList.toggle('is-overview-layer', bounds.bottom > 0);
      document.body.classList.toggle('discover-header-active', bounds.top <= 48 && bounds.bottom > 48 && heroSection.classList.contains('final-content-visible'));
      const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const blurHeight = Math.min(9 * rootFontSize, Math.max(5 * rootFontSize, window.innerWidth * .09));
      overviewSection.classList.toggle('is-discover-blur-active', bounds.top <= window.innerHeight - blurHeight && bounds.bottom >= window.innerHeight);
      if (!reducedMotion) {
        const headingTop = discoverHeading ? discoverHeading.getBoundingClientRect().top : bounds.top;
        const mediaProgress = Math.max(0, Math.min(1, (window.innerHeight * .9 - headingTop) / (window.innerHeight * .72)));
        overviewSection.style.setProperty('--discover-media-shift', `${(140 - mediaProgress * 400).toFixed(2)}px`);
        const mediaReveal = Math.max(0, Math.min(1, (window.innerHeight * .9 - headingTop) / (window.innerHeight * .22)));
        overviewSection.style.setProperty('--discover-media-opacity', mediaReveal.toFixed(3));
      }
      if (discoverHeading && discoverLetters.length) {
        const headingTop = discoverHeading.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (window.innerHeight * .85 - headingTop) / (window.innerHeight * .6)));
        discoverLetters.forEach((letter, index) => {
          const reveal = Math.max(0, Math.min(1, progress * (discoverLetters.length + 1) - index));
          const easedReveal = reveal * reveal * (3 - 2 * reveal);
          letter.style.color = `rgba(255, 255, 255, ${(.15 + easedReveal * .85).toFixed(3)})`;
        });
      }
    };
    const requestOverviewLayer = () => {
      if (overviewLayerTicking) return;
      overviewLayerTicking = true;
      window.requestAnimationFrame(updateOverviewLayer);
    };
    window.addEventListener('scroll', requestOverviewLayer, {passive:true});
    window.addEventListener('resize', requestOverviewLayer, {passive:true});
    requestOverviewLayer();
  }

  if (tenetsSection && tenetsCard && !reducedMotion) {
    let tenetsTicking = false;
    let tenetsVideoTimer = null;
    let tenetsVideoVisible = false;
    const tenetsVideo = tenetsSection.querySelector('.tenets-video');
    const updateTenets = () => {
      tenetsTicking = false;
      const top = tenetsSection.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, tenetsSection.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      // Keep the card expansion and the final editorial handoff as separate
      // scroll phases. This gives the original heading/copy room to exit
      // before the final heading and paragraph begin revealing.
      const expansion = Math.min(1, Math.max(0, (progress - .22) / .58));
      const cardGrowth = Math.min(1, expansion / .9);
      const smoothGrowth = cardGrowth * cardGrowth * (3 - 2 * cardGrowth);
      const initialExit = Math.min(1, Math.max(0, (expansion - .72) / .12));
      const finalReveal = Math.min(1, Math.max(0, (expansion - .86) / .14));
      const eyebrowReveal = Math.min(1, Math.max(0, progress / .08));
      const cardReveal = Math.min(1, Math.max(0, (progress - .08) / .12));
      const overlayReveal = Math.min(1, Math.max(0, progress / .16));
      tenetsSection.style.setProperty('--tenets-eyebrow-reveal', eyebrowReveal.toFixed(3));
      tenetsSection.style.setProperty('--tenets-card-entry-reveal', cardReveal.toFixed(3));
      tenetsSection.style.setProperty('--tenets-card-entry-offset', `${((1 - cardReveal) * 8).toFixed(2)}rem`);
      tenetsSection.style.setProperty('--tenets-overlay-opacity', (overlayReveal * .28).toFixed(3));
      tenetsCard.style.setProperty('--tenets-growth', smoothGrowth.toFixed(4));
      tenetsCard.classList.toggle('has-wide-title', tenetsCard.getBoundingClientRect().width >= 680);
      tenetsCard.style.setProperty('--tenets-initial-exit', initialExit.toFixed(3));
      tenetsCard.style.setProperty('--tenets-final-opacity', finalReveal.toFixed(3));
      tenetsSection.classList.toggle('is-tenets-expanded', expansion > .72);
      tenetsSection.classList.toggle('is-tenets-final', expansion > .96);
      if (tenetsVideo) {
        if (finalReveal >= 1 && !tenetsVideoVisible && !tenetsVideoTimer) {
          tenetsVideoTimer = window.setTimeout(() => {
            tenetsVideoVisible = true;
            tenetsVideoTimer = null;
            tenetsSection.style.setProperty('--tenets-video-opacity', '1');
            tenetsVideo.play().catch(() => {});
          }, 500);
        } else if (finalReveal < 1) {
          if (tenetsVideoTimer) {
            window.clearTimeout(tenetsVideoTimer);
            tenetsVideoTimer = null;
          }
          tenetsVideoVisible = false;
          tenetsSection.style.setProperty('--tenets-video-opacity', '0');
          tenetsVideo.pause();
          tenetsVideo.currentTime = 0;
        }
      }
    };
    const requestTenetsUpdate = () => {
      if (!tenetsTicking) {
        tenetsTicking = true;
        window.requestAnimationFrame(updateTenets);
      }
    };
    window.addEventListener('scroll', requestTenetsUpdate, { passive:true });
    window.addEventListener('resize', requestTenetsUpdate, { passive:true });
    requestTenetsUpdate();
  }

  const featurePrelude = document.querySelector('.feature-prelude');
  const collectionShowcase = document.querySelector('.pillars-horizontal');
  const collectionTrack = collectionShowcase?.querySelector('.pillars-horizontal-track');
  const collectionViewport = collectionShowcase?.querySelector('.pillars-horizontal-sticky');
  const collectionCards = collectionShowcase ? [...collectionShowcase.querySelectorAll('.collection-showcase-card')] : [];
  if (collectionShowcase && collectionTrack && collectionViewport && !reducedMotion) {
    collectionCards.forEach(card => {
      const title = card.querySelector('div > p');
      if (!title) return;
      const label = title.textContent.trim();
      title.setAttribute('aria-label', label);
      title.replaceChildren(...Array.from(label, (letter, index) => {
        const character = document.createElement('span');
        character.textContent = letter === ' ' ? '\u00a0' : letter;
        character.setAttribute('aria-hidden', 'true');
        character.style.setProperty('--letter-delay', (index / Math.max(1, label.length - 1) * .42).toFixed(3));
        return character;
      }));
    });
    let collectionTicking = false;
    const updateCollection = () => {
      collectionTicking = false;
      if (window.innerWidth <= 700) { collectionShowcase.classList.remove('is-philosophy-exiting'); collectionTrack.style.transform = ''; collectionCards.forEach(card => { card.style.removeProperty('--card-width'); card.style.removeProperty('--card-reveal'); }); return; }
      const bounds = collectionShowcase.getBoundingClientRect();
      const hold = window.innerHeight * .25;
      const distance = Math.max(1, collectionShowcase.offsetHeight - window.innerHeight - hold);
      const progress = Math.max(0, Math.min(1, (-bounds.top - hold) / distance));
      collectionShowcase.classList.toggle('is-philosophy-exiting', progress >= 0.86);
      // Each scroll interval brings the next narrow card into the same
      // position while it expands; completed cards keep their full width.
      const phase = Math.min(collectionCards.length, progress * (collectionCards.length + .35));
      let offset = 0;
      collectionCards.forEach((card, index) => {
        const reveal = Math.max(0, Math.min(1, phase - index));
        const smooth = reveal * reveal * (3 - 2 * reveal);
        const width = window.innerWidth * (.24 + .36 * smooth);
        card.style.setProperty('--card-width', `${width.toFixed(2)}px`);
        card.style.setProperty('--card-reveal', smooth.toFixed(4));
        const passed = Math.max(0, Math.min(1, phase - index - 1));
        offset += width * passed;
      });
      const introTravel = window.innerWidth * .76 * Math.max(0, Math.min(1, phase));
      collectionTrack.style.transform = `translate3d(${-(introTravel + offset)}px,0,0)`;
    };
    const requestCollectionUpdate = () => {
      if (!collectionTicking) { collectionTicking = true; requestAnimationFrame(updateCollection); }
    };
    window.addEventListener('scroll', requestCollectionUpdate, { passive: true });
    window.addEventListener('resize', requestCollectionUpdate, { passive: true });
    requestCollectionUpdate();
  }
  const featureCenterImage = featurePrelude?.querySelector('.feature-gallery-image-four');
  const featureExpansion = featurePrelude?.querySelector('.feature-gallery-expansion');
  const featureGalleryTiles = featurePrelude ? [...featurePrelude.querySelectorAll('.feature-gallery-image')].filter((tile) => tile !== featureCenterImage) : [];
  if (featurePrelude && featureCenterImage && !reducedMotion) {
    let featurePreludeTicking = false;
    let featureGalleryExpanded = false;
    let featureGalleryReleased = false;
    let featureLastScrollY = window.scrollY;
    const updateFeaturePrelude = () => {
      featurePreludeTicking = false;
      const scrollingUp = window.scrollY < featureLastScrollY;
      featureLastScrollY = window.scrollY;
      const top = featurePrelude.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, featurePrelude.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      const expansion = Math.min(1, Math.max(0, (progress - .08) / .9));
      const eased = expansion * expansion * (3 - 2 * expansion);
      if (progress < .05) featureGalleryReleased = false;
      if (scrollingUp && progress < .995) {
        featureGalleryExpanded = false;
        featureGalleryReleased = false;
      }
      if (!scrollingUp && !featureGalleryExpanded && !featureGalleryReleased && expansion >= .98) featureGalleryExpanded = true;
      const nextSectionComplete = tenetsSection
        ? tenetsSection.getBoundingClientRect().bottom <= window.innerHeight
        : progress >= .995;
      if (featureGalleryExpanded && nextSectionComplete) {
        featureGalleryExpanded = false;
        featureGalleryReleased = true;
      }
      featurePrelude.style.setProperty('--feature-center-progress', eased.toFixed(3));
      featurePrelude.classList.toggle('is-center-expanding', expansion > 0 && !featureGalleryExpanded && !featureGalleryReleased);
      featurePrelude.classList.toggle('is-gallery-expanded', featureGalleryExpanded);
      const galleryBounds = featurePrelude.getBoundingClientRect();
      const maskActive = Boolean(featureExpansion && !featureGalleryReleased && (featureGalleryExpanded || (galleryBounds.top < window.innerHeight && galleryBounds.bottom > 0)));
      featurePrelude.classList.toggle('is-mask-active', maskActive);
      if (maskActive) {
        const rect = featureCenterImage.getBoundingClientRect();
        const remaining = featureGalleryExpanded ? 0 : 1 - eased;
        const topInset = Math.max(0, rect.top) * remaining;
        const rightInset = Math.max(0, window.innerWidth - rect.right) * remaining;
        const bottomInset = Math.max(0, window.innerHeight - rect.bottom) * remaining;
        const leftInset = Math.max(0, rect.left) * remaining;
        featureExpansion.style.clipPath = featureGalleryExpanded ? 'none' : `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px)`;
      }
      const movement = Math.min(eased, .78);
      const exits = [
        [-48,-58],
        [-38,58],
        [0,-58],
        [0,58],
        [48,-58],
        [38,58]
      ];
      featureGalleryTiles.forEach((tile, index) => {
        const [x, y] = exits[index];
        tile.style.transform = expansion > 0 ? `translate3d(${(x * movement).toFixed(2)}vw,${(y * movement).toFixed(2)}vh,0) scale(${(1 - movement * .08).toFixed(3)})` : '';
      });
    };
    const requestFeaturePreludeUpdate = () => {
      if (!featurePreludeTicking) {
        featurePreludeTicking = true;
        window.requestAnimationFrame(updateFeaturePrelude);
      }
    };
    window.addEventListener('scroll', requestFeaturePreludeUpdate, { passive:true });
    window.addEventListener('resize', requestFeaturePreludeUpdate, { passive:true });
    requestFeaturePreludeUpdate();
  }

  if (leadershipImage) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      leadershipImage.classList.add('is-revealed');
    } else {
      document.documentElement.classList.add('leadership-ready');
      const leadershipHeading = document.querySelector('#leadership-title');
      const revealLeadershipImage = () => window.setTimeout(() => leadershipImage.classList.add('is-revealed'), 1100);
      if (leadershipHeading) {
        const leadershipObserver = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          revealLeadershipImage();
          leadershipObserver.disconnect();
        }, { threshold: 0.2 });
        leadershipObserver.observe(leadershipHeading);
      }
    }
  }

  const referenceCounter = document.querySelector('[data-reference-counter]');
  const referenceHero = document.querySelector('.hero');
  const lightSectionSelector = '.section-white, .section-cream, .selection-section, .blank-section, .pillars, .contact, .workflow-section, .partners';
  const updateBannerHeader = () => {
    const headerProbeY = 48;
    const philosophyIntro = document.querySelector('.pillars-horizontal .pillars-editorial');
    const introBounds = philosophyIntro?.getBoundingClientRect();
    const introUnderHeader = introBounds && introBounds.top <= headerProbeY && introBounds.bottom > headerProbeY && introBounds.left <= window.innerWidth / 2 && introBounds.right > window.innerWidth / 2;
    const tenetsBounds = tenetsSection?.getBoundingClientRect();
    const tenetsFinalUnderHeader = tenetsSection?.classList.contains('is-tenets-final') && tenetsBounds && tenetsBounds.top <= headerProbeY && tenetsBounds.bottom > headerProbeY;
    const tenetsCardBounds = tenetsCard?.getBoundingClientRect();
    const tenetsCardUnderHeader = tenetsBounds && tenetsBounds.top <= headerProbeY && tenetsBounds.bottom > headerProbeY && tenetsCardBounds && tenetsCardBounds.top <= headerProbeY && tenetsCardBounds.bottom > headerProbeY && tenetsCardBounds.left <= window.innerWidth / 2 && tenetsCardBounds.right > window.innerWidth / 2 && parseFloat(getComputedStyle(tenetsCard).opacity) > .9;
    const partnerImageUnderHeader = [...document.querySelectorAll('.partners-editorial-media')].some((image) => {
      const bounds = image.getBoundingClientRect();
      return bounds.top <= headerProbeY && bounds.bottom > headerProbeY && bounds.left <= window.innerWidth / 2 && bounds.right > window.innerWidth / 2;
    });
    const lightSection = !partnerImageUnderHeader && (introUnderHeader || tenetsFinalUnderHeader || tenetsCardUnderHeader || [...document.querySelectorAll('main > section')].some((section) => {
      const bounds = section.getBoundingClientRect();
      return section.matches(lightSectionSelector) && bounds.top <= headerProbeY && bounds.bottom > headerProbeY;
    }));
    document.body.classList.toggle('header-on-light', lightSection);
    document.body.classList.toggle('laptop-tenets-backdrop', Boolean(tenetsBounds && tenetsBounds.top <= headerProbeY && tenetsBounds.bottom > headerProbeY && !tenetsCardUnderHeader && !tenetsFinalUnderHeader));

    if (referenceHero) {
      const isFinal = referenceHero.classList.contains('final-content-visible');
      const isScrolling = window.scrollY > 24 && isFinal;
      referenceHero.classList.toggle('banner-scrolling', isScrolling);
      referenceHero.classList.toggle('banner-on-light', isScrolling && lightSection);
    }
  };
  window.addEventListener('scroll', updateBannerHeader, { passive: true });
  if (referenceCounter && referenceHero) {
    // Establish the first loader frame synchronously so the opening state is
    // always visibly anchored at 00%, before the first animation frame runs.
    referenceCounter.textContent = '00%';
    referenceHero.style.setProperty('--load-top', '94%');
    let start;
    let loaderComplete = false;
    const duration = 3600;
    const updateDisplayedProgress = (now) => {
      if (loaderComplete) return;
      const elapsed = Math.max(0, now - start);
      const displayedProgress = Math.min(1, elapsed / (duration + 1400));
      const displayedValue = Math.min(99, Math.floor(displayedProgress * 100));
      referenceCounter.textContent = `${String(displayedValue).padStart(2, '0')}%`;
      referenceHero.style.setProperty('--load-top', `${94 - displayedProgress * 78}%`);
      requestAnimationFrame(updateDisplayedProgress);
    };
    const updateReferenceProgress = (now) => {
      if (start === undefined) {
        start = now;
        if (!reducedMotion) requestAnimationFrame(updateDisplayedProgress);
      }
      const progress = reducedMotion ? 1 : Math.min(1, (now - start) / duration);
      const value = Math.min(100, Math.floor(progress * 100));
      referenceHero.classList.toggle('loading-halfway', value >= 35);
      if (value >= 75 && !referenceHero.classList.contains('image-expanding')) {
        const picture = referenceHero.querySelector('.reference-image');
        const words = referenceHero.querySelectorAll('.reference-title span');
        if (picture && words.length >= 4) {
          const imageBounds = picture.getBoundingClientRect();
          const lowerBounds = words[2].getBoundingClientRect();
          const upperBounds = words[3].getBoundingClientRect();
          words[2].style.setProperty('--reveal-y', `${imageBounds.bottom - lowerBounds.top}px`);
          words[3].style.setProperty('--reveal-y', `${imageBounds.top - upperBounds.bottom}px`);
        }
        referenceHero.classList.add('image-expanding');
      }
      if (value < 100) {
        requestAnimationFrame(updateReferenceProgress);
      } else {
        window.setTimeout(() => {
          let revealStarted = false;
          const startFinalReveal = () => {
            if (revealStarted) return;
            revealStarted = true;
            loaderComplete = true;
            referenceCounter.textContent = '100%';
            referenceHero.style.setProperty('--load-top', '16%');
            referenceHero.classList.add('logo-centered', 'banner-expanding');
            window.setTimeout(() => {
              referenceHero.classList.add('final-content-visible');
              updateBannerHeader();
            }, 1550);
          };
          referenceHero.classList.add('image-collapsing');
          window.setTimeout(startFinalReveal, 1100);
        }, 0);
      }
    };
    requestAnimationFrame(updateReferenceProgress);
  }

  const setHeaderState = () => header?.classList.toggle('scrolled', window.scrollY > 24);
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  if (workflowSection && workflowCards && !reducedMotion) {
    let ticking = false;
    let railStart = 0;
    let workflowStart = 0;
    let workflowRange = 1;
    let workflowCompleted = false;
    const workflowExtraTravel = 120;
    const workflowRectangle = workflowSection.querySelector('.workflow-rectangle');
    const workflowSpacer = document.createElement('div');
    workflowSpacer.className = 'workflow-spacer';
    workflowSpacer.setAttribute('aria-hidden', 'true');
    workflowSection.insertBefore(workflowSpacer, workflowRectangle);
    const pageTop = (element) => {
      return element.getBoundingClientRect().top + window.scrollY;
    };
    const measureWorkflowRail = () => {
      const previousPosition = workflowCards.style.position;
      const previousTop = workflowCards.style.top;
      workflowCards.style.transform = 'none';
      // Measure the rail in normal flow. Measuring a sticky element while it
      // is already pinned makes the scroll range jump when the section enters.
      workflowCards.style.position = 'relative';
      workflowCards.style.top = 'auto';
      const naturalRect = workflowCards.getBoundingClientRect();
      railStart = naturalRect.left;
      workflowStart = naturalRect.top + window.scrollY;
      workflowCards.style.position = previousPosition;
      workflowCards.style.top = previousTop;
      const trackWidth = workflowCards.scrollWidth;
      const travel = Math.max(0, railStart + trackWidth - window.innerWidth);
      workflowRange = Math.max(1, travel + workflowExtraTravel);
      workflowCards.style.setProperty('--workflow-rail-left', `${railStart}px`);
      const sectionTop = pageTop(workflowSection);
      const cardOffset = Math.max(0, workflowStart - sectionTop);
      workflowSection.style.minHeight = `${cardOffset + workflowRange + window.innerHeight}px`;
    };
    const updateWorkflowCarousel = () => {
      ticking = false;
      const trackWidth = workflowCards.scrollWidth;
      const travel = Math.max(0, railStart + trackWidth - window.innerWidth);
      workflowRange = Math.max(1, travel + workflowExtraTravel);
      const scrollDistance = Math.max(0, window.scrollY - workflowStart);
      const totalTravel = travel + workflowExtraTravel;
      const progress = Math.min(1, scrollDistance / Math.max(1, totalTravel));
      workflowCards.querySelectorAll('.workflow-card:nth-child(n+2)').forEach((card, cardIndex) => {
        const cardScrollProgress = Math.min(1, Math.max(0, (progress - (0.04 + cardIndex * 0.18)) / 0.20));
        const cardProgress = Math.min(1, cardScrollProgress / 0.78);
        const cardReveal = Math.min(1, Math.max(0, (cardScrollProgress - 0.78) / 0.22));
        card.style.setProperty('--second-card-progress', cardProgress.toFixed(3));
        card.style.setProperty('--second-card-reveal', cardReveal.toFixed(3));
      });
      const firstCard = workflowCards.querySelector('.workflow-card:first-child');
      const firstCardProgress = Math.min(1, Math.max(0, (progress - 0.04) / 0.20));
      firstCard?.style.setProperty('--second-card-progress', firstCardProgress.toFixed(3));
      const locked = window.scrollY >= workflowStart && window.scrollY <= workflowStart + workflowRange;
      workflowRectangle?.classList.toggle('is-workflow-locked', locked);
      const workflowBounds = workflowSection.getBoundingClientRect();
      const workflowUnderHeader = workflowBounds.top <= 48 && workflowBounds.bottom > 48;
      document.body.classList.toggle('workflow-full-card-view', locked && workflowUnderHeader);
      if (workflowRectangle) {
        const completed = window.scrollY > workflowStart + workflowRange;
        if (completed && !workflowCompleted) {
          workflowRectangle.style.setProperty('--workflow-complete-top', `${window.scrollY - pageTop(workflowSection)}px`);
          workflowRectangle.classList.add('is-workflow-complete');
          workflowCompleted = true;
        } else if (!completed && workflowCompleted) {
          workflowRectangle.classList.remove('is-workflow-complete');
          workflowCompleted = false;
        }
        workflowSpacer.classList.toggle('is-active', completed);
      }
      workflowCards.style.transform = `translate3d(${-totalTravel * progress}px, 0, 0)`;
    };
    const requestWorkflowUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateWorkflowCarousel);
      }
    };
    window.addEventListener('scroll', requestWorkflowUpdate, { passive: true });
    window.addEventListener('resize', () => { measureWorkflowRail(); updateWorkflowCarousel(); }, { passive: true });
    measureWorkflowRail();
    updateWorkflowCarousel();
  }

  const setMenu = (open) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    bannerMenu?.setAttribute('aria-expanded', String(open));
    if (open) {
      menuImageRequest++;
      if (menuImage) menuImage.src = 'assets/menu-story-expanded.png';
      if (menuImageOverlay) menuImageOverlay.classList.remove('is-visible');
      menuImageOverlayActive = false;
      mobileMenu.hidden = false;
      window.requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
    } else {
      mobileMenu.classList.remove('is-open');
      window.setTimeout(() => { mobileMenu.hidden = true; }, 650);
    }
    document.body.classList.toggle('menu-open', open);
  };
  bannerMenu?.addEventListener('click', () => setMenu(bannerMenu.getAttribute('aria-expanded') !== 'true'));
  document.querySelector('.discover-header-menu')?.addEventListener('click', () => setMenu(true));
  menuOverlayClose?.addEventListener('click', () => setMenu(false));
  mobileMenu.querySelectorAll('a').forEach((link) => {
    const swapMenuImage = () => {
      const nextImage = link.dataset.menuImage;
      if (!menuImage || !menuImageOverlay || !nextImage) return;
      const request = ++menuImageRequest;
      const image = new Image();
      image.onload = () => {
        if (request !== menuImageRequest) return;
        if (menuImageOverlayActive) {
          menuImage.src = nextImage;
          menuImageOverlay.classList.remove('is-visible');
        } else {
          menuImageOverlay.src = nextImage;
          menuImageOverlay.classList.add('is-visible');
        }
        menuImageOverlayActive = !menuImageOverlayActive;
      };
      image.src = nextImage;
    };
    link.addEventListener('mouseenter', swapMenuImage);
    link.addEventListener('focus', swapMenuImage);
  });
  document.querySelector('.footer-newsletter')?.addEventListener('submit', (event) => event.preventDefault());

  const setPhilosophy = (open) => {
    if (!philosophyTrigger || !philosophyMenu) return;
    philosophyTrigger.setAttribute('aria-expanded', String(open));
    philosophyMenu.hidden = !open;
  };
  philosophyTrigger?.addEventListener('click', () => setPhilosophy(philosophyTrigger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-dropdown-wrap')) setPhilosophy(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { setMenu(false); setPhilosophy(false); }
  });

  selectionControls.forEach((control) => control.addEventListener('click', () => {
    const view = control.dataset.selectionView;
    selectionGallery.dataset.view = view;
    selectionControls.forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.selectionView === view)));
  }));

  const workflowIntro = document.querySelector('.workflow-intro-image');
  if (workflowIntro) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      workflowIntro.classList.add('is-revealed');
    } else {
      const workflowIntroObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          window.setTimeout(() => workflowIntro.classList.add('is-revealed'), 120);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.25 });
      workflowIntroObserver.observe(workflowIntro);
    }
  }
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || reducedMotion) {
    document.querySelectorAll('.reveal-up').forEach((element) => { element.style.opacity = '1'; element.style.transform = 'none'; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.reveal-up', { opacity: 1, y: 0, duration: 1.25, stagger: .12, ease: 'power3.out', delay: .25 });
  gsap.utils.toArray('.reveal-copy').forEach((block) => {
    gsap.from(block, { opacity: 0, y: 35, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: block, start: 'top 78%' } });
  });
  gsap.utils.toArray('.story-image').forEach((figure) => {
    const image = figure.querySelector('.gallery-image');
    gsap.to(image, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: figure, start: 'top 90%', end: 'bottom 15%', scrub: 1.2 } });
  });
  gsap.to('.story-sticky', { y: -20, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.bento-card', { opacity: 0, y: 50, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.bento-grid', start: 'top 75%' } });
})();
