
import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function GET(req: NextRequest) {
  try {
    const searchParams = new URL(req.url).searchParams;

    const name = searchParams.get('name') || 'N/A';
    const address = searchParams.get('address') || 'N/A';
    const ssn = searchParams.get('ssn') || 'N/A';
    const estimatedTax = searchParams.get('estimatedTax') || '0.00';

    // Create a new PDFDocument
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    
    // Embed a standard font
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const fontSize = 12;
    const x = 50;
    let y = height - 4 * fontSize;

    // Add header
    page.drawText('2025 Estimated Tax Payment Voucher – Quarter 3', {
      x: x,
      y: y,
      font: boldFont,
      size: 16,
      color: rgb(0, 0, 0),
    });
    y -= 40;

    // Add content
    page.drawText(`Name: ${name}`, { x, y, font, size: fontSize, color: rgb(0, 0, 0) });
    y -= 20;
    page.drawText(`Address: ${address}`, { x, y, font, size: fontSize, color: rgb(0, 0, 0) });
    y -= 20;
    page.drawText(`Social Security Number: ${ssn}`, { x, y, font, size: fontSize, color: rgb(0, 0, 0) });
    y -= 40;

    page.drawText('Amount of Payment:', { x, y, font, size: fontSize, color: rgb(0, 0, 0) });
    y -= 25;
    page.drawText(`$${Number(estimatedTax).toFixed(2)}`, { x, y, font: boldFont, size: 18, color: rgb(0, 0.2, 0.4) });
    y -= 50;

    page.drawText('Mail to: United States Treasury', { x, y, font, size: fontSize, color: rgb(0, 0, 0) });

    // Serialize the PDFDocument to bytes (a Uint8Array)
    const pdfBytes = await pdfDoc.save();

    // Return the PDF as a response
    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=1040-es-q3.pdf',
      },
    });

  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    return new NextResponse(`Failed to generate PDF. Error: ${error.message}`, {
      status: 500,
    });
  }
}
