
import * as path from 'path';
import * as XLSX from 'xlsx';

// Path to the master execution summary Excel file
const masterFilePath = path.join(process.cwd(), 'Test-Data', 'Master_Execution_Summary.xlsx');

// Stores all test data by sheet and test case ID
const testData: Record<string, Record<string, any>> = {};
// Stores test case IDs grouped by Execution Flow Type or Functionality
const groupedTestCaseIds: Record<string, string[]> = {};

// Reads the master summary file and returns a Map of Data Sheet Name to Project
function getSheetProjectMap(filePath: string): Map<string, string> {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows: any[] = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  const map = new Map<string, string>();
  rows.forEach(row => {
    if (row['Status'] === 1) {
      map.set(row['Data Sheet Name'], row['Project']);
    }
  });
  return map;
}


async function readAllExcelData() {
  const sheetProjectMap = getSheetProjectMap(masterFilePath);
  for (const [sheetName, project] of sheetProjectMap.entries()) {
    const filePath = path.join(process.cwd(), 'Test-Data', project, `${sheetName}.xlsx`);
    console.log('Reading file:', filePath);
    const workbook = XLSX.readFile(filePath);
    for (const sheet of workbook.SheetNames) {
      const rows: any[] = XLSX.utils.sheet_to_json(workbook.Sheets[sheet], { defval: '' });
      // Group test case IDs by Execution Flow Type or Functionality for 'Final summary'
      if (sheet === 'Final summary') {
        rows.forEach(row => {
          if (row['Status'] === 1) {
            const groupKey = row['Execution Flow Type'] === 'Validation'
              ? row['Functionality']
              : row['Execution Flow Type'];
            if (groupKey) {
              if (!groupedTestCaseIds[groupKey]) groupedTestCaseIds[groupKey] = [];
              groupedTestCaseIds[groupKey].push(row['Test Case ID']);
            }
          }
        });
      }
      // Store all test data by sheet and test case ID
      if (!testData[sheet]) testData[sheet] = {};
      rows.forEach(row => {
        const testCaseId = String(row['Test Case ID'] || '').trim();
        if (testCaseId) {
          testData[sheet][testCaseId] = { ...row };
        }
      });
    }
  }
  process.env.TEST_DATA = JSON.stringify(testData);
  //console.log('Test data are :', testData);
  process.env.TEST_IDs = JSON.stringify(groupedTestCaseIds);
  console.log('Test case IDs grouped successfully:', groupedTestCaseIds);
}



// Playwright globalSetup export
const globalSetup = async () => {
  await readAllExcelData();
};

export default globalSetup;