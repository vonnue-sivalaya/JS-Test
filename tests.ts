// 1. 10,001st prime number. -------Completed--------

export function toGetPrimeNumber(x: number) {
  let number = 0;
  if (x % 2 === 0) {
    number = x * 2;
  } else {
    number = x * 2 + 1;
  }

  let primeNumbers = [2];
  for (let i = 2; i <= number; i++) {
    if (i % 2 !== 0) {
      primeNumbers.push(i);
    }
  }
  return primeNumbers[primeNumbers.length - 1];
}

// toGetPrimeNumber(10001);

// 2. function to group words by Anagram type.

const wordsList = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];

export function groupAnagrams(words: string[]) {
  let anagramsList: any = [];
  let count = 0;

  words.map((word) => {
    const sortedWord = word.split('').sort().join('');
    let wordAnagram: string[] = [];

    for (let j = 0; j < words.length; j++) {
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

const searchArray = [
  { name: 'Laptop', price: 60000 },
  { name: 'Mouse', price: 800 },
  { name: 'Monitor', price: 12000 },
];
const searchText = 'Mo';

export function filterProducts(arr: any, searchText: string) {
  return arr.filter((item: any) =>
    item.name.toUpperCase().includes(searchText.toUpperCase())
  );
}

// filterProducts(searchArray, searchText);

// 4. Frequency Sorting.-------not completed---------

const numbersArray = [4, 5, 6, 5, 4, 3, 4];

export function frequencySort(arr) {
  let ruf = [];
  let numArr: number[] = [];
  let count = 1;
  for (let i = 0; i < arr.length; i++) {
    // numArr = numArr + String(arr[i]);
    // if (numArr.includes(String(arr[i]))) return arr[i];
    for (let j = i + 1; j < arr.length; j++) {
      //   console.log(arr[i], arr[j], 'pairs');
      if (arr[i] === arr[j]) {
        if (numArr.length == 0) {
          numArr.push(arr[i]);
        } else if (numArr.length > 0) {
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

const notifications = ['Welcome!', 'Profile updated', 'New message received'];

export function displayNotifications(notifications) {
  let count = 0;
  let state = false;
  function showNotification(notification: string) {
    if (notification.trim() !== '') {
      console.log(notification);
      state = true;
    }
  }
  if (state === false) {
    for (let i = 0; i < notifications.length; i++) {
      let time = i + 1 * 2000;
      count++;

      setTimeout(showNotification, time, notifications[i]);
    }
    state = false;
  }
}

displayNotifications(notifications);

// 7. Valid emails -------not completed------

const emailArray = ['test@mail.com', 'abc@', 'ok@gmail.com'];

function validEmail(arr) {
  arr.map((email) => {
    // if(email.includes('@') &&)
  });
}

validEmail(emailArray);
