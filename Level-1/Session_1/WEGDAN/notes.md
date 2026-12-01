
# Session 01 — JavaScript Fundamentals

## 0. JavaScript Overview

- **High-Level:** Automatic memory management.
- **Dynamic Typing:** Variable can hold different data types.
- **Single-Threaded:** JS code runs on one main thread.
- **Event-Driven:** Responds to events and callbacks.
- **Node.js:** Runtime for JS outside the browser.
- **V8:** JavaScript execution engine.

## 1. Values & Variables

- **Value:** Actual data.
- **Variable:** Named binding used to access data.

### var vs let vs const

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Re-declaration | Yes | No | No |
| Re-assignment | Yes | Yes | No |
| Hoisting | Yes | Yes | Yes |
| TDZ | No | Yes | Yes |
| Access before declaration | undefined | Error | Error |
| Initializer required | No | No | Yes |

### 1.1 Scope

Where a variable can be accessed.

```js
if (true) {
    var x = 10;
    let y = 20;
}
console.log(x); // 10
console.log(y); // ReferenceError
```

- Inner scope can access outer variables.
- Outer scope cannot access inner local variables.
- var ignores if/for blocks, but not functions.

### 1.2 Re-declaration & Re-assignment

- **Re-declaration:** Define the same name again.
- **Re-assignment:** Change an existing variable.

```js
let x = 10;
x = 20;     // Re-assignment: Valid
let x = 30; // Re-declaration: SyntaxError
```

### 1.3 Shadowing

Same variable name in different scopes.

```js
let x = 10;
if (true) {
    let x = 20;
    console.log(x); // 20
}
console.log(x); // 10
```

- With let → New independent variable.
- Without let → Update the existing variable.

### 1.4 const & Mutation

const prevents re-assignment, not mutation.

```js
const user = { age: 20 };
user.age = 25;      // Valid
user = { age: 30 }; // TypeError
```

Same rule applies to arrays.

### 1.5 Hoisting & TDZ

- **Hoisting:** Preparing declarations before execution.
- **TDZ:** الفترة من بداية النطاق لحد تهيئة المتغير.

```js
console.log(x); // undefined
var x = 10;
```

```js
console.log(y); // ReferenceError (TDZ)
let y = 20;
```

Same TDZ rule applies to const.

**Important Tricks:**

- `let x;` → initialized with undefined.
- `const x;` → SyntaxError.
- Inner variable shadows outer variable even during TDZ.

```js
let x = 10;
if (true) {
    console.log(x); // ReferenceError
    let x = 20;
}
```

### 1.6 Common Errors

| Error | Cause |
|---|---|
| SyntaxError | Duplicate let/const declaration |
| ReferenceError | Invalid scope or TDZ |
| TypeError | Re-assigning const |

- Duplicate declaration error → No code executes.
- Runtime error → Previous statements execute normally.

### Best Practices

- Use const by default.
- Use let when values need to change.
- Avoid var.
- Trace every console.log before an error.



## 2. Data Types

- **Primitive:** Number, String, Boolean, Undefined,
  Null, BigInt, Symbol.
- **Non-Primitive:** Objects, Arrays.
- **typeof:** Returns the type of a value.

### Important Tricks

| Expression | Output |
|---|---|
| typeof 10 | "number" |
| typeof 3.14 | "number" |
| typeof "10" | "string" |
| typeof null | "object" (historical bug) |
| typeof [] | "object" |

- Integers and decimals are both Number.
- Use Array.isArray() to check for arrays.

### undefined vs null

- **undefined:** قيمة غير محددة.
  - Variable without a value.
  - Missing object property.
  - Function without return.
- **null:** غياب القيمة بشكل مقصود.

## 3. Type Conversion & Coercion

- **Conversion (Explicit):** أنا اللي بطلب التحويل.
- **Coercion (Implicit):** JavaScript بتحول تلقائيًا.

### Explicit Conversion

```js
Number("10");  // 10
String(10);    // "10"
Boolean(1);    // true
Boolean(0);    // false
Number("abc"); // NaN (Not a Number)
```

### Implicit Coercion

