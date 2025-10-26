
---

## 🟢 **Beginner Level**

### **8. Arrays**

Arrays are one of the most commonly used data structures in JavaScript. They are used to store multiple values in a single variable. An array can store elements of any data type, including numbers, strings, objects, or even other arrays.

---

### 🔹 **1. Creating Arrays**

Arrays are created using square brackets `[]` and can contain elements separated by commas.

#### Syntax:

```javascript
let arrayName = [element1, element2, element3, ...];
```

#### Example:

```javascript
let fruits = ["apple", "banana", "cherry"];
console.log(fruits);  // Prints ["apple", "banana", "cherry"]
```

---

### 🔹 **2. Accessing Array Elements**

You can access array elements using their index, which starts from `0`.

#### Syntax:

```javascript
let element = array[index];
```

#### Example:

```javascript
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);  // Prints "apple"
```

---

### 🔹 **3. Array Methods**

JavaScript arrays come with built-in methods that allow you to modify and manipulate them. Here are some of the most commonly used methods:

#### 1. **push()** - Adds an element to the end of an array.

```javascript
let fruits = ["apple", "banana"];
fruits.push("cherry");
console.log(fruits);  // Prints ["apple", "banana", "cherry"]
```

#### 2. **pop()** - Removes the last element of an array.

```javascript
let fruits = ["apple", "banana", "cherry"];
fruits.pop();
console.log(fruits);  // Prints ["apple", "banana"]
```

#### 3. **shift()** - Removes the first element of an array.

```javascript
let fruits = ["apple", "banana", "cherry"];
fruits.shift();
console.log(fruits);  // Prints ["banana", "cherry"]
```

#### 4. **unshift()** - Adds an element to the beginning of an array.

```javascript
let fruits = ["banana", "cherry"];
fruits.unshift("apple");
console.log(fruits);  // Prints ["apple", "banana", "cherry"]
```

#### 5. **splice()** - Adds or removes elements from a specific position in the array.

```javascript
let fruits = ["apple", "banana", "cherry"];
fruits.splice(1, 1, "orange", "kiwi");  // Removes 1 element at index 1 and adds "orange" and "kiwi"
console.log(fruits);  // Prints ["apple", "orange", "kiwi", "cherry"]
```

#### 6. **slice()** - Returns a shallow copy of a portion of the array.

```javascript
let fruits = ["apple", "banana", "cherry"];
let slicedFruits = fruits.slice(1, 3);  // Extracts elements from index 1 to index 2
console.log(slicedFruits);  // Prints ["banana", "cherry"]
```

---

### 🔹 **4. Looping Through Arrays**

You can loop through arrays using various loops such as `for`, `forEach`, and `map`.

#### Example using `for` loop:

```javascript
let fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

#### Example using `forEach` method:

```javascript
let fruits = ["apple", "banana", "cherry"];
fruits.forEach(function(fruit) {
  console.log(fruit);
});
```

#### Example using `map` method (creates a new array):

```javascript
let fruits = ["apple", "banana", "cherry"];
let upperCaseFruits = fruits.map(function(fruit) {
  return fruit.toUpperCase();
});
console.log(upperCaseFruits);  // Prints ["APPLE", "BANANA", "CHERRY"]
```

---

---

### 🛠️ **Mini Project: "Shopping List"**

### 🧩 Goal:

Create a simple shopping list app that allows users to add, remove, and view items in a shopping list.

### ✅ Files:

#### `index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <title>Shopping List</title>
</head>
<body>
  <h1>Shopping List</h1>
  <ul id="shopping-list"></ul>
  <input type="text" id="item" placeholder="Add an item">
  <button onclick="addItem()">Add Item</button>
  <button onclick="removeItem()">Remove Item</button>

  <script src="shopping-list.js"></script>
</body>
</html>
```

```CSS
body {
  font-family: 'Poppins', sans-serif;
  background-color: #f9fbfd;
  color: #333;
  margin: 0;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

h1 {
  font-weight: 600;
  margin-bottom: 30px;
  color: #2c3e50;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

input[type="text"] {
  padding: 10px;
  font-size: 16px;
  width: 200px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  padding: 10px 16px;
  font-size: 16px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #2980b9;
}

#shopping-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
  width: 300px;
}

#shopping-list li {
  background-color: white;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

```

#### `shopping-list.js`

```javascript
let shoppingList = [];

function addItem() {
  let item = document.getElementById("item").value;
  if (item) {
    shoppingList.push(item);
    updateShoppingList();
    document.getElementById("item").value = "";  // Clear input field
  }
}

function removeItem() {
  shoppingList.pop();  // Removes the last item
  updateShoppingList();
}

function updateShoppingList() {
  let list = document.getElementById("shopping-list");
  list.innerHTML = "";  // Clear current list
  shoppingList.forEach(function(item) {
    let li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}
```

### 🖥 Output:

The user can add items to a shopping list, remove the last item, and view the updated list.

---

### 📌 **Mini Quiz**

**Q1:** What does the `map()` method do on an array?
**Q2:** How can you remove an element from the beginning of an array?
**Q3:** What is the difference between `slice()` and `splice()` methods?

---

