// import React from "react";
// import { IconButton, Tooltip } from "@mui/material";
// import { Download } from "@mui/icons-material";
// import jsPDF from "jspdf";

// /**
//  * ExtraordinaryTaskPDF
//  * Props:
//  * - selectedEvent: Array<{
//  *     taskName: string,
//  *     priority?: 'High'|'Medium'|'Low'|string,
//  *     scheduleStart: string|Date,
//  *     scheduleEnd: string|Date,
//  *     assignedUsers?: Array<{ fullName: string }>
//  *   }>
//  * - name?: string                // Event/Project name
//  * - companyName?: string         // Branding in header/footer
//  * - logoBase64?: string          // Optional base64 PNG/JPG for header/footer (data URL)
//  * - qrBase64?: string            // Optional base64 QR image for footer (data URL)
//  */
// export default function ExtraordinaryTaskPDF({
//   selectedEvent = [],
//   name = "Event",
//   companyName = "ronak.com",
//   logoBase64,       // e.g., "data:image/png;base64,iVBORw0K..."
//   qrBase64          // optional QR linking to your app/report
// }) {
//   const downloadPDF = () => {
//     const doc = new jsPDF("p", "pt", "a4"); // 595x842pt

//     // --------------- helpers ---------------
//     const W = doc.internal.pageSize.getWidth();
//     const H = doc.internal.pageSize.getHeight();
//     const M = 40;

//     const toIST = (d) =>
//       new Date(d).toLocaleString("en-IN", {
//         timeZone: "Asia/Kolkata",
//         year: "numeric",
//         month: "short",
//         day: "2-digit",
//         hour: "2-digit",
//         minute: "2-digit",
//       });

//     const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

//     const prioColor = (p) => {
//       const t = String(p || "").toLowerCase();
//       if (t === "high") return [239, 68, 68];     // red-500
//       if (t === "medium") return [245, 158, 11];  // amber-500
//       return [16, 185, 129];                      // emerald-500 (low/other)
//     };

//     const soft = (rgb, k = 0.12) => {
//       // returns a softer tint of rgb
//       const [r, g, b] = rgb;
//       return [
//         Math.round(r + (255 - r) * k),
//         Math.round(g + (255 - g) * k),
//         Math.round(b + (255 - b) * k),
//       ];
//     };

//     const initials = (fullName = "") => {
//       const parts = fullName.trim().split(/\s+/);
//       const a = (parts[0]?.[0] || "").toUpperCase();
//       const b = (parts[1]?.[0] || "").toUpperCase();
//       return (a + b).slice(0, 2) || "U";
//     };

//     const palette = [
//       [59, 130, 246],  // blue
//       [236, 72, 153],  // pink
//       [234, 179, 8],   // yellow
//       [16, 185, 129],  // emerald
//       [99, 102, 241],  // indigo
//       [244, 114, 182], // fuchsia
//       [251, 146, 60],  // orange
//       [139, 92, 246],  // violet
//     ];

//     const text = (s, x, y, opts = {}) => doc.text(String(s), x, y, opts);

//     const drawGradientBar = (x, y, w, h, start = [30, 58, 138], end = [49, 120, 198], steps = 60) => {
//       for (let i = 0; i < steps; i++) {
//         const t = i / (steps - 1);
//         const r = Math.round(start[0] + (end[0] - start[0]) * t);
//         const g = Math.round(start[1] + (end[1] - start[1]) * t);
//         const b = Math.round(start[2] + (end[2] - start[2]) * t);
//         doc.setFillColor(r, g, b);
//         doc.rect(x + (w * i) / steps, y, w / steps + 0.5, h, "F");
//       }
//     };

//     const addHeader = () => {
//       // Top gradient bar
//       drawGradientBar(0, 0, W, 68, [30, 58, 138], [56, 189, 248]);
//       // Logo (optional)
//       if (logoBase64) {
//         try {
//           doc.addImage(logoBase64, "PNG", M, 16, 36, 36);
//         } catch {
//             return
//         }
//       }
//       // Title centered
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(255, 255, 255);
//       doc.setFontSize(18);
//       text(`${name} — Task Report`, W / 2, 42, { align: "center", baseline: "middle" });

//       // Meta right
//       doc.setFont("helvetica", "normal");
//       doc.setFontSize(10);
//       text(`Generated: ${toIST(new Date())} (IST)`, W - M, 22, { align: "right" });
//       text(companyName, W - M, 40, { align: "right" });

