// Fetch and apply branding, theme, and games data
async function loadBranding() {
  const res = await fetch('data/branding.json');
  const branding = await res.json();
  // Set favicon
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon && branding.logo?.favicon) {
    favicon.href = branding.logo.favicon;
  }
  // Set logo
  document.getElementById('brand-logo').src = branding.logo?.title || '';
  // Set slogan
  document.getElementById('site-slogan').textContent = branding.slogan || 'Welcome!';
  // Set social links with icons
  const social = branding.socialMedia || {};
  const socialLinks = document.getElementById('social-links');
  socialLinks.innerHTML = Object.entries(social).map(([name, url]) => `<a href="${url}" target="_blank" aria-label="${name}"><img src="assets/icons/${name}.png" alt="${name}" style="height:24px;vertical-align:middle;" onerror="this.style.display='none'"> ${name}</a>`).join(' ');
  // Set contact info with semantic markup
  const contact = document.getElementById('contact-info');
  if (contact) {
    contact.querySelector('[itemprop="name"]').textContent = branding.organizationName || '';
    const emailElem = contact.querySelector('[itemprop="email"]');
    emailElem.textContent = branding.email || '';
    emailElem.href = branding.email ? `mailto:${branding.email}` : '';
    contact.querySelector('[itemprop="telephone"]').textContent = branding.mobile || '';
  }
  // TODO: student exercise: Add chatbot avatar, more social icons, and theme switching
}
window.addEventListener('DOMContentLoaded', loadBranding);
// TODO: student exercise: Load games and theme
