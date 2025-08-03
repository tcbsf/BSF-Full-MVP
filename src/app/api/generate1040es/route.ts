
import { NextRequest } from 'next/server';
import puppeteer from 'puppeteer';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const name = searchParams.get('name') || '';
  const address = searchParams.get('address') || '';
  const ssn = searchParams.get('ssn') || '';
  const estimatedTax = searchParams.get('estimatedTax') || '';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>1040-ES Payment Coupon</title>
      <style>
        body { font-family: sans-serif; padding: 2rem; }
        .coupon { border: 2px dashed #000; padding: 1.5rem; max-width: 600px; margin: auto; }
        h1 { text-align: center; font-size: 1.5rem; }
        p { margin: 0.5rem 0; }
      </style>
    </head>
    <body>
      <div class="coupon">
        <h1>2025 Estimated Tax Payment Voucher – Quarter 3</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>SSN:</strong> ${ssn}</p>
        <p><strong>Estimated Tax Payment:</strong> $${estimatedTax}</p>
        <p><strong>Mail to:</strong> United States Treasury with completed IRS Form 1040-ES Voucher</p>
      </div>
    </body>
    </html>
  `;

  try {
    const browser = await puppeteer.launch({
      headless: true, // Use true instead of 'new' for better compatibility
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
    });

    await browser.close();

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="1040-es-quarter-3.pdf"`,
      },
    });
  } catch (error) {
    console.error('Puppeteer error:', error);
    return new Response('Failed to generate PDF', { status: 500 });
  }
}
