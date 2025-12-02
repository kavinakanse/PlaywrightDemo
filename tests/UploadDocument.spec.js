const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');

//js is asyncronise so to execute promises there are 2 ways as above

// const workbook = new ExcelJs.Workbook();
// workbook.xlsx.readFile("C:/New folder/Playwright Doc/download.xlsx").then(function(){
// const worksheet = workbook.getWorksheet('Sheet1')
// worksheet.eachRow((row, rowNumber)=>{
//     row.eachCell((cell,colNumber)=>{
//         console.log(cell.value);
//     })
// })
// })


async function writeExcelTest(searchText, replaceText, change, filePath){
    
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet = workbook.getWorksheet('Sheet1')
const output = await readExcel(worksheet, searchText);
const cell = worksheet.getCell(output.row,output.col+change.colChange);
cell.value = replaceText;
await workbook.xlsx.writeFile(filePath);
}

function readExcel(worksheet, searchText){
    let output ={
        row :-1,
        col : -1

    }
    worksheet.eachRow((row, rowNumber)=>{
    row.eachCell((cell,colNumber)=>{
        // console.log(cell.value);
        if(cell.value === searchText){
            output.row = rowNumber;
            output.col = colNumber;
        }

    })
})
    return output;
}
// writeExcelTest('Mango',"355",{rowChange:0, colChange:2}, "C:/New folder/Playwright Doc/download.xlsx");

test("Upload Document excel validation", async({page})=>{
    const text = 'Mango';
    const price = '355';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole("button",{name:'Download'}).click();
    const download = await downloadPromise;
    await page.pause();
    const filePath = "C:/Users/KavinaKanse/Downloads/download.xlsx";
    download.saveAs(filePath)
    writeExcelTest(text, price ,{rowChange:0, colChange:2}, filePath);
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(filePath);
    const desiredRow = await page.getByRole('row').filter({ has: page.getByText(text) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(price);

})