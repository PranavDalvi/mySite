/**
 * Opens the browser print dialog for `#printable-resume` inside an isolated iframe
 * using the app's already-loaded stylesheets instead of an external runtime script.
 */
export function printResumeDocument(): void {
  const resumeEl = document.getElementById("printable-resume");
  if (!resumeEl) {
    window.print();
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const removeIframe = () => {
    if (document.body.contains(iframe)) {
      document.body.removeChild(iframe);
    }
  };

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    removeIframe();
    window.print();
    return;
  }

  const headStyles = Array.from(
    document.querySelectorAll('link[rel="stylesheet"], style')
  )
    .map((node) => {
      if (node instanceof HTMLLinkElement) {
        return `<link rel="stylesheet" href="${node.href}">`;
      }
      return node.outerHTML;
    })
    .join("\n");

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Pranav_Dalvi_Resume</title>
    ${headStyles}
    <style>
      @page {
        size: letter;
        margin: 10mm 14mm;
      }
      body {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        background: white !important;
        color: #1a202c !important;
        margin: 0;
        padding: 0;
      }
      a {
        text-decoration: none;
        color: #1d4ed8;
      }
      #printable-resume {
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
        max-width: 100% !important;
      }
    </style>
  </head>
  <body>
    ${resumeEl.outerHTML}
  </body>
</html>`;

  let printed = false;
  const triggerPrint = () => {
    if (printed) return;
    printed = true;
    const win = iframe.contentWindow;
    if (!win) {
      removeIframe();
      return;
    }
    win.addEventListener("afterprint", removeIframe, { once: true });
    win.focus();
    win.print();
    // Fallback cleanup if the browser does not fire afterprint
    window.setTimeout(removeIframe, 60_000);
  };

  iframe.addEventListener("load", triggerPrint, { once: true });
  doc.open();
  doc.write(htmlContent);
  doc.close();
}
