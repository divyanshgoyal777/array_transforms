const filter = function (operation, array) {
    const result = [];

    for (const element of array) {
        if (operation(element)) result.push(element);
    }

    return result;
};

const transform = function (operation, array) {
    const result = [];

    for (const element of array) {
        result.push(operation(element));
    }

    return result;
};

const reduce = function (operation, array, initialValue) {
    let result = initialValue;

    for (const element of array) {
        result = operation(result, element);
    }

    return result;
};

const isOdd = function (number) {
    return number % 2 !== 0;
};

const selectOdds = function (number) {
    return filter(isOdd, number);
};

const isStudentAbove30 = function (student) {
    return student.score > 30;
};

const selectStudentsAbove30 = function (student) {
    return filter(isStudentAbove30, student);
};

const isStringLongerThanFive = function (string) {
    return string.length > 5;
};

const selectLongStrings = function (string) {
    return filter(isStringLongerThanFive, string);
};

const isElementEqualToZero = function (array) {
    return array[0] === 0;
};

const selectArraysStartingWithZero = function (array) {
    return filter(isElementEqualToZero, array);
};

const isDistanceAtLeast5 = function (point) {
    return Math.abs(point[0] - point[1]) >= 5;
};

const selectDistantPoints = function (point) {
    return filter(isDistanceAtLeast5, point);
};

const divideByTwo = function (number) {
    return number / 2;
};

const halveNumbers = function (number) {
    return transform(divideByTwo, number);
};

const getReverseArray = function (array) {
    return array.toReversed();
};

const reverseArrays = function (array) {
    return transform(getReverseArray, array);
};

const getSquareRoot = function (number) {
    return Math.sqrt(number);
};

const calculateSquareRoots = function (number) {
    return transform(getSquareRoot, number);
};

const getUpperCase = function (string) {
    return string.toUpperCase();
};

const convertToUppercase = function (string) {
    return transform(getUpperCase, string);
};

const calculateProduct = function (numbers) {
    return reduce(getProduct, numbers, 1);
};

const getProduct = function (num1, num2) {
    return num1 * num2;
};

const addBonus = function ({ name, score }) {
    return { name, score: score + 10 };
};

const addBonusMarks = function (students) {
    return transform(addBonus, students);
};

const add = function (result, number) {
    return result + number;
};

const getLargestSum = function (a, b) {
    const sumA = reduce(add, a, 0);
    const sumB = reduce(add, b, 0);
    return sumA > sumB ? a : b;
};

const findArrayWithLargestSum = function (arrays) {
    return reduce(getLargestSum, arrays, []);
};

const getLongerString = function (str1, str2) {
    return str1.length > str2.length ? str1 : str2;
};

const findLongestString = function (string) {
    return reduce(getLongerString, string, "");
};

const getTopScorer = function (student, result) {
    return student.score > result.score ? student : result;
};

const findTopScorer = function (students) {
    return reduce(getTopScorer, students, students[0]);
};

const joinStrings = function (str1, str2) {
    return str1 + str2 + " ";
};

const joinWithSpaces = function (strings) {
    return reduce(joinStrings, strings, "").trim();
};

module.exports = {
    filter,
    transform,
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