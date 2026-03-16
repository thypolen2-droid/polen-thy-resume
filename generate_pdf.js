const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        
        // Open the local HTML file
        const filePath = `file://${path.resolve(__dirname, 'index.html')}`;
        await page.goto(filePath, { waitUntil: 'networkidle0' });
        
        // Wait a bit for animations to finish
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Generate PDF
        await page.pdf({
            path: 'Polen_Thy_Resume.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0cm',
                right: '0cm',
                bottom: '0cm',
                left: '0cm'
            }
        });
        
        console.log('PDF generated successfully!');
        await browser.close();
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
})();
