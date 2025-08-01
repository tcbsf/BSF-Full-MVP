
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
    
    if (pages.length < 11) {
        throw new Error('The PDF does not have enough pages. Expected at least 11.');
    }
    
    const page10 = pages[9]; // Voucher 4 is on page 10
    const page11 = pages[10]; // Voucher 3 is on page 11

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 10;

    // Coordinates for IRS Form 1040-ES payment vouchers.
    // The Y-axis origin (0) is at the bottom of the page.
    
    // Payment Voucher 4 (Bottom of page 10)
    const voucher4_y_offset = 190; 
    page10.drawText(`$${estimatedTax}`, { x: 495, y: voucher4_y_offset, size: fontSize, font, color: rgb(0, 0, 0) });
    page10.drawText(name, { x: 65, y: voucher4_y_offset - 60, size: fontSize, font, color: rgb(0, 0, 0) });
    page10.drawText(ssn, { x: 345, y: voucher4_y_offset - 60, size: fontSize, font, color: rgb(0, 0, 0) });
    page10.drawText(address, { x: 65, y: voucher4_y_offset - 95, size: fontSize, font, color: rgb(0, 0, 0) });
    
    // Payment Voucher 3 (Top of page 11)
    const voucher3_y_offset = 610;
     page11.drawText(`$${estimatedTax}`, { x: 495, y: voucher3_y_offset, size: fontSize, font, color: rgb(0, 0, 0) });
     page11.drawText(name, { x: 65, y: voucher3_y_offset - 60, size: fontSize, font, color: rgb(0, 0, 0) });
     page11.drawText(ssn, { x: 345, y: voucher3_y_offset - 60, size: fontSize, font, color: rgb(0, 0, 0) });
     page11.drawText(address, { x: 65, y: voucher3_y_offset - 95, size: fontSize, font, color: rgb(0, 0, 0) });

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
