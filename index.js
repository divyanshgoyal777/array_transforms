const perform = function (operation, array) {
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

const performFindMaximum = function (operation, array) {
    let result;
    let maximum = -Infinity;

    for (const element of array) {
        const value = operation(element);

        if (value > maximum) {
            maximum = value;
            result = element;
        }
    }

    return result;
};

const performReduce = function (operation, array, initialValue) {
    let result = initialValue;

    for (const element of array) {
        result = operation(result, element);
    }

    return result;
};

const selectOdds = function (number) {
    return number % 2 !== 0;
};

const selectStudentsAbove30 = function (student) {
    return student.score > 30;
};

const selectLongStrings = function (string) {
    return string.length > 5;
};

const selectArraysStartingWithZero = function (array) {
    return array[0] === 0;
};

const selectDistantPoints = function (point) {
    return Math.abs(point[0] - point[1]) >= 5;
};

const halveNumbers = function (number) {
    return number / 2;
};

const reverseArrays = function (array) {
    return array.toReversed();
};

const calculateSquareRoots = function (number) {
    return Math.sqrt(number);
};

const convertToUppercase = function (string) {
    return string.toUpperCase();
};

const findLongestString = function (string) {
    return string.length;
};

const findTopScorer = function (student) {
    return student.score;
};

const joinWithSpaces = function (strings) {
    let joinedString = "";

    for (let i = 0; i < strings.length; i++) {
        if (i > 0) joinedString += " ";

        joinedString += strings[i];
    }

    return joinedString;
};

const multiply = function (result, number) {
    return result * number;
};

const add = function (result, number) {
    return result + number;
};

const calculateProduct = function (numbers) {
    return performReduce(multiply, numbers, 1);
};

const sum = function (array) {
    return performReduce(add, array, 0);
};

const findArrayWithLargestSum = function (arrays) {
    if (arrays.length === 0) return [];

    return performFindMaximum(sum, arrays);
};

const addBonus = function (student) {
    return { name: student.name, score: student.score + 10 };
};

const addBonusMarks = function (students) {
    return transform(addBonus, students);
};


module.exports = {
    perform,
    transform,
    performFindMaximum,
    multiply,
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