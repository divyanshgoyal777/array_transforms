const { test } = require("./test.js");
const { selectOdds,
    findLongestString,
    halveNumbers,
    selectStudentsAbove30,
    joinWithSpaces,
    reverseArrays,
    calculateProduct,
    selectLongStrings,
    findTopScorer,
    calculateSquareRoots,
    selectArraysStartingWithZero,
    findArrayWithLargestSum,
    convertToUppercase,
    selectDistantPoints,
    addBonusMarks,
} = require("./index.js");

const printTitle = function (title) {
    console.log("-".repeat(15) + title + "-".repeat(15));
};

const testSelectOdds = function () {
    printTitle("Select odds");
    test("Positive numbers", selectOdds, [1, 2, 3, 4], [1, 3]);
    test("Negative numbers", selectOdds, [-1, -2, -3, -4], [-1, -3]);
    test("Both positive and negative numbers", selectOdds, [-1, 1, -2, 2, -3, 3, -4, 4], [-1, 1, -3, 3]);
    test("Zeros", selectOdds, [0, 0, 0, 0], []);
    test("Empty array", selectOdds, [], []);
};

const testFindLongestString = function () {
    printTitle("Find longest string");
    test("Empty array", findLongestString, [], "");
    test("Array with empty string", findLongestString, ["", ""], "");
    test("Array of strings", findLongestString, ["this", "amazing", "assignment", "rocks"], "assignment");
    test("Array of same strings", findLongestString, ["this", "this", "this", "this"], "this");
};

const testHalveNumbers = function () {
    printTitle("Halve Numbers");
    test("Empty array", halveNumbers, [], []);
    test("Zeroes", halveNumbers, [0, 0, 0], [0, 0, 0]);
    test("Positive Numbers", halveNumbers, [10, 20, 31], [5, 10, 15.5]);
    test("Negative Numbers", halveNumbers, [-10, -20, -31], [-5, -10, -15.5]);
    test("Both positive and negative numbers", halveNumbers, [10, -10, -20, 20, -34, 31], [5, -5, -10, 10, -17, 15.5]);
    test("Decimals Numbers", halveNumbers, [10.5, -10.5], [5.25, -5.25]);
};

const testSelectStudentsAbove30 = function () {
    printTitle("Select Student above 30");
    test("Empty array", selectStudentsAbove30, [], []);
    test("All greater than 30", selectStudentsAbove30,
        [{ name: "A", score: 35 }, { name: "B", score: 40 }],
        [{ name: "A", score: 35 }, { name: "B", score: 40 }]);
    test("All less than 30", selectStudentsAbove30, [{ name: "A", score: 5 }, { name: "A", score: 5 }], []);
    test("Mix one", selectStudentsAbove30,
        [{ name: "A", score: 15 }, { name: "B", score: 30 }, { name: "C", score: 100 }],
        [{ name: "C", score: 100 }]);
};

const testJoinWithSpaces = function () {
    printTitle("Join with spaces");
    test("Empty array", joinWithSpaces, [], "");
    test("Array of strings", joinWithSpaces, ["This", "is", "cool"], "This is cool");
    test("Array of strings with spaces", joinWithSpaces, ["This", " ", "is", "cool", " "], "This   is cool");
};

const testReverseArrays = function () {
    printTitle("Reverse Arrays");
    test("Empty array", reverseArrays, [], []);
    test("Nested array", reverseArrays, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[3, 2, 1], [6, 5, 4], [9, 8, 7]]);
};

const testCalculateProduct = function () {
    printTitle("Calculate Product");
    test("Empty array", calculateProduct, [], 1);
    test("Zeros", calculateProduct, [0, 0, 0], 0);
    test("Positive numbers", calculateProduct, [1, 2, 3, 6], 36);
    test("Negative numbers", calculateProduct, [-1, -2, -3, -6, -7], -252);
};

const testSelectLongStrings = function () {
    printTitle("Select long strings");
    test("Empty array", selectLongStrings, [], []);
    test("Contain strings longer than 5", selectLongStrings, ["impossible", "possible", "no"], ["impossible", "possible"]);
    test("Not contain strings longer than 5", selectLongStrings, ["imp", "pos", "no"], []);
};

const testFindTopScorer = function () {
    printTitle("Find top scorer");
    test("Empty array", findTopScorer, [], undefined);
    test("Students", findTopScorer, [{ name: "A", score: 10 }, { name: "B", score: 30 }, { name: "C", score: 15 }], { name: "B", score: 30 });
};

const testCalculateSquareRoots = function () {
    printTitle("Calculating square roots");
    test("Empty array", calculateSquareRoots, [], []);
    test("Arrays", calculateSquareRoots, [1, 4, 9, 16], [1, 2, 3, 4]);
};

const testSelectArraysStartingWithZero = function () {
    printTitle("Select arrays starting with zero");
    test("Empty array", selectArraysStartingWithZero, [], []);
    test("Array", selectArraysStartingWithZero, [[0, 1, 2], [3, 4, 5], [0, 7]], [[0, 1, 2], [0, 7]]);
};

const testFindArrayWithLargestSum = function () {
    printTitle("Find array with largest sum");
    test("Empty array", findArrayWithLargestSum, [], []);
    test("Array", findArrayWithLargestSum,
        [[1, 2], [3, 1], [1, 1, 0]], [3, 1]);
};

const testConvertToUppercase = function () {
    printTitle("Convert to uppercase");
    test("Empty array", convertToUppercase, [], []);
    test("Array with words", convertToUppercase, ["hello", "goodbye"], ["HELLO", "GOODBYE"]);
};

const testSelectDistantPoints = function () {
    printTitle("Select Distant Points");
    test("Empty array", selectDistantPoints, [], []);
    test("Array", selectDistantPoints, [[6, 0], [0, 4], [1, 1], [0, 10]], [[6, 0], [0, 10]]);
};

const testAddBonusMarks = function () {
    printTitle("Add bonus marks");
    test("Empty array", addBonusMarks, [], []);
    test("Array", addBonusMarks,
        [{ name: "A", score: 10 }, { name: "B", score: 20 }],
        [{ name: "A", score: 20 }, { name: "B", score: 30 }]);
};

testSelectOdds();
testSelectStudentsAbove30();
testSelectLongStrings();
testSelectArraysStartingWithZero();
testHalveNumbers();
testReverseArrays();
testCalculateSquareRoots();
testConvertToUppercase();
testCalculateProduct();
testSelectDistantPoints();
testAddBonusMarks();
testFindLongestString();
testFindArrayWithLargestSum();
testFindTopScorer();
testJoinWithSpaces();