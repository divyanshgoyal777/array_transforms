const selectOdds = function (numbers) {
    const odds = [];

    for (const number of numbers) {
        if (number % 2 !== 0) odds.push(number);
    }

    return odds;
};

const findLongestString = function (strings) {
    let longestString = "";

    for (const string of strings) {
        longestString = longestString.length < string.length ? string : longestString;
    }

    return longestString;
};

const halveNumbers = function (numbers) {
    const halveNums = [];

    for (const number of numbers) {
        halveNums.push(number / 2);
    }

    return halveNums;
};

const selectStudentsAbove30 = function (students) {
    const selectedStudents = [];

    for (const student of students) {
        if (student.score > 30) selectedStudents.push(student);
    }

    return selectedStudents;
};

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


module.exports = {
    selectOdds,
    findLongestString,
    halveNumbers,
    selectStudentsAbove30,
};