
---

## 🟡 **Intermediate Level**

### **Lesson 4: DOM Manipulation in JavaScript**

The **DOM (Document Object Model)** allows JavaScript to **interact with and modify HTML & CSS**. This is how dynamic websites work.

---

## 🔹 1. What is the DOM?

The DOM is a **tree-like structure** representing the HTML content of a web page. JavaScript can **select**, **modify**, **create**, or **delete** HTML elements dynamically.

---

## 🔹 2. Selecting Elements

### ✅ Common Methods:

```javascript
// By ID
const title = document.getElementById("main-title");

// By class
const boxes = document.getElementsByClassName("box");

// By tag name
const paragraphs = document.getElementsByTagName("p");

// Modern alternatives (returns first match)
const header = document.querySelector("h1");

// Select all matches (NodeList)
const allBoxes = document.querySelectorAll(".box");
```

---

## 🔹 3. Modifying Content

### ✅ `textContent`, `innerText`, `innerHTML`:

```javascript
const heading = document.querySelector("h1");

heading.textContent = "New Title";       // Just text
heading.innerHTML = "<em>New Title</em>"; // Can use HTML
```

---

## 🔹 4. Modifying Attributes & Classes

### ✅ `setAttribute`, `getAttribute`, `removeAttribute`:

```javascript
const img = document.querySelector("img");
img.setAttribute("src", "photo.jpg");
```


### ✅ `classList` methods:

```javascript
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-mode");
```

---

## 🔹 5. Styling Elements

```javascript
heading.style.color = "blue";
heading.style.fontSize = "24px";
```

---

## 🔹 6. Creating and Appending Elements

```javascript
const newItem = document.createElement("li");
newItem.textContent = "New list item";
document.querySelector("ul").appendChild(newItem);
```

---

## 🔹 7. Removing Elements

```javascript
const listItem = document.querySelector("li");
listItem.remove(); // Removes it from the DOM
```

---

## ✅ **Practice Code Example**

```html
<h1 id="title">Original Title</h1>
<button onclick="changeTitle()">Change Title</button>

<script>
function changeTitle() {
  const title = document.getElementById("title");
  title.textContent = "Title Changed!";
  title.style.color = "red";
}
</script>
```

---

## 🛠️ **Mini Project: "Task List App"**

### 📋 Goal:

Allow users to add, display, and remove tasks using full DOM manipulation.

---

### ✅ `index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <title>Task List</title>
</head>
<body>
  <h1>My Tasks</h1>
  <input id="taskInput" placeholder="Enter task..." />
  <button onclick="addTask()">Add Task</button>
  <ul id="taskList"></ul>

  <script src="task-app.js"></script>
</body>
</html>
```

```CSS
body {
  font-family: Arial, sans-serif;
  background-color: #f7f9fb;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px;
  margin: 0;
}

h1 {
  color: #333;
  margin-bottom: 30px;
}

input#taskInput {
  padding: 10px;
  font-size: 16px;
  width: 250px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-right: 10px;
}

button {
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #218838;
}

ul#taskList {
  list-style-type: none;
  padding: 0;
  width: 300px;
  margin-top: 20px;
}

ul#taskList li {
  background-color: #fff;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  font-size: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

```

---

### ✅ `task-app.js`

```javascript
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "❌";
  removeBtn.style.marginLeft = "10px";
  removeBtn.onclick = () => li.remove();

  li.appendChild(removeBtn);
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}
```

---

### 🖥️ Result:

* Type a task → click **Add Task** → task appears in the list.
* Click ❌ to remove any task.

---

## 🧠 Quiz

**Q1:** What’s the difference between `textContent` and `innerHTML`?
**Q2:** How do you create and insert a new `<div>` into the DOM?
**Q3:** How do you remove a node from the DOM?

---

4. DOM Manipulation in JavaScript.md
Displaying 4. DOM Manipulation in JavaScript.md.