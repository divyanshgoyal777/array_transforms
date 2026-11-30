const { test } = require("./test");

const selectOdds = function (numbers) {
    const odds = [];

    for (const number of numbers) {
        if (number % 2 !== 0) odds.push(number);
    }

    return odds;
};

test("positive numbers", selectOdds, [1, 2, 3, 4], [1, 3]);
test("Negative numbers", selectOdds, [-1, -2, -3, -4], [-1, -3]);
test("Zeros", selectOdds, [0, 0, 0, 0], []);
test("Empty array", selectOdds, [], []);

const findLongestString = function (strings) { };

const halveNumbers = function (numbers) { };

const selectStudentsAbove30 = function (students) { };

const joinWithSpaces = function (strings) { };

const reverseArrays = function (arrays) { };

const calculateProduct = function (numbers) { };

const selectLongStrings = function (strings) { };

const findTopScorer = function (students) { };

const calculateSquareRoots = function (numbers) { };

const selectArraysStartingWithZero = function (arrays) { };

const findArrayWithLargestSum = function (arrays) { };

const convertToUppercase = function (strings) { };

const selectDistantPoints = function (points) { };

const addBonusMarks = function (students) { };