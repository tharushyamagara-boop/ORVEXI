export function renderServiceDetail(service = {}, settings = {}, contact = {}) {
  const brandName = settings.brandName || 'ORVEXI';
  const phone = contact.phone || '+250 788 810 675';
  const category = service.category || 'Technology Services';
  const title = service.title || 'Enterprise Technology Service';
  const tagline = service.tagline || 'Robust architecture and digital solutions engineered for growth.';
  const desc = service.desc || 'Comprehensive software, IT, and marketing solutions tailored for businesses across Rwanda and East Africa.';
  const features = Array.isArray(service.features) ? service.features : [];
  const serviceQueryParam = encodeURIComponent(title);

  const featuresHtml = features.map(f => `
    <div class="service-feature-card">
      <div class="service-feature-check" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <div class="service-feature-body">
        <h4>Key Capability</h4>
        <p>${f}</p>
      </div>
    </div>
  `).join('');

  const jsonLdSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": title,
    "serviceType": category,
    "description": desc,
    "provider": {
      "@type": "Organization",
      "name": brandName,
      "url": "https://orvexi.rw",
      "logo": "https://orvexi.rw/Logo-WHITE.png",
      "telephone": phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Niboye, Kicukiro",
        "addressLocality": "Kigali",
        "addressCountry": "RW"
      }
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Rwanda & East Africa"
    }
  });

  return `
    <script type="application/ld+json">
      ${jsonLdSchema}
    </script>

    <article class="service-detail-section">
      <div class="container">
        <!-- Breadcrumb Navigation -->
        <nav class="service-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span class="service-breadcrumb-sep">/</span>
          <a href="/services">Services</a>
          <span class="service-breadcrumb-sep">/</span>
          <span>${category}</span>
          <span class="service-breadcrumb-sep">/</span>
          <span class="service-breadcrumb-current" aria-current="page">${title}</span>
        </nav>

        <!-- Service Hero Banner -->
        <header class="service-detail-hero">
          <div class="service-detail-pill">${category}</div>
          <h1 class="service-detail-title">${title}</h1>
          <p class="service-detail-subtitle">${tagline}</p>
          <p class="service-detail-desc">${desc}</p>
          
          <div class="service-hero-actions">
            <a href="/contact?service=${serviceQueryParam}" class="btn btn-primary" data-service="${title}">
              <span>Request This Service</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="/contact?service=${serviceQueryParam}" class="btn btn-secondary" data-service="${title}">
              <span>Contact Us</span>
            </a>
          </div>
        </header>

        <!-- Key Deliverables & Scope Grid -->
        <section class="service-deliverables-section" aria-labelledby="deliverablesTitle">
          <div class="service-deliverables-header">
            <h2 id="deliverablesTitle" class="service-deliverables-title">What's Included &amp; Core Capabilities</h2>
            <p class="service-deliverables-desc">Every engagement is engineered to rigorous quality benchmarks, security protocols, and operational standards.</p>
          </div>

          <div class="service-deliverables-grid">
            ${featuresHtml}
          </div>
        </section>

        <!-- Enterprise Value Proposition -->
        <section class="service-value-section" style="margin-top: 3.5rem; padding-top: 2.5rem; border-top: 1px solid #e2e8f0;">
          <div class="section-header" style="text-align: left; max-width: 100%; margin-bottom: 2rem;">
            <div class="section-tag" style="background: rgba(24, 150, 234, 0.08); border-color: rgba(24, 150, 234, 0.25); color: #0284c7;">Why Choose ORVEXI</div>
            <h2 style="font-size: 1.8rem; color: #0f172a; margin-top: 0.5rem;">Corporate Engineering Excellence in Kigali</h2>
            <p style="color: #475569; font-size: 1rem; max-width: 780px;">We operate under Rwandan company law with RDB authorized activities, combining deep local market familiarity with world-class technical execution.</p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: var(--radius-lg); padding: 1.5rem; box-shadow: 0 4px 15px -2px rgba(15,23,42,0.05);">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-bottom: 0.5rem; font-weight: 700;">RDB Formally Registered</h3>
              <p style="font-size: 0.9rem; color: #475569; line-height: 1.6; margin: 0;">Fully compliant Rwandan technology enterprise (TIN 1628324, J5820 Software Publishing) with official accountability and governance.</p>
            </div>
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: var(--radius-lg); padding: 1.5rem; box-shadow: 0 4px 15px -2px rgba(15,23,42,0.05);">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-bottom: 0.5rem; font-weight: 700;">Modern Scalable Tech Stack</h3>
              <p style="font-size: 0.9rem; color: #475569; line-height: 1.6; margin: 0;">Engineered using robust frameworks, microservices architecture, and cloud infrastructure ready to handle enterprise scale.</p>
            </div>
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: var(--radius-lg); padding: 1.5rem; box-shadow: 0 4px 15px -2px rgba(15,23,42,0.05);">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-bottom: 0.5rem; font-weight: 700;">Dedicated Engineering SLA</h3>
              <p style="font-size: 0.9rem; color: #475569; line-height: 1.6; margin: 0;">Direct access to technical leads in Kigali with transparent sprint milestones, source code ownership, and continuous maintenance.</p>
            </div>
          </div>
        </section>

        <!-- Direct Consultation CTA Card -->
        <div class="service-cta-card">
          <div class="service-cta-content">
            <h3>Ready to get started with ${title}?</h3>
            <p>Speak directly with our technical team in Kigali or submit your requirements for an itemized proposal.</p>
          </div>
          <div class="service-cta-actions">
            <a href="/contact?service=${serviceQueryParam}" class="btn btn-primary" data-service="${title}">
              <span>Request Consultation</span>
            </a>
            <a href="/contact?service=${serviceQueryParam}" class="btn btn-secondary" data-service="${title}">
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

