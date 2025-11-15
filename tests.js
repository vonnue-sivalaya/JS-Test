"use strict";
// 1. 10,001st prime number. -------Completed--------
Object.defineProperty(exports, "__esModule", { value: true });
exports.toGetPrimeNumber = toGetPrimeNumber;
exports.groupAnagrams = groupAnagrams;
exports.filterProducts = filterProducts;
exports.frequencySort = frequencySort;
exports.displayNotifications = displayNotifications;
function toGetPrimeNumber(x) {
    var number = 0;
    if (x % 2 === 0) {
        number = x * 2;
    }
    else {
        number = x * 2 + 1;
    }
    var primeNumbers = [2];
    for (var i = 2; i <= number; i++) {
        if (i % 2 !== 0) {
            primeNumbers.push(i);
        }
    }
    return primeNumbers[primeNumbers.length - 1];
}
// toGetPrimeNumber(10001);
// 2. function to group words by Anagram type.
var wordsList = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
function groupAnagrams(words) {
    var anagramsList = [];
    var count = 0;
    words.map(function (word) {
        var sortedWord = word.split('').sort().join('');
        var wordAnagram = [];
        for (var j = 0; j < words.length; j++) {
            if (words[j].split('').sort().join('') === sortedWord) {
                wordAnagram.push(words[j]);
            }
        }
        // console.log(wordAnagram);
        // console.log(anagramsList.length, 'length');
        // if (anagramsList.length === 0) {
        anagramsList.push(wordAnagram);
        // }
        // console.log(anagramsList, 'anagramList');
        // for (let i = 0; i < anagramsList.length; i++) {
        //   // console.log(wordAnagram);
        //   // if (anagramsList[i] === wordAnagram) return;
        //   console.log(anagramsList[i].join(','), '----------');
        //   console.log(wordAnagram.join(','), '----------');
        //   const ruf = anagramsList[i].join(',');
        //   if (ruf !== '' && ruf !== wordAnagram.join(',')) {
        //     console.log(wordAnagram);
        //     anagramsList.push(wordAnagram);
        //   }
        // }
    });
    console.log(anagramsList);
    //   const dup = new Set(anagramsList);
    //   console.log(dup);
}
// groupAnagrams(wordsList);
// 5. Search-text. -------Completed--------
var searchArray = [
    { name: 'Laptop', price: 60000 },
    { name: 'Mouse', price: 800 },
    { name: 'Monitor', price: 12000 },
];
var searchText = 'Mo';
function filterProducts(arr, searchText) {
    return arr.filter(function (item) {
        return item.name.toUpperCase().includes(searchText.toUpperCase());
    });
}
// filterProducts(searchArray, searchText);
// 4. Frequency Sorting.-------not completed---------
var numbersArray = [4, 5, 6, 5, 4, 3, 4];
function frequencySort(arr) {
    var ruf = [];
    var numArr = [];
    var count = 1;
    for (var i = 0; i < arr.length; i++) {
        // numArr = numArr + String(arr[i]);
        // if (numArr.includes(String(arr[i]))) return arr[i];
        for (var j = i + 1; j < arr.length; j++) {
            //   console.log(arr[i], arr[j], 'pairs');
            if (arr[i] === arr[j]) {
                if (numArr.length == 0) {
                    numArr.push(arr[i]);
                }
                else if (numArr.length > 0) {
                    //   if (numArr.includes(arr[j])) {
                    //     console.log(arr[j], 'here----------');
                    //   }
                }
                console.log(arr[i], arr[j], 'matching pairs');
                ruf.push({ num: arr[i], count: count++ });
            }
        }
        console.log(ruf);
    }
}
// frequencySort(numbersArray);
// 6. Display notification .
var notifications = ['Welcome!', 'Profile updated', 'New message received'];
function displayNotifications(notifications) {
    var count = 0;
    var state = false;
    function showNotification(notification) {
        console.log(notification);
        state = true;
    }
    for (var i = 0; i < notifications.length; i++) {
        var time = i + 1 * 2000;
        console.log(i, i + 1);
        count++;
        if (state === false) {
            setTimeout(showNotification, time, notifications[i]);
        }
    }
}
displayNotifications(notifications);
