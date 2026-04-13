# Maku Hanga Website

Professionelle Website für die Full-Service Agentur Maku Hanga mit automatisiertem Deployment auf GitHub Pages.

## 🏢 Über Maku Hanga

Maku Hanga ist eine Full-Service Agentur mit drei Hauptpfeilern:
1. **Promotion** – Affiliate Marketing, Branding, Corporate Design, Pressearbeit
2. **Recruiting** – Vermittlung von Dienstleistern für Kampagnen und Events
3. **Sponsoring** – Matching von Sponsoren mit Unternehmen und Einzelpersonen
4. **Studentenwohnungen** – Moderne Wohnungen in Klagenfurt (Expansion geplant)

## 🚀 Infrastruktur

### Verzeichnisstruktur
```
maku-hanga-homepage/
├── .github/workflows/     # CI/CD Pipelines
├── assets/                # Statische Assets
│   ├── css/              # Stylesheets
│   ├── js/               # JavaScript
│   └── images/           # Bilder
├── components/           # Wiederverwendbare Komponenten
├── index.html           # Hauptseite
├── flats.html           # Studentenwohnungen
├── impressum.html       # Impressum
├── datenschutz.html     # Datenschutz
└── README.md            # Diese Datei
```

### Design System
- **Farben**: Professionelles Blau (#0a2463) mit energetischem Orange (#ff7b00)
- **Typografie**: Cormorant Garamond (Display) + DM Sans (Body)
- **Komponenten**: Konsistente Buttons, Cards, Forms
- **Responsive**: Mobile-first Ansatz

## 🛠️ Entwicklung

### Lokale Entwicklung
```bash
# Repository klonen
git clone https://github.com/[username]/maku-hanga-homepage.git
cd maku-hanga-homepage

# Lokalen Server starten (Python)
python3 -m http.server 8080

# Oder mit Node.js
npx serve .
```

### Deployment
Die Website wird automatisch auf GitHub Pages deployed bei jedem Push zum `main` Branch.

**Manuelles Deployment:**
1. Änderungen committen: `git add . && git commit -m "Beschreibung"`
2. Zu GitHub pushen: `git push origin main`
3. GitHub Actions baut und deployed automatisch

## 📦 Features

### ✅ Implementiert
- [x] Professionelles Design-System
- [x] Responsive Layout
- [x] SEO-Optimierung (Meta Tags, Schema.org)
- [x] Barrierefreiheit (ARIA, Semantisches HTML)
- [x] Automatisches CI/CD mit GitHub Actions
- [x] Lighthouse Performance Monitoring
- [x] Kontaktformular mit `mailto:`
- [x] Separate Seiten für Agentur & Studentenwohnungen

### 🔄 In Planung
- [ ] Echtzeit-Kontaktformular (Backend-Integration)
- [ ] Bildoptimierung (WebP, Lazy Loading)
- [ ] Blog/News-Bereich
- [ ] Mehrsprachigkeit (DE/EN)
- [ ] Newsletter-Anmeldung
- [ ] Cookie-Banner mit DSGVO-Konformität

## 🎨 Design-Prinzipien

### 1. Professionalität
- Saubere, klare Typografie
- Konsistente Farbpalette
- Hochwertige Bilder (eigene Fotos bevorzugt)

### 2. Benutzerfreundlichkeit
- Intuitive Navigation
- Klare Call-to-Actions
- Schnelle Ladezeiten

### 3. Conversion-Optimierung
- Strategische Platzierung von Kontaktmöglichkeiten
- Social Proof (Testimonials, Referenzen)
- Vertrauenssignale (Impressum, Datenschutz)

### 4. Technische Exzellenz
- Validierter HTML5/CSS3 Code
- Progressive Enhancement
- Cross-Browser Kompatibilität

## 📊 Performance

Zielwerte (Lighthouse):
- **Performance**: >90
- **Accessibility**: >90
- **Best Practices**: >90
- **SEO**: >90

## 🔧 Technischer Stack

- **Hosting**: GitHub Pages (kostenlos, SSL)
- **CI/CD**: GitHub Actions
- **CSS**: Custom Properties (CSS Variables)
- **JavaScript**: Vanilla JS (keine Frameworks)
- **Bilder**: Optimierte WebP/JPEG mit Fallbacks
- **Fonts**: Google Fonts (Cormorant Garamond, DM Sans)

## 📝 Content-Strategie

### Hauptseite (index.html)
1. **Hero**: Klare Value Proposition
2. **Services**: Drei Säulen der Agentur
3. **Flats Preview**: Verlinkung zu Studentenwohnungen
4. **Team**: Persönliche Vorstellung
5. **Kontakt**: Mehrere Kontaktmöglichkeiten

### Flats Seite (flats.html)
1. **Übersicht**: Alle Wohnungsdetails
2. **Galerie**: Hochwertige Bilder
3. **FAQ**: Häufige Fragen
4. **Kontakt**: Spezifisches Formular

## 🚨 Troubleshooting

### Common Issues

**1. Bilder werden nicht angezeigt**
- Pfade prüfen (relativ zu HTML-Datei)
- Dateinamen auf Groß-/Kleinschreibung prüfen
- Bildrechte/URLs verifizieren

**2. GitHub Pages Deployment fehlgeschlagen**
- `.github/workflows/deploy.yml` prüfen
- Branch-Name verifizieren (`main` oder `master`)
- GitHub Pages in Repository Settings aktivieren

**3. Performance-Probleme**
- Bilder optimieren (compress-or-die.com)
- CSS/JS minifizieren
- Externe Ressourcen reduzieren

## 📞 Kontakt & Support

- **Website**: [maku-hanga.com](https://maku-hanga.com)
- **E-Mail**: office@maku-hanga.com
- **Telefon**: +43 690 1040 1004
- **GitHub Issues**: Für technische Probleme

## 📄 Lizenz

© 2026 Maku Hanga – Elisabeth Reiner-Kovarik. Alle Rechte vorbehalten.

Die Website-Inhalte sind urheberrechtlich geschützt. Das Design-System und die Infrastruktur können für interne Projekte verwendet werden.