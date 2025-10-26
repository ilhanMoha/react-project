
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