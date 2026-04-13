/**
 * Maku Hanga Cookie Banner - DSGVO/GDPR compliant
 * Version 1.0
 */

class CookieBanner {
  constructor() {
    this.cookieName = 'maku_hanga_cookie_consent';
    this.bannerId = 'cookie-banner';
    this.requiredCookies = ['necessary'];
    this.optionalCookies = ['analytics', 'marketing'];
    this.init();
  }

  init() {
    // Check if user has already made a choice
    const consent = this.getConsent();
    
    if (!consent) {
      // Show banner if no consent stored
      this.showBanner();
    } else {
      // Apply stored consent
      this.applyConsent(consent);
    }
  }

  getConsent() {
    const cookie = document.cookie
      .split('; ')
      .find(row => row.startsWith(`${this.cookieName}=`));
    
    return cookie ? JSON.parse(decodeURIComponent(cookie.split('=')[1])) : null;
  }

  setConsent(consent) {
    const consentString = JSON.stringify(consent);
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 1); // 1 year expiry
    
    document.cookie = `${this.cookieName}=${encodeURIComponent(consentString)}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Strict`;
    
    this.applyConsent(consent);
    this.hideBanner();
  }

  applyConsent(consent) {
    // Apply necessary cookies (always enabled)
    this.enableNecessaryCookies();
    
    // Apply optional cookies based on consent
    if (consent.analytics) {
      this.enableAnalytics();
    }
    
    if (consent.marketing) {
      this.enableMarketing();
    }
  }

  enableNecessaryCookies() {
    // Essential functionality cookies
    // These are required for the website to function
    console.log('Necessary cookies enabled');
  }

  enableAnalytics() {
    // Google Analytics, Matomo, etc.
    // Example: window.dataLayer = window.dataLayer || [];
    console.log('Analytics cookies enabled');
    
    // Add your analytics code here
    // Example for Google Analytics:
    // const script = document.createElement('script');
    // script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
    // script.async = true;
    // document.head.appendChild(script);
    
    // window.dataLayer = window.dataLayer || [];
    // function gtag(){dataLayer.push(arguments);}
    // gtag('js', new Date());
    // gtag('config', 'GA_MEASUREMENT_ID');
  }

  enableMarketing() {
    // Facebook Pixel, LinkedIn Insight Tag, etc.
    console.log('Marketing cookies enabled');
    
    // Add your marketing tracking code here
    // Example for Facebook Pixel:
    // !function(f,b,e,v,n,t,s)
    // {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    // n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    // if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    // n.queue=[];t=b.createElement(e);t.async=!0;
    // t.src=v;s=b.getElementsByTagName(e)[0];
    // s.parentNode.insertBefore(t,s)}(window, document,'script',
    // 'https://connect.facebook.net/en_US/fbevents.js');
    // fbq('init', 'YOUR_PIXEL_ID');
    // fbq('track', 'PageView');
  }

  showBanner() {
    // Create banner HTML
    const bannerHTML = `
      <div id="${this.bannerId}" class="cookie-banner">
        <div class="cookie-banner__content">
          <h3 class="cookie-banner__title">🍪 Cookie-Einstellungen</h3>
          <p class="cookie-banner__text">
            Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. 
            Einige Cookies sind für den Betrieb der Website notwendig, andere helfen uns, die Nutzung 
            zu analysieren und Marketing-Maßnahmen zu optimieren.
          </p>
          
          <div class="cookie-banner__options">
            <div class="cookie-option">
              <input type="checkbox" id="cookie-necessary" checked disabled>
              <label for="cookie-necessary">
                <strong>Notwendige Cookies</strong>
                <span>Für die Grundfunktionen der Website erforderlich. Können nicht deaktiviert werden.</span>
              </label>
            </div>
            
            <div class="cookie-option">
              <input type="checkbox" id="cookie-analytics">
              <label for="cookie-analytics">
                <strong>Analytics Cookies</strong>
                <span>Helfen uns zu verstehen, wie Besucher mit der Website interagieren.</span>
              </label>
            </div>
            
            <div class="cookie-option">
              <input type="checkbox" id="cookie-marketing">
              <label for="cookie-marketing">
                <strong>Marketing Cookies</strong>
                <span>Werden für personalisierte Werbung und Marketing-Kampagnen verwendet.</span>
              </label>
            </div>
          </div>
          
          <div class="cookie-banner__actions">
            <button class="cookie-btn cookie-btn--secondary" id="cookie-reject">
              Nur notwendige
            </button>
            <button class="cookie-btn cookie-btn--primary" id="cookie-accept-all">
              Alle akzeptieren
            </button>
            <button class="cookie-btn cookie-btn--primary" id="cookie-save">
              Auswahl speichern
            </button>
          </div>
          
          <div class="cookie-banner__links">
            <a href="/datenschutz.html" class="cookie-link">Datenschutzerklärung</a>
            <a href="/impressum.html" class="cookie-link">Impressum</a>
          </div>
        </div>
      </div>
    `;
    
    // Add banner to page
    document.body.insertAdjacentHTML('beforeend', bannerHTML);
    
    // Add event listeners
    document.getElementById('cookie-accept-all').addEventListener('click', () => {
      this.setConsent({
        necessary: true,
        analytics: true,
        marketing: true
      });
    });
    
    document.getElementById('cookie-reject').addEventListener('click', () => {
      this.setConsent({
        necessary: true,
        analytics: false,
        marketing: false
      });
    });
    
    document.getElementById('cookie-save').addEventListener('click', () => {
      const analytics = document.getElementById('cookie-analytics').checked;
      const marketing = document.getElementById('cookie-marketing').checked;
      
      this.setConsent({
        necessary: true,
        analytics: analytics,
        marketing: marketing
      });
    });
  }

  hideBanner() {
    const banner = document.getElementById(this.bannerId);
    if (banner) {
      banner.style.opacity = '0';
      banner.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        banner.remove();
      }, 300);
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CookieBanner();
});