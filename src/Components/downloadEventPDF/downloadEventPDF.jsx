import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Download } from "@mui/icons-material";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Helper to calculate difference in minutes between two HH:MM times
const getMinutesDifference = (startTime, endTime) => {
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);
    return endH * 60 + endM - (startH * 60 + startM);
};

// Format date as MM/DD/YY
const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const yy = String(d.getFullYear()).slice(-2);
    return `${mm}/${dd}/${yy}`;
};

// DownloadPDFButton component
const DownloadPDFButton = ({ event }) => {
    const handleDownload = () => {
        if (!event) return;

        const doc = new jsPDF();

        // Event name bold on left
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text(event.eventName, 14, 20);

        // Date on the right
        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        const dateText = `Date: ${formatDate(event.date)}`;
        const pageWidth = doc.internal.pageSize.getWidth();
        const textWidth = doc.getTextWidth(dateText);
        doc.text(dateText, pageWidth - 14 - textWidth, 20); // right align

        // Table data
        const tableColumn = ["Description", "Start Time", "End Time", "Minutes", "Remarks"];
        const tableRows = event.subEvents.map((sub) => [
            sub.description,
            sub.startTime,
            sub.endTime,
            getMinutesDifference(sub.startTime, sub.endTime),
            sub.remarks || "",
        ]);

        autoTable(doc, {
            startY: 30,
            head: [tableColumn],
            body: tableRows,
            styles: { fontSize: 10 },
            headStyles: { fillColor: [63, 81, 181], textColor: 255 },
        });

        doc.save(`${event.eventName.replace(/\s/g, "_")}.pdf`);
    };

    return (
        <Tooltip title="Download PDF">
            <IconButton color="primary" onClick={handleDownload}>
                <Download />
            </IconButton>
        </Tooltip>
    );
};

export default DownloadPDFButton;