//       // subtle shadow bar
//       doc.setFillColor(0, 0, 0);
//       doc.setDrawColor(0, 0, 0);
//       doc.setGState(new doc.GState({ opacity: 0.05 }));
//       doc.rect(0, 68, W, 6, "F");
//       doc.setGState(new doc.GState({ opacity: 1 }));
//     };

//     const addFooter = () => {
//       const pageCount = doc.internal.getNumberOfPages();
//       for (let i = 1; i <= pageCount; i++) {
//         doc.setPage(i);
//         // divider
//         doc.setDrawColor(220, 220, 220);
//         doc.setLineWidth(0.5);
//         doc.line(M, H - 40, W - M, H - 40);

//         // left brand
//         doc.setFontSize(9);
//         doc.setTextColor(100, 116, 139);
//         text(`© ${new Date().getFullYear()} ${companyName}`, M, H - 20);

//         // right page numbers
//         text(`Page ${i} of ${pageCount}`, W - M, H - 20, { align: "right" });

//         // optional QR or logo again at bottom-right
//         if (qrBase64) {
//           try {
//             doc.addImage(qrBase64, "PNG", W - M - 64, H - 84, 56, 56);
//           } catch {
//             return
//           }
//         } else if (logoBase64) {
//           try {
//             doc.addImage(logoBase64, "PNG", W - M - 56, H - 80, 48, 48);
//           } catch {
//             return
//           }
//         }
//       }
//     };

//     // ---- compute overview stats ----
//     const tasks = Array.isArray(selectedEvent) ? selectedEvent : [];
//     const totals = tasks.reduce(
//       (acc, t) => {
//         const p = String(t.priority || "").toLowerCase();
//         if (p === "high") acc.high++;
//         else if (p === "medium") acc.medium++;
//         else acc.low++;
//         return acc;
//       },
//       { high: 0, medium: 0, low: 0 }
//     );

//     const starts = tasks.map((t) => new Date(t.scheduleStart).getTime()).filter((n) => !isNaN(n));
//     const ends = tasks.map((t) => new Date(t.scheduleEnd).getTime()).filter((n) => !isNaN(n));
//     const minStart = starts.length ? Math.min(...starts) : Date.now();
//     const maxEnd = ends.length ? Math.max(...ends) : Date.now();

//     // --------------- Page 1 ---------------
//     addHeader();

//     // ---- Overview band ----
//     let y = 92;
//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(30, 41, 59);
//     doc.setFontSize(14);
//     text("Overview", M, y);
//     y += 10;

//     // Overview card
//     y += 12;
//     const cardH = 86;
//     doc.setFillColor(248, 250, 252);
//     doc.roundedRect(M, y, W - 2 * M, cardH, 10, 10, "F");
//     doc.setDrawColor(226, 232, 240);
//     doc.roundedRect(M, y, W - 2 * M, cardH, 10, 10, "S");

//     // Totals with colored dots
//     const badge = (label, value, color, x, yy) => {
//       const [r, g, b] = color;
//       // dot
//       doc.setFillColor(r, g, b);
//       doc.circle(x, yy - 6, 5, "F");
//       // text
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(15, 23, 42);
//       doc.setFontSize(12);
//       text(`${label}: ${value}`, x + 12, yy - 2);
//     };

//     badge("High", totals.high, prioColor("High"), M + 18, y + 32);
//     badge("Medium", totals.medium, prioColor("Medium"), M + 160, y + 32);
//     badge("Low", totals.low, prioColor("Low"), M + 320, y + 32);

//     // Date range
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(71, 85, 105);
//     doc.setFontSize(11);
//     text(`Range: ${toIST(minStart)} — ${toIST(maxEnd)}`, M + 18, y + 60);

//     // ---- Timeline section ----
//     y += cardH + 28;
//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(30, 41, 59);
//     doc.setFontSize(14);
//     text("Timeline", M, y);
//     y += 14;

//     // timeline frame
//     const tlX = M;
//     const tlW = W - 2 * M;
//     const rowH = 26;
//     const maxRowsPage1 = Math.floor((H - y - 140) / rowH); // leave space for footer & padding
//     const tlTasks = tasks.slice(0, maxRowsPage1);

//     // axis (background)
//     doc.setDrawColor(226, 232, 240);
//     doc.rect(tlX, y, tlW, rowH * (tlTasks.length || 1) + 20);

//     // scale fn
//     const scaleX = (ts) =>
//       tlX + ((clamp(ts, minStart, maxEnd) - minStart) / (maxEnd - minStart || 1)) * tlW;

//     // header ticks (start/mid/end)
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(100, 116, 139);
//     doc.setFontSize(10);
//     text(toIST(minStart), tlX, y - 6);
//     text(toIST((minStart + maxEnd) / 2), tlX + tlW / 2, y - 6, { align: "center" });
//     text(toIST(maxEnd), tlX + tlW, y - 6, { align: "right" });

