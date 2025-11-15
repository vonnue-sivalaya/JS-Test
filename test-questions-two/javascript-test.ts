// 1. find longest chain      ------not completed-------

const numbersArray = [5, 1, 2, 3, 0, 4, 6];

function findLongestChain(arr: number[]) {
  const sortedArray = arr.sort();
  const rufArray = [];
  console.log(sortedArray);
  for (let i = 0; i < arr.length; i++) {
    let current = 0;
    for (let j = i + 1; j < arr.length; j++) {
      if (
        arr[j] === arr[i] + 1 &&
        arr[j] === rufArray[rufArray.length - 1] + 1
      ) {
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

const date1 = '2025-01-02';
const date2 = '2025-01-05';

function checkSameWeek(date1, date2) {
  const dateOne = new Date(date1);
  const dateTwo = new Date(date2);
  const dayOne = dateOne.getDay();
  const dayTwo = dateTwo.getDay();
  console.log(dayOne, dayTwo);
}

// checkSameWeek(date1, date2);

// 4. Flatten Object keys      ------not completed-------

const object = { a: { b: { c: 1 } }, d: 2 };

// function toFlattenObject(object) {
//     Object.entries(object).forEach((key, value) => {
//       console.log(key, value);
//     });
//   const ruf = Array.from(object);
//   console.log(ruf);
// }

// toFlattenObject(object);

// 6. word pattern        ------not completed-------

const pattern = 'abba';
const str = 'dog cat cat dog';

function wordPattern(pattern, word) {
  const patternArray = pattern.split('');
  const wordArray = str.split(' ');
  const orderOne = [];
  const ruf = [];
  let count = 1;
  for (let i = 0; i < patternArray.length; i++) {
    if (i === 0) {
      ruf.push({ word: patternArray[0], count: 1 });
      orderOne.push(count);
      console.log(ruf, 'ruf');
    } else {
      ruf.map((item) => {
        // console.log(item, 'item');
        // console.log(patternArray[i], 'pattern item');
        console.log(ruf, 'ruf');
        if (item.word === patternArray[i]) {
          ruf.push({ word: patternArray[i], count: item.count });
          return;
        } else {
          count = count + 1;
          ruf.push({ word: patternArray[i], count: count });
        }
      });
      console.log(ruf, 'ruf array');
    }

    // const sameWord = ruf.filter((item) => item.word === patternArray[i]);
    // if (sameWord) {
    //   console.log('there is');
    // }
    // console.log(sameWord, 'sameWord');
  }
}

wordPattern(pattern, str);

// 7. Roman to Integer        ------not completed-------

const roman = 'MCMXCIV';

function romanToInteger(roman) {
  const romanArray = [{ I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }];
  let result = 0;
  const romans = roman.split('');
  for (let i = 0; i < romans.length; i++) {
    romanArray.map((item) => {
      console.log(item, 'item');
      console.log(item[romans[i]], 'value');
      if (item[romans[i]] === 'I') {
        result = result - 2;
      } else {
        result = result + item[romans[i]];
      }

      //   if (item[romans[i]] === romans[i]) {
      //     result = result + item[romans[i]];
      //   }
    });
  }
  console.log(result, 'result');
}

// romanToInteger(roman);

//

// ----------------------------
// TestCases
const testCases = [
  {
    input: [5, 1, 2, 3, 0, 4, 6],
    output: [1, 2, 3, 4, 6],
  },
  //   {
  //     input: { a: { b: { c: 1 } }, d: 2 },
  //     output: { 'a.b.c': 1, d: 2 },
  //   },
];

const testCasesFun = () => {
  testCases.forEach((testcase, index) => {
    const result = findLongestChain(testcase.input);
    const passed = JSON.stringify(result) === JSON.stringify(testcase.output);
    console.log(`Testcase Number ${index + 1}: ${passed ? 'PASS' : 'FAIL'}\n`);
    console.log('Expected Output:', testcase.output);
    console.log('Gotted Output:', result);
  });
};

// testCasesFun();
