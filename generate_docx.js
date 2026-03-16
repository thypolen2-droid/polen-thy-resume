const fs = require('fs');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = docx;

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({
                text: "Polen Thy",
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
                text: "Game Developer",
                heading: HeadingLevel.HEADING_2,
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "Phnom Penh 12 | 015895834 | thypolen2@gmail.com | github.com/thypolen2-droid" }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 300 }
            }),

            new Paragraph({
                text: "SUMMARY",
                heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
                text: "Dynamic game developer skilled in gameplay programming and level design. Proven ability to enhance user experience and optimize code for engaging mobile games.",
                spacing: { after: 300 }
            }),

            new Paragraph({
                text: "SKILLS",
                heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
                text: "• Gameplay programming\n• Gameplay mechanics\n• Game design\n• Level design\n• Unreal Engine\n• Code optimization\n• User experience",
                spacing: { after: 300 }
            }),

            new Paragraph({
                text: "EXPERIENCE",
                heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "Game Developer Gendev", bold: true }),
                    new TextRun({ text: " | Phnom Penh - (January 2024 - February 2026)" }),
                ],
            }),
            new Paragraph({ text: "• Developed game mechanics and core gameplay features for multiple mobile games." }),
            new Paragraph({ text: "• Implemented gameplay features to align with player feedback, enhancing overall player satisfaction." }),
            new Paragraph({ text: "• Developed level designs that increased player engagement and provided challenging experiences." }),
            new Paragraph({ text: "• Utilized Unreal Editor for Fortnite to design and develop game environments." }),
            new Paragraph({ text: "• Debugged and optimized code for smoother game performance." }),
            new Paragraph({ text: "• Wrote code to determine the mechanics and gameplay of new software." }),
            new Paragraph({ text: "• Identified and addressed gaming code issues, ensuring functionality met design requirements.", spacing: { after: 300 } }),

            new Paragraph({
                text: "EDUCATION AND TRAINING",
                heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "High School Diploma", bold: true }),
                    new TextRun({ text: "\nUnreal Editor For Fortnite, Phnom Penh" }),
                ],
                spacing: { after: 300 }
            }),

            new Paragraph({
                text: "LANGUAGES",
                heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
                text: "Khmer: Advanced (C1)",
            }),
            new Paragraph({
                text: "English: Intermediate (B1)",
            }),
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Polen_Thy_Resume.docx", buffer);
    console.log("DOCX generated successfully!");
});
