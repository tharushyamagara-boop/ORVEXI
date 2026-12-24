export function renderNavbar(isAdmin = false, settings = {}) {
  const brandName = settings.brandName || 'ORVEXI';
  const logoUrl = settings.logoUrl || '/Logo-WHITE.png';
  const logoHeight = Number(settings.logoHeight) || 34;

  return `
    <header class="header-navbar" id="headerNavbar">
      <div class="container nav-container">
        <a href="/" class="nav-brand" aria-label="${brandName} Home">
          <img src="${logoUrl}" alt="${brandName}" class="brand-logo-full navbar-logo" style="height:${logoHeight}px; max-height:${logoHeight}px;" height="${logoHeight}">
        </a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          <ul class="nav-links">
            <li><a href="/"          class="nav-link">Home</a></li>
            <li><a href="/about"     class="nav-link">About</a></li>
            <li class="nav-item-dropdown">
              <a href="/services" class="nav-link nav-link-dropdown" aria-haspopup="true" aria-expanded="false">
                <span>Services</span>
                <svg class="dropdown-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 1l4 4 4-4"/>
                </svg>
              </a>
              <div class="services-mega-menu" role="menu" aria-label="Services Menu">
                <div class="mega-menu-grid">
                  <div class="mega-menu-col">
                    <h4 class="mega-menu-heading">Development</h4>
                    <div class="mega-menu-underline"></div>
                    <ul class="mega-menu-list">
                      <li><a href="/services/web-design-development" class="mega-menu-link" data-service="Web Design & Development">Web Design &amp; Development</a></li>
                      <li><a href="/services/mobile-app-development" class="mega-menu-link" data-service="Mobile App Development">Mobile App Development</a></li>
                      <li><a href="/services/web-application-development" class="mega-menu-link" data-service="Web Application Development">Web Application Development</a></li>
                      <li><a href="/services/custom-software-development" class="mega-menu-link" data-service="Custom Software Development">Custom Software Development</a></li>
                    </ul>
                  </div>

                  <div class="mega-menu-col">
                    <h4 class="mega-menu-heading">Marketing</h4>
                    <div class="mega-menu-underline"></div>
                    <ul class="mega-menu-list">
                      <li><a href="/services/seo-optimization" class="mega-menu-link" data-service="Search Engine Optimization (SEO)">Search Engine Optimization (SEO)</a></li>
                      <li><a href="/services/digital-marketing" class="mega-menu-link" data-service="Digital Marketing">Digital Marketing</a></li>
                      <li><a href="/services/social-media-marketing" class="mega-menu-link" data-service="Social Media Marketing">Social Media Marketing</a></li>
                      <li><a href="/services/google-ads-management" class="mega-menu-link" data-service="Google Ads Management">Google Ads Management</a></li>
                    </ul>
                  </div>

                  <div class="mega-menu-col">
                    <h4 class="mega-menu-heading">Creative Branding</h4>
                    <div class="mega-menu-underline"></div>
                    <ul class="mega-menu-list">
                      <li><a href="/services/branding-graphic-design" class="mega-menu-link" data-service="Branding & Graphic Design">Branding &amp; Graphic Design</a></li>
                      <li><a href="/services/ui-ux-design" class="mega-menu-link" data-service="UI/UX Design">UI/UX Design</a></li>
                      <li><a href="/services/content-creation" class="mega-menu-link" data-service="Content Creation">Content Creation</a></li>
                      <li><a href="/services/website-maintenance-support" class="mega-menu-link" data-service="Website Maintenance & Support">Website Maintenance &amp; Support</a></li>
                      <li><a href="/services/large-format-printing" class="mega-menu-link" data-service="Large Format Printing">Large Format Printing</a></li>
                      <li><a href="/services/publishing-videos-articles-branding" class="mega-menu-link" data-service="Publishing (Videos, Articles & Branding)">Publishing (Videos, Articles &amp; Branding)</a></li>
                    </ul>
                  </div>

                  <div class="mega-menu-col">
                    <h4 class="mega-menu-heading">Business Solutions</h4>
                    <div class="mega-menu-underline"></div>
                    <ul class="mega-menu-list">
                      <li><a href="/services/it-consultancy" class="mega-menu-link" data-service="IT Consultancy">IT Consultancy</a></li>
                      <li><a href="/services/ai-solutions" class="mega-menu-link" data-service="AI Solutions">AI Solutions</a></li>
                      <li><a href="/services/digital-transformation" class="mega-menu-link" data-service="Digital Transformation">Digital Transformation</a></li>
                      <li><a href="/services/project-collaboration" class="mega-menu-link" data-service="Project Collaboration">Project Collaboration</a></li>
                    </ul>
                  </div>

                  <div class="mega-menu-col">
                    <h4 class="mega-menu-heading">Dealership &amp; Representation</h4>
                    <div class="mega-menu-underline"></div>
                    <ul class="mega-menu-list">
                      <li><a href="/services/commercial-representation-dealership" class="mega-menu-link" data-service="Commercial Representation & Dealership">Commercial Representation &amp; Dealership</a></li>
                      <li><a href="/services/commercial-representation-dealership" class="mega-menu-link" data-service="Commercial Representation & Dealership">Electric Vehicles (EVs)</a></li>
                      <li><a href="/services/commercial-representation-dealership" class="mega-menu-link" data-service="Commercial Representation & Dealership">Consumer Electronics</a></li>
                      <li><a href="/services/commercial-representation-dealership" class="mega-menu-link" data-service="Commercial Representation & Dealership">Rwanda &amp; DRC Market Entry</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li><a href="/portfolio" class="nav-link">Portfolio</a></li>
            <li><a href="/contact"   class="nav-link">Get in Touch</a></li>
            ${isAdmin ? `<li><a href="/admin" class="nav-link admin-nav-link" style="color: var(--brand-blue-light); font-weight: 600;"><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#10b981; margin-right:6px;"></span>Admin Panel</a></li>` : ''}
          </ul>
        </nav>

        <div class="nav-actions">
          <a href="/contact" class="btn btn-primary btn-sm nav-cta-desktop" id="navCtaBtn">
            <span>Get in Touch</span>
          </a>
          <button class="mobile-toggle-btn" id="mobileMenuBtn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mobileDrawer">
            <span class="hamburger-bar bar-1"></span>
            <span class="hamburger-bar bar-2"></span>
            <span class="hamburger-bar bar-3"></span>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Navigation Drawer & Backdrop (Rendered outside header to avoid backdrop-filter stacking trap) -->
    <div class="mobile-nav-backdrop" id="mobileNavBackdrop" aria-hidden="true"></div>
    <aside class="mobile-nav-drawer" id="mobileDrawer" aria-label="Mobile Navigation">
      <div class="mobile-drawer-header">
        <span class="mobile-drawer-title">Navigation</span>
        <span class="mobile-drawer-badge">ORVEXI LTD</span>
      </div>
      <nav class="mobile-drawer-nav">
        <a href="/"          class="nav-link mobile-nav-link"><span class="mobile-nav-num">01</span><span>Home</span></a>
        <a href="/about"     class="nav-link mobile-nav-link"><span class="mobile-nav-num">02</span><span>About</span></a>
        <div class="mobile-nav-group">
          <div class="mobile-nav-link-row">
            <a href="/services" class="nav-link mobile-nav-link"><span class="mobile-nav-num">03</span><span>Services</span></a>
            <button type="button" class="mobile-submenu-toggle" id="mobileServicesToggle" aria-expanded="false" aria-label="Toggle Services submenu">
              <svg class="mobile-toggle-chevron" width="12" height="7" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 1l4 4 4-4"/>
              </svg>
            </button>
          </div>
          <div class="mobile-submenu" id="mobileServicesSubmenu">
            <div class="mobile-submenu-col">
              <span class="mobile-submenu-cat">Development</span>
              <a href="/services/web-design-development" class="mobile-submenu-item" data-service="Web Design & Development">Web Design &amp; Development</a>
              <a href="/services/mobile-app-development" class="mobile-submenu-item" data-service="Mobile App Development">Mobile App Development</a>
              <a href="/services/web-application-development" class="mobile-submenu-item" data-service="Web Application Development">Web Application Development</a>
              <a href="/services/custom-software-development" class="mobile-submenu-item" data-service="Custom Software Development">Custom Software Development</a>
            </div>
            <div class="mobile-submenu-col">
              <span class="mobile-submenu-cat">Marketing</span>
              <a href="/services/seo-optimization" class="mobile-submenu-item" data-service="Search Engine Optimization (SEO)">Search Engine Optimization (SEO)</a>
              <a href="/services/digital-marketing" class="mobile-submenu-item" data-service="Digital Marketing">Digital Marketing</a>
              <a href="/services/social-media-marketing" class="mobile-submenu-item" data-service="Social Media Marketing">Social Media Marketing</a>
              <a href="/services/google-ads-management" class="mobile-submenu-item" data-service="Google Ads Management">Google Ads Management</a>
            </div>
            <div class="mobile-submenu-col">
              <span class="mobile-submenu-cat">Creative Branding</span>
              <a href="/services/branding-graphic-design" class="mobile-submenu-item" data-service="Branding & Graphic Design">Branding &amp; Graphic Design</a>
              <a href="/services/ui-ux-design" class="mobile-submenu-item" data-service="UI/UX Design">UI/UX Design</a>
              <a href="/services/content-creation" class="mobile-submenu-item" data-service="Content Creation">Content Creation</a>
              <a href="/services/website-maintenance-support" class="mobile-submenu-item" data-service="Website Maintenance & Support">Website Maintenance &amp; Support</a>
              <a href="/services/large-format-printing" class="mobile-submenu-item" data-service="Large Format Printing">Large Format Printing</a>
              <a href="/services/publishing-videos-articles-branding" class="mobile-submenu-item" data-service="Publishing (Videos, Articles & Branding)">Publishing (Videos, Articles &amp; Branding)</a>
            </div>
            <div class="mobile-submenu-col">
              <span class="mobile-submenu-cat">Business Solutions</span>
              <a href="/services/it-consultancy" class="mobile-submenu-item" data-service="IT Consultancy">IT Consultancy</a>
              <a href="/services/ai-solutions" class="mobile-submenu-item" data-service="AI Solutions">AI Solutions</a>
              <a href="/services/digital-transformation" class="mobile-submenu-item" data-service="Digital Transformation">Digital Transformation</a>
              <a href="/services/project-collaboration" class="mobile-submenu-item" data-service="Project Collaboration">Project Collaboration</a>
            </div>
            <div class="mobile-submenu-col">
              <span class="mobile-submenu-cat">Dealership &amp; Representation</span>
              <a href="/services/commercial-representation-dealership" class="mobile-submenu-item" data-service="Commercial Representation & Dealership">Commercial Representation &amp; Dealership</a>
              <a href="/services/commercial-representation-dealership" class="mobile-submenu-item" data-service="Commercial Representation & Dealership">Electric Vehicles (EVs)</a>
              <a href="/services/commercial-representation-dealership" class="mobile-submenu-item" data-service="Commercial Representation & Dealership">Consumer Electronics</a>
              <a href="/services/commercial-representation-dealership" class="mobile-submenu-item" data-service="Commercial Representation & Dealership">Rwanda &amp; DRC Market Entry</a>
            </div>
          </div>
        </div>
        <a href="/portfolio" class="nav-link mobile-nav-link"><span class="mobile-nav-num">04</span><span>Portfolio</span></a>
        <a href="/contact"   class="nav-link mobile-nav-link"><span class="mobile-nav-num">05</span><span>Get in Touch</span></a>
        ${isAdmin ? `<a href="/admin" class="nav-link mobile-nav-link admin-link" style="color: var(--brand-blue-light); font-weight: 600;"><span class="mobile-nav-num">★</span><span>Admin Panel</span></a>` : ''}
      </nav>
      <div class="mobile-drawer-footer">
        <a href="/contact" class="btn btn-primary btn-mobile-cta">
          <span>Get in Touch</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
        <div class="mobile-drawer-contact-info">
          <a href="/contact" class="mobile-contact-item">ceo@orvexi.rw</a>
          <span class="mobile-contact-sep">•</span>
          <a href="tel:+250788647038" class="mobile-contact-item">+250 788 647 038</a>
        </div>
      </div>
    </aside>
  `;
}