- (+) with String → Concatenation.
- (-, *, /, %) → Attempt numeric conversion.

```js
"5" + 2;     // "52"
"5" - 2;     // 3
"5" * 2;     // 10
"5" / 2;     // 2.5
"5" + 2 + 3; // "523"
2 + 3 + "5"; // "55"
```

> عمليات الجمع المتتالية بتتنفذ من الشمال لليمين.

### Equality Operators

- **== (Loose):** Allows type coercion.
- **=== (Strict):** No type coercion.

```js
10 == "10";         // true
10 === "10";        // false
null == undefined;  // true
null === undefined; // false
```

**Best Practice:** Use === by default.



## 7. Strings & String Methods

```js
let str = "JavaScript";

str.charAt(4);        // "S"
str.charCodeAt(4);    // 83 (Character code)
str.concat(" JS");   // "JavaScript JS"
str.includes("Java");// true
str.indexOf("a");    // 1 (First occurrence)
str.lastIndexOf("a");// 3 (Last occurrence)

str.toUpperCase();   // "JAVASCRIPT"
str.toLowerCase();   // "javascript"

str.substring(0,4);  // "Java"
str.slice(-6);       // "Script"
"A B".split(" ");    // ["A","B"]

"  Hi  ".trim();     // "Hi"
"123".padStart(5,"0");// "00123"
"123".padEnd(5,"0");  // "12300"

"aaa".replace("a","b");    // "baa"
"aaa".replaceAll("a","b"); // "bbb"
```

### Important Tricks

- Index starts from 0.
- indexOf → -1 if not found.
- substring & slice → End excluded.
- slice supports negative indices.
- trim removes outer spaces only.
- trimStart / trimEnd → Remove spaces from one side.
- Padding length = Final string length.
- Strings are immutable (methods return new values).

```js
let x = "hello";
x.toUpperCase();     // x remains "hello"
x = x.toUpperCase(); // x becomes "HELLO"
```

## 8. Template Literals

Use backticks for interpolation and multi-line strings.

```js
let name = "Ahmed";
`Hello ${name}`;    // "Hello Ahmed"
`Total: ${10 * 3}`; // "Total: 30"
```


## 9. Functions & Arrow Functions

Functions are reusable blocks of code.

```js
// Regular Function
function add(a,b) {
    return a+b;
}

// Arrow Function (alternative)
const add = (a,b) => a+b;
```

### Arrow Function Tricks

```js
() => 10;              // No parameters
x => x*2;              // One parameter
(a,b) => a+b;          // Implicit return
(a,b) => {return a+b}; // Explicit return
(a,b) => {a+b};        // undefined
```

- Without {} → Automatic return.
- With {} → Must write return to return a value.

### Constructor & this

```js
function Person(name) {
    this.name = name;
}
const p = new Person("Ali");
p.name; // "Ali"
```

- new → Creates an object.
- this → Refers to the new object here.

### Regular vs Arrow

| Feature | Regular Declaration | Arrow (const) |
|---|---|---|
| Implicit return | No | Yes |
| Own this | Yes | No |
| Supports new | Yes | No |
| Call before declaration | Yes | No |



## 10. Arrays & Objects

### Arrays
Ordered collection, accessed by index.

```js
const arr = [10,20,30];
arr[0];       // 10
arr[5];       // undefined
arr.length;   // 3
arr.push(40); // Add last
arr.pop();    // Remove last
arr.unshift(5); // Add first
arr.shift();    // Remove first
```

### Objects
Store key-value pairs.

```js
const user = {name:"Ali", age:20};

user.name;    // Dot notation
user["name"]; // Bracket notation
user.age = 21; // Update
user.id = 1;   // Add
delete user.age; // Delete
```

- Missing index/property → undefined.
- Arrays can contain different data types.
- Use brackets for dynamic keys: user[key].
- const allows mutation, not reassignment.

## 11. Loops

```js
for(let i=0; i<5; i++){
    console.log(i);
}

let i=0;
while(i<5){
    console.log(i++);
}
```

- Output: 0 1 2 3 4.
- let → Block scope.
- var → Function scope.

## 12. Comments

```js
// Single-line
/* Multi-line */
```
