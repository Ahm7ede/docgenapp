import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as XLSX from 'xlsx';
import { TEMPLATES } from '../templates';

export const BulkGeneratorService = {
    /**
     * Parses an Excel or CSV file into JSON data
     * @param {string} uri - The file URI from document picker
     */
    parseFile: async (uri) => {
        try {
            const fileBase64 = await FileSystem.readAsStringAsync(uri, {
                encoding: 'base64',
            });
            const workbook = XLSX.read(fileBase64, { type: 'base64' });

            if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
                throw new Error("No sheets found in file. Please ensure it is a valid Excel or CSV file.");
            }

            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];

            if (!worksheet) {
                throw new Error("The selected sheet is empty or invalid.");
            }

            const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 }); // Read as array of arrays first to check headers

            if (!data || data.length < 2) {
                throw new Error("The file is empty or missing data rows.");
            }

            // Convert to objects using the first row as keys
            const headers = data[0];
            const rows = data.slice(1).map(row => {
                const obj = {};
                headers.forEach((header, index) => {
                    obj[header] = row[index];
                });
                return obj;
            });

            return rows;
        } catch (e) {
            console.error("BulkGenerator: Failed to parse file", {
                message: e.message,
                stack: e.stack,
                uri: uri
            });
            throw new Error(`Execution Error: ${e.message}`);
        }
    },

    /**
     * Generates HTML content by replacing placeholders in the notice template
     * @param {Object} rowData - Data from a single row of the Excel file
     */
    generateNoticeHTML: (rowData) => {
        let content = TEMPLATES.notice.content;

        // Map keys from Excel to placeholders
        // We look for [ key ] or [key] format
        const placeholders = [
            'advocate_name', 'advocate_address', 'advocate_contact', 'notice_date',
            'recipient_name', 'recipient_address', 'client_name', 'client_address',
            'loan_date', 'loan_amount', 'cheque_number', 'cheque_date',
            'cheque_amount', 'cheque_bank', 'cheque_branch', 'presenting_bank',
            'presentation_date', 'dishonour_date', 'dishonour_reason', 'cheque_amount_words'
        ];

        placeholders.forEach(key => {
            const value = rowData[key] || `[${key}]`;
            // Handle both [ key ] and [key]
            const regex = new RegExp(`\\[\\s*${key}\\s*\\]`, 'g');
            content = content.replace(regex, value);
        });

        return `
            <html>
                <head>
                    <style>
                        body { font-family: 'Helvetica', 'Arial', sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                        p { margin-bottom: 10px; }
                        h2 { text-align: center; color: #000; }
                        ol { padding-left: 20px; }
                        li { margin-bottom: 8px; }
                        strong { font-weight: bold; }
                    </style>
                </head>
                <body>
                    ${content}
                </body>
            </html>
        `;
    },

    /**
     * Generates a PDF file from HTML and shares it or saves it
     * @param {string} html - The formatted HTML content
     * @param {string} filename - Desired filename
     */
    generatePDF: async (html, filename) => {
        try {
            const { uri } = await Print.printToFileAsync({ html });

            // Move to a better named file if possible (optional but good for UX)
            const pdfUri = `${FileSystem.cacheDirectory}${filename}.pdf`;
            await FileSystem.moveAsync({
                from: uri,
                to: pdfUri
            });

            return pdfUri;
        } catch (e) {
            console.error("Failed to generate PDF", e);
            throw e;
        }
    },

    /**
     * Shares a file using the native share dialog
     */
    shareFile: async (uri) => {
        if (!(await Sharing.isAvailableAsync())) {
            alert("Sharing is not available on this device");
            return;
        }
        await Sharing.shareAsync(uri);
    },

    /**
     * Creates a sample CSV content for the user to download
     */
    getSampleCSV: () => {
        const headers = [
            'advocate_name', 'advocate_address', 'advocate_contact', 'notice_date',
            'recipient_name', 'recipient_address', 'client_name', 'client_address',
            'loan_date', 'loan_amount', 'cheque_number', 'cheque_date',
            'cheque_amount', 'cheque_bank', 'cheque_branch', 'presenting_bank',
            'presentation_date', 'dishonour_date', 'dishonour_reason', 'cheque_amount_words'
        ];
        const sampleRow = [
            'John Doe', '123 Legal St, City', '9876543210', '2026-02-14',
            'Jane Smith', '456 Default Lane, Town', 'ABC Corp', '789 Business Parkway',
            '2025-01-01', '50000', '123456', '2025-12-01',
            '50000', 'State Bank', 'Main Branch', 'City Bank',
            '2025-12-05', '2025-12-10', 'Insufficient Funds', 'Fifty Thousand Only'
        ];

        return headers.join(',') + '\n' + sampleRow.join(',');
    },

    /**
     * Downloads the sample CSV
     */
    downloadTemplate: async () => {
        const csvContent = BulkGeneratorService.getSampleCSV();
        const fileUri = `${FileSystem.documentDirectory}bulk_notice_template.csv`;

        await FileSystem.writeAsStringAsync(fileUri, csvContent, {
            encoding: 'utf8',
        });

        await BulkGeneratorService.shareFile(fileUri);
    }
};