//     // draw each task bar
//     let yy = y + 10;
//     tlTasks.forEach((t) => {
//       const s = new Date(t.scheduleStart).getTime();
//       const e = new Date(t.scheduleEnd).getTime();
//       const [r, g, b] = prioColor(t.priority);
//       const tint = soft([r, g, b], 0.75);

//       const x1 = scaleX(s);
//       const x2 = scaleX(e);
//       const barY = yy - 6;

//       // background soft
//       doc.setFillColor(tint[0], tint[1], tint[2]);
//       doc.roundedRect(x1, barY, Math.max(8, x2 - x1), 12, 6, 6, "F");

//       // label left
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(30, 41, 59);
//       doc.setFontSize(10.5);
//       text(t.taskName || "Task", tlX + 6, yy + 12);

//       // priority chip
//       doc.setFillColor(r, g, b);
//       doc.roundedRect(tlX + 6, yy + 18, 36, 14, 7, 7, "F");
//       doc.setTextColor(255, 255, 255);
//       doc.setFontSize(9);
//       text((t.priority || "—").toString().slice(0, 6), tlX + 24, yy + 28, { align: "center" });

//       yy += rowH;
//     });

//     // --------------- Page 2+ : Task cards ---------------
//     doc.addPage();
//     addHeader();
//     y = 92;

//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(30, 41, 59);
//     doc.setFontSize(14);
//     text("Tasks", M, y);
//     y += 18;

//     const cardW = W - 2 * M;
//     const cardPad = 14;

//     const drawTaskCard = (t, yTop) => {
//       const [r, g, b] = prioColor(t.priority);
//       const tint = soft([r, g, b], 0.88);

//       // Card body
//       const bodyH = 108; // fixed height for neat layout
//       doc.setFillColor(255, 255, 255);
//       doc.roundedRect(M, yTop, cardW, bodyH, 12, 12, "F");
//       doc.setDrawColor(226, 232, 240);
//       doc.roundedRect(M, yTop, cardW, bodyH, 12, 12, "S");

//       // Left accent
//       doc.setFillColor(r, g, b);
//       doc.roundedRect(M, yTop, 6, bodyH, 6, 6, "F");

//       // Title
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(15, 23, 42);
//       doc.setFontSize(13);
//       text(t.taskName || "Untitled Task", M + cardPad + 8, yTop + 22);

//       // Priority badge
//       doc.setFillColor(r, g, b);
//       doc.roundedRect(W - M - 88, yTop + 12, 72, 20, 10, 10, "F");
//       doc.setTextColor(255, 255, 255);
//       doc.setFontSize(10);
//       text(String(t.priority || "—"), W - M - 52, yTop + 26, { align: "center" });

//       // Dates row
//       doc.setFont("helvetica", "normal");
//       doc.setTextColor(71, 85, 105);
//       doc.setFontSize(10.5);
//       text(`Start: ${toIST(t.scheduleStart)}`, M + cardPad + 8, yTop + 42);
//       text(`End: ${toIST(t.scheduleEnd)}`, M + cardPad + 8, yTop + 58);

//       // Soft timeline inside card
//       const tX = M + cardPad + 8;
//       const tW = cardW - (cardPad + 8) * 2 - 160;
//       const s = new Date(t.scheduleStart).getTime();
//       const e = new Date(t.scheduleEnd).getTime();
//       const sx = tX + ((clamp(s, minStart, maxEnd) - minStart) / (maxEnd - minStart || 1)) * tW;
//       const ex = tX + ((clamp(e, minStart, maxEnd) - minStart) / (maxEnd - minStart || 1)) * tW;

//       doc.setDrawColor(229, 231, 235);
//       doc.setLineWidth(2);
//       doc.line(tX, yTop + 74, tX + tW, yTop + 74);

//       doc.setFillColor(tint[0], tint[1], tint[2]);
//       doc.roundedRect(Math.min(sx, ex), yTop + 68, Math.max(8, Math.abs(ex - sx)), 12, 6, 6, "F");

//       // Assigned users (avatar chips)
//       const users = Array.isArray(t.assignedUsers) ? t.assignedUsers : [];
//       let ax = W - M - 150;
//       let ay = yTop + 46;
//       users.slice(0, 6).forEach((u, idx) => {
//         const col = palette[idx % palette.length];
//         // avatar circle
//         doc.setFillColor(col[0], col[1], col[2]);
//         doc.circle(ax, ay, 12, "F");
//         // initials
//         doc.setTextColor(255, 255, 255);
//         doc.setFont("helvetica", "bold");
//         doc.setFontSize(9.5);
//         text(initials(u.fullName), ax, ay + 3, { align: "center" });

