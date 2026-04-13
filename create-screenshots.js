const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function createScreenshots() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // Set viewport to desktop size
  await page.setViewport({ width: 1920, height: 1080 });
  
  // Screenshot 1: Current homepage
  console.log('Creating screenshot of current homepage...');
  await page.goto('http://localhost:8080/index.html', { waitUntil: 'networkidle0' });
  await page.screenshot({ 
    path: 'screenshot-current-homepage.png',
    fullPage: true 
  });
  
  // Screenshot 2: Current flats page
  console.log('Creating screenshot of current flats page...');
  await page.goto('http://localhost:8080/flats.html', { waitUntil: 'networkidle0' });
  await page.screenshot({ 
    path: 'screenshot-current-flats.png',
    fullPage: true 
  });
  
  // Screenshot 3: New homepage design (if exists)
  console.log('Creating screenshot of new homepage design...');
  try {
    await page.goto('http://localhost:8080/index-v2.html', { waitUntil: 'networkidle0' });
    await page.screenshot({ 
      path: 'screenshot-new-homepage.png',
      fullPage: true 
    });
  } catch (error) {
    console.log('New homepage not found, creating mockup...');
    // Create a simple mockup
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: sans-serif; padding: 40px; background: #f8fafc; }
            .mockup { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.1); }
            h1 { color: #0a2463; margin-bottom: 20px; }
            .color-swatch { display: flex; gap: 20px; margin: 30px 0; }
            .color { width: 100px; height: 100px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; }
            .blue { background: #0a2463; }
            .orange { background: #ff7b00; }
            .components { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 30px 0; }
            .component { padding: 20px; border-radius: 10px; border: 1px solid #e2e8f0; text-align: center; }
          </style>
        </head>
        <body>
          <div class="mockup">
            <h1>Maku Hanga - New Design System</h1>
            <p>Professional agency website with modern design system</p>
            
            <h2>Color Palette</h2>
            <div class="color-swatch">
              <div class="color blue">#0a2463<br>Primary Blue</div>
              <div class="color orange">#ff7b00<br>Accent Orange</div>
            </div>
            
            <h2>Components</h2>
            <div class="components">
              <div class="component">Primary Button</div>
              <div class="component">Service Card</div>
              <div class="component">Contact Form</div>
            </div>
            
            <h2>Layout Structure</h2>
            <ul>
              <li>Hero Section with Value Proposition</li>
              <li>Services Grid (3 columns)</li>
              <li>Flats Preview Section</li>
              <li>Team Section</li>
              <li>Contact Form</li>
            </ul>
          </div>
        </body>
      </html>
    `);
    await page.screenshot({ 
      path: 'screenshot-new-homepage.png',
      fullPage: true 
    });
  }
  
  // Mobile view screenshots
  console.log('Creating mobile screenshots...');
  await page.setViewport({ width: 375, height: 667 }); // iPhone SE
  
  await page.goto('http://localhost:8080/index.html', { waitUntil: 'networkidle0' });
  await page.screenshot({ 
    path: 'screenshot-current-homepage-mobile.png',
    fullPage: true 
  });
  
  await page.goto('http://localhost:8080/flats.html', { waitUntil: 'networkidle0' });
  await page.screenshot({ 
    path: 'screenshot-current-flats-mobile.png',
    fullPage: true 
  });
  
  await browser.close();
  console.log('Screenshots created successfully!');
  
  // Create a simple HTML gallery
  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Maku Hanga Website Screenshots</title>
    <style>
      body { font-family: sans-serif; padding: 40px; background: #f8fafc; max-width: 1200px; margin: 0 auto; }
      h1 { color: #0a2463; margin-bottom: 40px; }
      .screenshot-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(500px, 1fr)); gap: 30px; }
      .screenshot { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
      .screenshot img { width: 100%; height: auto; border: 1px solid #e2e8f0; border-radius: 5px; }
      .caption { margin-top: 10px; font-weight: bold; color: #4a5568; }
      .device { font-size: 0.9em; color: #718096; margin-left: 10px; }
    </style>
  </head>
  <body>
    <h1>Maku Hanga Website - Design Preview</h1>
    
    <div class="screenshot-grid">
      <div class="screenshot">
        <img src="screenshot-current-homepage.png" alt="Current Homepage">
        <div class="caption">Current Homepage (Desktop)<span class="device">1920x1080</span></div>
      </div>
      
      <div class="screenshot">
        <img src="screenshot-current-flats.png" alt="Current Flats Page">
        <div class="caption">Current Flats Page (Desktop)<span class="device">1920x1080</span></div>
      </div>
      
      <div class="screenshot">
        <img src="screenshot-new-homepage.png" alt="New Homepage Design">
        <div class="caption">New Homepage Design (Desktop)<span class="device">1920x1080</span></div>
      </div>
      
      <div class="screenshot">
        <img src="screenshot-current-homepage-mobile.png" alt="Current Homepage Mobile">
        <div class="caption">Current Homepage (Mobile)<span class="device">375x667</span></div>
      </div>
      
      <div class="screenshot">
        <img src="screenshot-current-flats-mobile.png" alt="Current Flats Mobile">
        <div class="caption">Current Flats Page (Mobile)<span class="device">375x667</span></div>
      </div>
    </div>
    
    <div style="margin-top: 40px; padding: 20px; background: #0a2463; color: white; border-radius: 10px;">
      <h2 style="color: white; margin-top: 0;">Design System Summary</h2>
      <ul>
        <li><strong>Colors:</strong> Primary Blue (#0a2463), Accent Orange (#ff7b00)</li>
        <li><strong>Typography:</strong> Cormorant Garamond (Display) + DM Sans (Body)</li>
        <li><strong>Layout:</strong> Mobile-first, responsive grid system</li>
        <li><strong>Components:</strong> Consistent buttons, cards, forms</li>
        <li><strong>Infrastructure:</strong> GitHub Pages + CI/CD + Performance monitoring</li>
      </ul>
    </div>
  </body>
  </html>
  `;
  
  fs.writeFileSync('screenshot-gallery.html', html);
  console.log('Screenshot gallery created: screenshot-gallery.html');
}

createScreenshots().catch(console.error);