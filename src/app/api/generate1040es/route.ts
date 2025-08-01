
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
    const firstPage = pages[0];

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 10;

    // Adjusted coordinates for the IRS Form 1040-ES (2024 version)
    // Voucher 1
    firstPage.drawText(`$${estimatedTax}`, { x: 495, y: 708, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(name, { x: 60, y: 648, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(ssn, { x: 340, y: 648, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(address, { x: 60, y: 612, size: fontSize, font, color: rgb(0, 0, 0) });
    
    // You could repeat this for the other vouchers on the page if needed,
    // adjusting the Y coordinates accordingly. For example, Voucher 2:
    // firstPage.drawText(`$${estimatedTax}`, { x: 495, y: 498, size: fontSize, font, color: rgb(0, 0, 0) });
    // firstPage.drawText(name, { x: 60, y: 438, size: fontSize, font, color: rgb(0, 0, 0) });
    // ...and so on.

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
