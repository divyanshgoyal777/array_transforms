const { test } = require("./test.js");
const { selectOdds, findLongestString } = require("./index.js");

const testSelectOdds = function () {
    test("Positive numbers", selectOdds, [1, 2, 3, 4], [1, 3]);
    test("Negative numbers", selectOdds, [-1, -2, -3, -4], [-1, -3]);
    test("Both positive and negative numbers", selectOdds, [-1, 1, -2, 2, -3, 3, -4, 4], [-1, 1, -3, 3]);
    test("Zeros", selectOdds, [0, 0, 0, 0], []);
    test("Empty array", selectOdds, [], []);
};

const testfindLongestString = function () {
    test("Empty array", findLongestString, [], "");
    test("Array with empty string", findLongestString, ["", ""], "");
    test("Array of strings", findLongestString, ["this", "amazing", "assignment", "rocks"], "assignment");
    test("Array of same strings", findLongestString, ["this", "this", "this", "this"], "this");
};

// testSelectOdds();
testfindLongestString();