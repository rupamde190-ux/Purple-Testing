import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

const EXCEL_FILE = path.join(
    'C:/Work/User Manual/purpl git/pr-data.csv','TEST DATA'); 

export function readTable<T = any>(
    sheetName: string,
    headerRow: number
): T[] {
    if (!fs.existsSync(EXCEL_FILE)) {
        throw new Error(`Excel file not found: ${EXCEL_FILE}`);
    }

    const workbook = XLSX.readFile(EXCEL_FILE);
    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
        throw new Error(`Sheet "${sheetName}" not found.`);
    }

    return XLSX.utils.sheet_to_json<T>(sheet, {
        range: headerRow - 1,
        defval: '',
        blankrows: false
    });
}

/**
 * Reads a CSV file into an array of row objects keyed by the header row.
 * All values are returned as strings. The file name is resolved against
 * an absolute path, the Playwright project folder, or its parent folder.
 */
export function readCsv<T = Record<string, string>>(fileName: string): T[] {
    const candidates = path.isAbsolute(fileName)
        ? [fileName]
        : [
              path.resolve(process.cwd(), fileName),
              path.resolve(__dirname, '..', fileName),
              path.resolve(__dirname, '..', '..', fileName),
          ];

    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
        throw new Error(`CSV file not found. Looked in:\n${candidates.join('\n')}`);
    }

    const workbook = XLSX.read(fs.readFileSync(filePath, 'utf8'), { type: 'string', raw: true });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    return XLSX.utils.sheet_to_json<T>(sheet, {
        defval: '',
        blankrows: false,
        raw: false,
    });
}

export function toBool(value: any): boolean {
    if (typeof value === 'boolean') {
        return value;
    }

    return ['true', 'yes', '1', 'y'].includes(
        String(value).trim().toLowerCase()
    );
}