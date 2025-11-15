// 1. find longest chain      ------not completed-------
var numbersArray = [5, 1, 2, 3, 0, 4, 6];
function findLongestChain(arr) {
    var sortedArray = arr.sort();
    var rufArray = [];
    console.log(sortedArray);
    for (var i = 0; i < arr.length; i++) {
        var current = 0;
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[j] === arr[i] + 1 &&
                arr[j] === rufArray[rufArray.length - 1] + 1) {
                console.log(arr[i], arr[j]);
                rufArray.push(arr[j]);
                current = arr[j];
            }
        }
        console.log(current);
        console.log(rufArray, 'rufArray');
    }
}
// findLongestChain(numbersArray);
// 2. Same week .      -------not completed-------
var date1 = '2025-01-02';
var date2 = '2025-01-05';
function checkSameWeek(date1, date2) {
    var dateOne = new Date(date1);
    var dateTwo = new Date(date2);
    var dayOne = dateOne.getDay();
    var dayTwo = dateTwo.getDay();
    console.log(dayOne, dayTwo);
}
// checkSameWeek(date1, date2);
// 4. Flatten Object keys      ------not completed-------
var object = { a: { b: { c: 1 } }, d: 2 };
// function toFlattenObject(object) {
//     Object.entries(object).forEach((key, value) => {
//       console.log(key, value);
//     });
//   const ruf = Array.from(object);
//   console.log(ruf);
// }
// toFlattenObject(object);
// 6. word pattern        ------not completed-------
var pattern = 'abba';
var str = 'dog cat cat dog';
function wordPattern(pattern, word) {
    var patternArray = pattern.split('');
    var wordArray = str.split(' ');
    var orderOne = [];
    var ruf = [];
    var count = 1;
    var _loop_1 = function (i) {
        if (i === 0) {
            ruf.push({ word: patternArray[0], count: 1 });
            orderOne.push(count);
            console.log(ruf, 'ruf');
        }
        else {
            ruf.map(function (item) {
                // console.log(item, 'item');
                // console.log(patternArray[i], 'pattern item');
                console.log(ruf, 'ruf');
                if (item.word === patternArray[i]) {
                    ruf.push({ word: patternArray[i], count: item.count });
                    return;
                }
                else {
                    count = count + 1;
                    ruf.push({ word: patternArray[i], count: count });
                }
            });
            console.log(ruf, 'ruf array');
        }
    };
    for (var i = 0; i < patternArray.length; i++) {
        _loop_1(i);
    }
}
wordPattern(pattern, str);
// 7. Roman to Integer        ------not completed-------
var roman = 'MCMXCIV';
function romanToInteger(roman) {
    var romanArray = [{ I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }];
    var result = 0;
    var romans = roman.split('');
    var _loop_2 = function (i) {
        romanArray.map(function (item) {
            console.log(item, 'item');
            console.log(item[romans[i]], 'value');
            if (item[romans[i]] === 'I') {
                result = result - 2;
            }
            else {
                result = result + item[romans[i]];
            }
            //   if (item[romans[i]] === romans[i]) {
            //     result = result + item[romans[i]];
            //   }
        });
    };
    for (var i = 0; i < romans.length; i++) {
        _loop_2(i);
    }
    console.log(result, 'result');
}
// romanToInteger(roman);
//
// ----------------------------
// TestCases
var testCases = [
    {
        input: [5, 1, 2, 3, 0, 4, 6],
        output: [1, 2, 3, 4, 6],
    },
    //   {
    //     input: { a: { b: { c: 1 } }, d: 2 },
    //     output: { 'a.b.c': 1, d: 2 },
    //   },
];
var testCasesFun = function () {
    testCases.forEach(function (testcase, index) {
        var result = findLongestChain(testcase.input);
        var passed = JSON.stringify(result) === JSON.stringify(testcase.output);
        console.log("Testcase Number ".concat(index + 1, ": ").concat(passed ? 'PASS' : 'FAIL', "\n"));
        console.log('Expected Output:', testcase.output);
        console.log('Gotted Output:', result);
    });
};
// testCasesFun();