//         // name pill
//         const nm = u.fullName || "User";
//         doc.setFont("helvetica", "normal");
//         doc.setTextColor(51, 65, 85);
//         doc.setFillColor(241, 245, 249);
//         const wTxt = doc.getTextWidth(nm) + 16;
//         doc.roundedRect(ax + 16, ay - 10, Math.min(130, wTxt), 20, 10, 10, "F");
//         doc.setFontSize(9.5);
//         text(nm, ax + 24, ay + 3);

//         ay += 26;
//         if (ay > yTop + 92) {
//           ay = yTop + 46;
//           ax += 160; // move to next column
//         }
//       });

//       // Return consumed height
//       return bodyH + 14;
//     };

//     // Draw all cards with page breaks
//     for (let i = 0; i < tasks.length; i++) {
//       const needed = 122; // approx height per card incl. margin
//       if (y + needed > H - 72) {
//         addFooter();
//         doc.addPage();
//         addHeader();
//         y = 92;
//         doc.setFont("helvetica", "bold");
//         doc.setTextColor(30, 41, 59);
//         doc.setFontSize(14);
//         text("Tasks (cont.)", M, y);
//         y += 18;
//       }
//       y += drawTaskCard(tasks[i], y);
//     }

//     // Finalize
//     addFooter();
//     doc.save(`${name}_extraordinary_tasks.pdf`);
//   };

//   return (
//     <Tooltip title="Download Extraordinary PDF" arrow>
//       <IconButton
//         color="primary"
//         onClick={downloadPDF}
//         sx={{
//           bgcolor: "primary.light",
//           "&:hover": { bgcolor: "primary.main", color: "white" },
//           borderRadius: "12px",
//           p: 1.5,
//         }}
//       >
//         <Download />
//       </IconButton>
//     </Tooltip>
//   );
// }



import { IconButton, Tooltip } from "@mui/material";
import { Download } from "@mui/icons-material";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function TaskPDFDownload({ selectedEvent, name }) {
  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    // ===== TITLE =====
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(25, 25, 25); // black
    doc.text(`${name} — Task Report`, 14, 18);

    // ===== SUBTITLE =====
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100); // gray
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 26);

    // ===== TABLE CONFIG =====
    const tableColumn = [
      { header: "Task Name", dataKey: "taskName" },
      { header: "Start", dataKey: "scheduleStart" },
      { header: "End", dataKey: "scheduleEnd" },
      { header: "Assigned Users", dataKey: "assignedUsers" },
      { header: "Status", dataKey: "status" },

    ];

    console.log(selectedEvent);

    const tableRows = selectedEvent.map((task) => ({
      taskName: task.taskName,
      scheduleStart: new Date(task.scheduleStart).toLocaleString(),
      scheduleEnd: new Date(task.scheduleEnd).toLocaleString(),
      assignedUsers: task.assignedUsers.map((u) => u.fullName).join(", "),
      status :task?.status
    }));

    autoTable(doc, {
      startY: 32,
      columns: tableColumn,
      body: tableRows,
      theme: "grid",
      headStyles: {
        fillColor: [230, 240, 255], // light blue background
        textColor: [30, 30, 30], // dark gray text
        fontSize: 11,
        fontStyle: "bold",
        halign: "center",
        lineWidth: 0.3,
        lineColor: [200, 200, 200], // subtle gray border
      },
      bodyStyles: {
        fontSize: 10,
        textColor: [40, 40, 40], // dark gray text
        cellPadding: 5,
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250], // very light gray for alternate rows
      },
      styles: {
        lineColor: [220, 220, 220],
        lineWidth: 0.2,
        valign: "middle",
      },
      margin: { left: 14, right: 14 }, // clean page margins
    });

    // ===== FOOTER =====
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text("Auto-generated Task Report", 14, pageHeight - 10);

    // ===== SAVE PDF =====
    doc.save(`Tasks_${name}.pdf`);
  };

  return (
    <Tooltip title="Download Tasks PDF" arrow>
      <IconButton
        onClick={downloadPDF}
        sx={{
          bgcolor: "#2563eb", // blue
          color: "white",
          "&:hover": {
            bgcolor: "#1d4ed8",
          },
          borderRadius: 2,
          p: 1.5,
        }}
      >
        <Download fontSize="medium" />
      </IconButton>
    </Tooltip>
  );
}
