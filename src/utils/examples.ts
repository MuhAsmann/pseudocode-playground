export interface CodeExample {
  name: string;
  pseudocode: string;
  javascript: string;
}

export const examples: CodeExample[] = [
  {
    name: "Hello World",
    pseudocode: `PRINT "Hello, World!"
PRINT "Welcome to LogicLab Playground"`,
    javascript: `console.log("Hello, World!");
console.log("Welcome to LogicLab Playground");`
  },
  {
    name: "If Condition",
    pseudocode: `a = 10
IF a > 5 THEN
  PRINT "a is greater than 5"
ELSE
  PRINT "a is 5 or less"
ENDIF

b = 3
IF b < 5 THEN
  PRINT "b is less than 5"
ENDIF`,
    javascript: `const a = 10;
if (a > 5) {
  console.log("a is greater than 5");
} else {
  console.log("a is 5 or less");
}

const b = 3;
if (b < 5) {
  console.log("b is less than 5");
}`
  },
  {
    name: "For Loop",
    pseudocode: `PRINT "Counting from 1 to 5:"
FOR i = 1 TO 5
  PRINT i
ENDLOOP

PRINT "Multiplication table of 3:"
FOR j = 1 TO 10
  result = 3 * j
  PRINT result
ENDLOOP`,
    javascript: `console.log("Counting from 1 to 5:");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

console.log("Multiplication table of 3:");
for (let j = 1; j <= 10; j++) {
  const result = 3 * j;
  console.log(result);
}`
  },
  {
    name: "While Loop",
    pseudocode: `count = 0
WHILE count < 5
  PRINT count
  count = count + 1
ENDLOOP

PRINT "Done!"`,
    javascript: `let count = 0;
while (count < 5) {
  console.log(count);
  count = count + 1;
}

console.log("Done!");`
  },
  {
    name: "Array Sum",
    pseudocode: `sum = 0
FOR num = 1 TO 10
  sum = sum + num
ENDLOOP

PRINT "Sum of 1 to 10:"
PRINT sum`,
    javascript: `let sum = 0;
for (let num = 1; num <= 10; num++) {
  sum = sum + num;
}

console.log("Sum of 1 to 10:");
console.log(sum);`
  },
  {
    name: "Fibonacci Sequence",
    pseudocode: `a = 0
b = 1

PRINT "First 10 Fibonacci numbers:"
PRINT a
PRINT b

FOR i = 1 TO 8
  next = a + b
  PRINT next
  a = b
  b = next
ENDLOOP`,
    javascript: `let a = 0;
let b = 1;

console.log("First 10 Fibonacci numbers:");
console.log(a);
console.log(b);

for (let i = 1; i <= 8; i++) {
  const next = a + b;
  console.log(next);
  a = b;
  b = next;
}`
  },
  {
    name: "Even or Odd",
    pseudocode: `FOR num = 1 TO 10
  remainder = num % 2
  IF remainder == 0 THEN
    PRINT "Even"
  ELSE
    PRINT "Odd"
  ENDIF
ENDLOOP`,
    javascript: `for (let num = 1; num <= 10; num++) {
  const remainder = num % 2;
  if (remainder === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}`
  },
  {
    name: "Factorial",
    pseudocode: `n = 5
factorial = 1

FOR i = 1 TO n
  factorial = factorial * i
ENDLOOP

PRINT "Factorial of 5:"
PRINT factorial`,
    javascript: `const n = 5;
let factorial = 1;

for (let i = 1; i <= n; i++) {
  factorial = factorial * i;
}

console.log("Factorial of 5:");
console.log(factorial);`
  }
];
