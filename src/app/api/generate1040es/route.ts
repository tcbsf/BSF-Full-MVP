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

    // These coordinates may need adjustment depending on your PDF
    firstPage.drawText(name, { x: 75, y: 650, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(ssn, { x: 400, y: 650, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(address, { x: 75, y: 630, size: fontSize, font, color: rgb(0, 0, 0) });
    firstPage.drawText(`$${estimatedTax}`, { x: 400, y: 600, size: fontSize, font, color: rgb(0, 0, 0) });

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
