
import { NextRequest } from 'next/server';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import path from 'path';
import fs from 'fs';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name') || '';
  const ssn = searchParams.get('ssn') || '';
  const address = searchParams.get('address') || '';
  const estimatedTax = searchParams.get('estimatedTax') || '0.00';

  try {
    const pdfPath = path.join(process.cwd(), 'public', 'irs-form-1040-es.pdf');
    const formBytes = fs.readFileSync(pdfPath);

    const pdfDoc = await PDFDocument.load(formBytes);
    const pages = pdfDoc.getPages();
    
    // Page 10 is index 9 in a zero-based array
    if (pages.length < 10) {
        throw new Error('The PDF does not have enough pages. Expected at least 10.');
    }
    const targetPage = pages[9];

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 10;

    // Coordinates for IRS Form 1040-ES payment vouchers (page 10)
    // The Y-axis origin (0) is at the bottom of the page.
    
    // Voucher 4 (Top voucher on page 10)
    const voucher4_y_offset = 580;
    targetPage.drawText(`$${estimatedTax}`, { x: 490, y: voucher4_y_offset + 128, size: fontSize, font, color: rgb(0, 0, 0) });
    targetPage.drawText(name, { x: 58, y: voucher4_y_offset + 68, size: fontSize, font, color: rgb(0, 0, 0) });
    targetPage.drawText(ssn, { x: 338, y: voucher4_y_offset + 68, size: fontSize, font, color: rgb(0, 0, 0) });
    targetPage.drawText(address, { x: 58, y: voucher4_y_offset + 32, size: fontSize, font, color: rgb(0, 0, 0) });
    
    // Voucher 3 (Middle voucher on page 10)
    const voucher3_y_offset = 370;
     targetPage.drawText(`$${estimatedTax}`, { x: 490, y: voucher3_y_offset + 128, size: fontSize, font, color: rgb(0, 0, 0) });
     targetPage.drawText(name, { x: 58, y: voucher3_y_offset + 68, size: fontSize, font, color: rgb(0, 0, 0) });
     targetPage.drawText(ssn, { x: 338, y: voucher3_y_offset + 68, size: fontSize, font, color: rgb(0, 0, 0) });
     targetPage.drawText(address, { x: 58, y: voucher3_y_offset + 32, size: fontSize, font, color: rgb(0, 0, 0) });

    // Note: The original code was filling Vouchers 1 & 2. 
    // This code now fills Vouchers 3 & 4 which are on a different page.
    // If you need to fill all 4, you would need to also draw on page 9.

    const pdfBytes = await pdfDoc.save();

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=1040-es-filled.pdf',
      },
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return new Response('Failed to generate PDF', { status: 500 });
  }
}
