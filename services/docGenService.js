import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

export const generateTopicDoc = async (data) => {
    const doc = new Document({
        sections: [
            {
                properties: {},
                children: [
                    new Paragraph({
                        text: data.topic,
                        heading: HeadingLevel.HEADING_1,
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "Definition: ", bold: true }),
                            new TextRun(data.definition),
                        ],
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "\nWhy it's Important: ", bold: true }),
                            new TextRun(data.whyImportant),
                        ],
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "\nTypes: ", bold: true }),
                            new TextRun(data.types.join(", ")),
                        ],
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "\nTime Complexity: ", bold: true }),
                            new TextRun(data.timeComplexity),
                        ],
                    }),
                    new Paragraph({
                        text: "\nExample Code:",
                        heading: HeadingLevel.HEADING_2,
                    }),
                    new Paragraph({
                        text: data.exampleCode,
                        // You can add more formatting if needed
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "\nCommon Mistakes: ", bold: true }),
                            new TextRun(data.commonMistakes.join(", ")),
                        ],
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "\nSummary: ", bold: true }),
                            new TextRun(data.summary),
                        ],
                    }),
                ],
            },
        ],
    });

    return await Packer.toBuffer(doc);
};
