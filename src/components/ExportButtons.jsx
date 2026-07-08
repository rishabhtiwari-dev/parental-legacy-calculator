import React, { useState } from 'react';

export default function ExportButtons({ results, dob, onSave }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);

  /* ── CSV Export ── */
  function exportCSV() {
    const { factors, motherTotal, fatherTotal, grandTotal, dominantParent, dobDisplay } = results;

    const rows = [
      ['Parental Legacy & Life Factors Calculator'],
      ['Date of Birth', dobDisplay],
      ['Dominant Parent', dominantParent],
      [],
      ['Factor', 'Mother', 'Father', 'Total', 'Range Min', 'Range Max'],
      ...factors.map((f) => [
        f.name, f.mother.toFixed(3), f.father.toFixed(3), f.total.toFixed(3),
        f.min.toFixed(3), f.max.toFixed(3),
      ]),
      [],
      ['', 'Mother Total', 'Father Total', 'Grand Total'],
      ['TOTALS', motherTotal.toFixed(3), fatherTotal.toFixed(3), grandTotal.toFixed(3)],
    ];

    const csv = rows.map((row) => row.join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `parental-legacy-${dob}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ── PDF Export ── */
  async function exportPDF() {
    setSaving(true);
    try {
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);

      const el = document.getElementById('results-section');
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      const pageW  = pdf.internal.pageSize.getWidth();
      const pageH  = pdf.internal.pageSize.getHeight();
      const imgW   = pageW - 20;
      const imgH   = (canvas.height * imgW) / canvas.width;

      let yPos = 10;
      if (imgH <= pageH - 20) {
        pdf.addImage(imgData, 'PNG', 10, yPos, imgW, imgH);
      } else {
        // Multi-page
        let remaining = imgH;
        let srcY = 0;
        while (remaining > 0) {
          const sliceH = Math.min(pageH - 20, remaining);
          const sliceCanvas = document.createElement('canvas');
          sliceCanvas.width  = canvas.width;
          sliceCanvas.height = (sliceH / imgH) * canvas.height;
          const ctx = sliceCanvas.getContext('2d');
          ctx.drawImage(canvas, 0, srcY, canvas.width, sliceCanvas.height, 0, 0, canvas.width, sliceCanvas.height);
          pdf.addImage(sliceCanvas.toDataURL('image/png'), 'PNG', 10, yPos, imgW, sliceH);
          srcY      += sliceCanvas.height;
          remaining -= sliceH;
          if (remaining > 0) { pdf.addPage(); yPos = 10; }
        }
      }

      pdf.save(`parental-legacy-${dob}.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
      alert('PDF export failed. Please try again.');
    }
    setSaving(false);
  }

  /* ── Save to localStorage ── */
  function handleSave() {
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="card no-print mb-6 animate-slide-up p-6">
      <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-white">Export &amp; Save Results</h3>
      <div className="flex flex-wrap gap-3">

        <button onClick={exportCSV} className="btn-outline">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
          Export CSV
        </button>

        <button onClick={exportPDF} disabled={saving} className="btn-outline">
          {saving ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating…
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Export PDF
            </>
          )}
        </button>

        <button onClick={handleSave} className="btn-primary">
          {saved ? (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Saved!
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              Save Result
            </>
          )}
        </button>

      </div>
    </div>
  );
}
