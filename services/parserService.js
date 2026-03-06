import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs';

export const parseFileText = async (filePath, mimeType) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);

        if (mimeType === 'application/pdf') {
            const data = await pdf(dataBuffer);
            return data.text;
        } else if (
            mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
            filePath.endsWith('.docx')
        ) {
            const result = await mammoth.extractRawText({ buffer: dataBuffer });
            return result.value;
        } else {
            throw new Error('Unsupported file format. Please upload PDF or DOCX.');
        }
    } catch (error) {
        console.error("File Parsing Error:", error);
        throw error;
    }
};
