import { toGetPrimeNumber, filterProducts } from './tests';

// Test : 1
const TestCases = [
  {
    input: 3,
    outPut: 5,
  },
  {
    input: 4,
    outPut: 7,
  },
  {
    input: 10001,
    outPut: 20003,
  },
];

const testCasesOne = () => {
  TestCases.forEach((testcase, index) => {
    const result = toGetPrimeNumber(testcase.input);
    const passed = result === testcase.outPut;
    console.log(`Testcase Number ${index + 1}: ${passed ? 'PASS' : 'FAIL'}\n`);
    console.log('Expected Output:', testcase.outPut);
    console.log('Gotted Output:', result);
  });
};
testCasesOne();

// Test : 5
const testcases = [
  {
    input: [
      { name: 'Laptop', price: 60000 },
      { name: 'Mouse', price: 800 },
      { name: 'Monitor', price: 12000 },
    ],
    outPut: [{ name: 'Laptop', price: 60000 }],
  },
  {
    input: [
      { name: 'Laptop', price: 60000 },
      { name: 'Mouse', price: 800 },
      { name: 'Monitor', price: 12000 },
    ],
    outPut: [
      { name: 'Laptop', price: 60000 },
      { name: 'Mouse', price: 800 },
      { name: 'Monitor', price: 12000 },
    ],
  },
  {
    input: [
      { name: 'Laptop', price: 60000 },
      { name: 'Mouse', price: 800 },
      { name: 'Monitor', price: 12000 },
    ],
    outPut: [
      { name: 'Mouse', price: 800 },
      { name: 'Monitor', price: 12000 },
    ],
  },
];

const testCases = () => {
  testcases.forEach((testcase, index) => {
    const result = filterProducts(testcase.input, 'Mo');
    const passed = result === testcase.outPut;
    console.log(`Testcase Number ${index + 1}: ${passed ? 'PASS' : 'FAIL'}\n`);
    console.log('Expected Output:', testcase.outPut);
    console.log('Gotted Output:', result);
  });
};

testCases();
