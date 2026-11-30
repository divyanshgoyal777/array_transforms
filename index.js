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

const joinWithSpaces = function (strings) {
    if (strings.length === 0) return "";

    let joinedString = strings[0];

    for (let i = 1; i < strings.length; i++) {
        joinedString += " " + strings[i];
    }

    return joinedString;
};

const reverseArrays = function (arrays) {
    if (!Array.isArray(arrays)) return [];

    const reversedArray = [];

    for (const row of arrays) {
        reversedArray.push(row.toReversed());
    }

    return reversedArray;
};

const calculateProduct = function (numbers) {
    let product = 1;

    for (const number of numbers) {
        product *= number;
    }

    return product;
};

const selectLongStrings = function (strings) {
    const longStrings = [];

    for (const string of strings) {
        if (string.length > 5) longStrings.push(string);
    }

    return longStrings;
};

const findTopScorer = function (students) {
    if (students.length === 0) return [];

    let topScorer = students[0];

    for (const student of students) {
        if (student.score > topScorer.score) topScorer = student;
    }

    return topScorer;
};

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
};