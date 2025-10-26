
---

# 🎨 **CSS Full Course**

---

## 1. **Introduction to CSS**

### ✅ What is CSS?

CSS (Cascading Style Sheets) is used to style and layout web pages — for example, to change fonts, colors, spacing, and positioning.

### ✅ Syntax:

```css
selector {
  property: value;
}
```

Example:

```css
h1 {
  color: blue;
  font-size: 32px;
}
```

---

### 💡 Mini Project: Style a Welcome Page

**HTML:**

```html
<h1>Welcome to My Page</h1>
<p>This is a sample paragraph styled with CSS.</p>
```

**CSS:**

```css
body {
  background-color: #f5f5f5;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2c3e50;
}

p {
  color: #7f8c8d;
}
```

---

## 2. **CSS Selectors**

### ✅ Types:

* **Element:** `p`
* **Class:** `.title`
* **ID:** `#main`
* **Grouping:** `h1, h2`
* **Descendant:** `.card p`
* **Child:** `.nav > li`
* **Universal:** `*`
* **Attribute:** `input[type="text"]`

---

### 💡 Mini Project: Card Layout with Selectors

**HTML:**

```html
<div class="card">
  <h2 class="title">Card Title</h2>
  <p>Description here.</p>
</div>
```

**CSS:**

```css
.card {
  border: 1px solid #ccc;
  padding: 15px;
  width: 250px;
  background: #fff;
}

.title {
  color: green;
}

.card p {
  font-size: 14px;
}
```

---

## 3. **CSS Box Model**

### ✅ Components:

1. Content
2. Padding
3. Border
4. Margin

**Visual:**

```
| Margin |
| Border |
| Padding |
| Content |
```

---

### 💡 Mini Project: Styled Box

**HTML:**

```html
<div class="box">This is a box!</div>
```

**CSS:**

```css
.box {
  padding: 20px;
  margin: 30px;
  border: 2px solid black;
  background-color: lightblue;
}
```

---

## 4. **Colors & Backgrounds**

### ✅ Color Formats:

* `red`
* `#ff0000`
* `rgb(255,0,0)`
* `rgba(255,0,0,0.5)`
* `hsl(0, 100%, 50%)`

---

### 💡 Mini Project: Gradient Banner

**HTML:**

```html
<div class="banner">Welcome!</div>
```

**CSS:**

```css
.banner {
  background: linear-gradient(to right, #ff416c, #ff4b2b);
  color: white;
  padding: 20px;
  text-align: center;
  font-size: 24px;
}
```

---

## 5. **Text Styling**

### ✅ Properties:

* `font-family`
* `font-size`
* `font-weight`
* `text-align`
* `text-decoration`
* `line-height`
* `letter-spacing`

---

### 💡 Mini Project: Styled Blog Title

**HTML:**

```html
<h1 class="blog-title">My Blog</h1>
```

**CSS:**

```css
.blog-title {
  font-family: 'Georgia', serif;
  text-align: center;
  font-size: 36px;
  text-decoration: underline;
  letter-spacing: 3px;
}
```

---

## 6. **Positioning**

### ✅ Types:

* `static`
* `relative`
* `absolute`
* `fixed`
* `sticky`

---

### 💡 Mini Project: Sticky Header

**HTML:**

```html
<header class="sticky-header">Sticky Header</header>
<p>Scroll down...</p>
```

**CSS:**

```css
.sticky-header {
  position: sticky;
  top: 0;
  background: #333;
  color: white;
  padding: 15px;
}
```

---

## 7. **Flexbox**

### ✅ Key Properties:

* `display: flex`
* `flex-direction`
* `justify-content`
* `align-items`
* `flex-wrap`

---

### 💡 Mini Project: Centered Box

**HTML:**

```html
<div class="flex-container">
  <div class="box">Centered</div>
</div>
```

**CSS:**

```css
.flex-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.box {
  padding: 30px;
  background: coral;
  color: white;
}
```

---

## 8. **Grid**

### ✅ Key Properties:

* `display: grid`
* `grid-template-columns`
* `grid-template-areas`
* `gap`

---

### 💡 Mini Project: Grid Layout

**HTML:**

```html
<div class="grid-container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

**CSS:**

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.item {
  background: #3498db;
  color: white;
  padding: 20px;
  text-align: center;
}
```

---

## 9. **Transitions**

### ✅ Syntax:

```css
transition: property duration timing-function;
```

---

### 💡 Mini Project: Hover Button

**HTML:**

```html
<button class="hover-btn">Hover Me</button>
```

**CSS:**

```css
.hover-btn {
  background: lightblue;
  transition: background 0.3s ease;
}

.hover-btn:hover {
  background: darkblue;
  color: white;
}
```

---

## 10. **Animations**

### ✅ Syntax:

```css
@keyframes name {
  0% { ... }
  100% { ... }
}
```

---

### 💡 Mini Project: Moving Box

**HTML:**

```html
<div class="move-box"></div>
```

**CSS:**

```css
@keyframes move {
  from { left: 0; }
  to { left: 100px; }
}

.move-box {
  position: relative;
  width: 50px;
  height: 50px;
  background: red;
  animation: move 2s infinite alternate;
}
```

---

## 11. **Media Queries**

### ✅ Syntax:

```css
@media (max-width: 600px) {
  /* styles */
}
```

---

### 💡 Mini Project: Responsive Column

**HTML:**

```html
<div class="responsive">
  <div>Box 1</div>
  <div>Box 2</div>
</div>
```

**CSS:**

```css
.responsive {
  display: flex;
}

@media (max-width: 600px) {
  .responsive {
    flex-direction: column;
  }
}
```

---

## 12. **Pseudo-Classes**

### ✅ Examples:

* `:hover`
* `:focus`
* `:active`
* `:nth-child()`

---

### 💡 Mini Project: Focus Input Field

**HTML:**

```html
<input type="text" class="input-focus" placeholder="Type here...">
```

**CSS:**

```css
.input-focus:focus {
  border: 2px solid blue;
  background: #eef;
}
```

---

## 13. **Pseudo-Elements**

### ✅ Examples:

* `::before`
* `::after`
* `::first-letter`
* `::first-line`

---

### 💡 Mini Project: Stylish Heading

**HTML:**

```html
<h1 class="styled-heading">Hello CSS</h1>
```

**CSS:**

```css
.styled-heading::before {
  content: "✨ ";
}

.styled-heading::after {
  content: " ✨";
}
```

---

## 14. **CSS Variables**

### ✅ Syntax:

```css
:root {
  --main-color: blue;
}

p {
  color: var(--main-color);
}
```

---

### 💡 Mini Project: Theme System

**HTML:**

```html
<p class="theme-text">This text uses a theme color.</p>
```

**CSS:**

```css
:root {
  --theme-color: #27ae60;
}

.theme-text {
  color: var(--theme-color);
}
```

---

