
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

interface ExportCVOptions {
  filename?: string;
}

export async function exportCVToPDF({
  filename = "EXEDU-CV",
}: ExportCVOptions = {}) {
  const element = document.getElementById("exedu-cv-paper");

  if (!element) {
    throw new Error("CV preview element was not found.");
  }

  await document.fonts.ready;

  const images = Array.from(element.querySelectorAll("img"));

  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
      }

      if (img.decode) {
        try {
          await img.decode();
        } catch {
          // Continue if an image cannot be decoded.
        }
      }
    })
  );

  const originalTransform = element.style.transform;
  const originalTransformOrigin = element.style.transformOrigin;

  let canvas: HTMLCanvasElement;

  try {
    // Remove preview-only scaling before PDF capture.
    element.style.transform = "none";
    element.style.transformOrigin = "top left";

    canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#FFFFFF",
      logging: false,
      windowWidth: 794,
      width: 794,
      height: element.scrollHeight,
    });
  } finally {
    // Restore the live preview scaling.
    element.style.transform = originalTransform;
    element.style.transformOrigin = originalTransformOrigin;
  }

  const imageData = canvas.toDataURL("image/jpeg", 0.98);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;

  const imageWidth = pageWidth;
  const imageHeight =
    (canvas.height * imageWidth) / canvas.width;

  let heightLeft = imageHeight;
  let position = 0;

  pdf.addImage(
    imageData,
    "JPEG",
    0,
    position,
    imageWidth,
    imageHeight,
    undefined,
    "FAST"
  );

  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position -= pageHeight;

    pdf.addPage();

    pdf.addImage(
      imageData,
      "JPEG",
      0,
      position,
      imageWidth,
      imageHeight,
      undefined,
      "FAST"
    );

    heightLeft -= pageHeight;
  }

  pdf.save(`${filename.replace(/\.pdf$/i, "")}.pdf`);
}
