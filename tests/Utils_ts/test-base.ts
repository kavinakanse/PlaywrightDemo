import {test as baseTest} from '@playwright/test';

interface TestDataForOrder {
    username:string;
    password:string;
    productName:string;
}
export const CustomTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>({
    testDataForOrder: {
        username: "user@playwright.com",
        password: "John@1234",
        productName: "ZARA COAT 3"
    }
})