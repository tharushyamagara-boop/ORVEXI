export function renderAbout(aboutData = {}) {
  const tag = aboutData.tag || 'About Us';
  const title = aboutData.title || 'Company Overview';
  const desc = aboutData.desc || 'We are a privately incorporated Rwandan technology company, registered with the Rwanda Development Board and engaged in software and IT services.';
  const paragraphs = aboutData.paragraphs || [
    '<strong>ORVEXI Ltd</strong> is a Rwandan technology company dedicated to developing innovative, scalable, and accessible digital solutions that empower individuals, businesses, and institutions across Africa and beyond.',
    'Our primary business activity is <strong>Software Publishing</strong>, complemented by software engineering, web and mobile application development, IT consultancy, cloud hosting, domain services, data processing, and digital platform management.'
  ];
  const photo = aboutData.officePhoto || '/images/about_office.jpg';
  const reg = aboutData.registration || {
    tin: '1628324',
    date: '20 October 2025',
    type: 'Private — Limited by Shares',
    address: 'Niboye, Kicukiro\nUmujyi wa Kigali, Rwanda',
    director: 'Theophile HARUSHYAMAGARA'
  };

  const paragraphsHtml = paragraphs.map(p => `<p>${p}</p>`).join('');

  return `
    <section class="section" id="about">
      <div class="container">
        <div class="section-header reveal">
          <div class="section-tag">${tag}</div>
          <h2 class="section-title">${title}</h2>
          <p class="section-desc">${desc}</p>
        </div>

        <div class="about-grid">
          <!-- Left: narrative -->
          <div class="about-intro reveal">
            ${paragraphsHtml}
          </div>

          <!-- Right: Visual Office Photo -->
          <div class="about-side-col reveal">
            <div class="about-photo-card">
              <img src="${photo}" alt="ORVEXI Technology Workspace in Kigali" class="about-photo" width="1000" height="667" loading="lazy">
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
