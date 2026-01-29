import {test} from "@playwright/test";

const testExtend = test.extend({
    dashboard: async({ page }, use) => {
        // beforEach
        console.log("Login");

        // use
        await use(page);

        // afterEach
        console.log("Clean data");

    }
})
// để dùng được fixture này thì phải export nó ra
export { testExtend }; // có nghĩa là mỗi lần import thay vì dùng import { test } thì thay bằng import {textExtend}