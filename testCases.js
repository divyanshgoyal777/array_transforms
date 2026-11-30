const { test } = require("./test.js");
const { selectOdds } = require("./index.js");

const testSelectOdds = function () {
    test("Positive numbers", selectOdds, [1, 2, 3, 4], [1, 3]);
    test("Negative numbers", selectOdds, [-1, -2, -3, -4], [-1, -3]);
    test("Both positive and negative numbers", selectOdds, [-1, 1, -2, 2, -3, 3, -4, 4], [-1, 1, -3, 3]);
    test("Zeros", selectOdds, [0, 0, 0, 0], []);
    test("Empty array", selectOdds, [], []);
};

testSelectOdds();