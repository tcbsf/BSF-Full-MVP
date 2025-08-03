
import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const name = searchParams.get('name') || 'N/A';
    const address = searchParams.get('address') || 'N/A';
    const ssn = searchParams.get('ssn') || 'N/A';
    const estimatedTax = searchParams.get('estimatedTax') || '0.00';

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([612, 300]); // Page size
    const { width, height } = page.getSize();

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const fontSize = 12;
    const titleSize = 18;
    const x = 50;
    let y = height - 50;

    page.drawText('2025 Estimated Tax Payment Voucher – Quarter 3', {
      x,
      y,
      font: boldFont,
      size: titleSize,
      color: rgb(0, 0, 0),
    });
    y -= 40;

    page.drawText(`Name: ${name}`, { x, y, font, size: fontSize });
    y -= 20;
    page.drawText(`Address: ${address}`, { x, y, font, size: fontSize });
    y -= 20;
    page.drawText(`SSN: ${ssn}`, { x, y, font, size: fontSize });
    y -= 40;

    page.drawText('Amount of Payment:', {
        x,
        y,
        font: boldFont,
        size: fontSize,
    });
    y -= 25;
    page.drawText(`$${estimatedTax}`, {
        x: x + 5,
        y,
        font: boldFont,
        size: 16,
        color: rgb(0.16, 0.68, 0.88), // primary color
    });
    y -= 40;

    page.drawText('Mail to: United States Treasury with completed IRS Form 1040-ES Voucher', {
        x,
        y,
        font,
        size: 10
    });

    const pdfBytes = await pdfDoc.save();

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="1040-es-q3-voucher.pdf"`,
      },
    });

  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    return new NextResponse(
      `Failed to generate PDF. Error: ${error.message}`,
      { status: 500 }
    );
  }
}
