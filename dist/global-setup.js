"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const path = __importStar(require("path"));
const XLSX = __importStar(require("xlsx"));
const masterFilePath = path.join(process.cwd(), 'Test-Data', 'Master_Execution_Summary.xlsx');
const testData = {};
function readMasterFile(filePath) {
    const masterWorkbook = XLSX.readFile(filePath);
    const masterSheetName = masterWorkbook.SheetNames[0];
    const masterSheet = masterWorkbook.Sheets[masterSheetName];
    const masterData = XLSX.utils.sheet_to_json(masterSheet, { defval: '' });
    const map = new Map();
    masterData.forEach((row) => {
        if (row['Status'] === 1) {
            map.set(row['Data Sheet Name'], row['Project']);
        }
    });
    return map;
}
function readAllExcelData() {
    return __awaiter(this, void 0, void 0, function* () {
        for (const [key, value] of readMasterFile(masterFilePath).entries()) {
            const FilePath = path.join(process.cwd(), 'Test-Data/' + value, `${key}.xlsx`);
            const workbook = XLSX.readFile(FilePath);
            const sheetsName = workbook.SheetNames;
            sheetsName.forEach((sheetName) => {
                const sheet = workbook.Sheets[sheetName];
                const data = XLSX.utils.sheet_to_json(sheet, { defval: '' });
                if (testData[sheetName])
                    testData[sheetName] = {};
                data.forEach((row) => {
                    const testCaseId = String(row['Test Case ID']).trim();
                    if (testCaseId) {
                        testData[sheetName][testCaseId] = Object.assign({}, row);
                    }
                });
            });
        }
        process.env.TEST_DATA = JSON.stringify(testData);
        console.log('Test data loaded successfully:', testData);
    });
}
// Export Playwright globalSetup as default
const globalSetup = () => __awaiter(void 0, void 0, void 0, function* () {
    yield readAllExcelData();
});
exports.default = globalSetup;
