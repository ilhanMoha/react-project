
---

### 🌟 **What Are CSS Pseudo-classes?**

A **pseudo-class** is a keyword added to a selector that targets an element **when it’s in a specific state or condition**.

✅ Syntax:

```css
selector:pseudo-class {
    /* styles */
}
```

---

### 📋 **Common Pseudo-classes You Should Know**

---

### 🖱️ Interaction States

| Pseudo-class | Meaning                                        | Example                                |
| ------------ | ---------------------------------------------- | -------------------------------------- |
| `:hover`     | When the user hovers over the element          | `button:hover { background: red; }`    |
| `:focus`     | When the element (usually input) has focus     | `input:focus { border-color: blue; }`  |
| `:active`    | When the element is being clicked or activated | `a:active { color: green; }`           |
| `:visited`   | A link the user has already visited            | `a:visited { color: purple; }`         |
| `:checked`   | When a checkbox or radio is selected           | `input:checked { border: 2px solid; }` |
| `:disabled`  | Targets disabled inputs or buttons             | `input:disabled { opacity: 0.5; }`     |

---

### 🔢 Positional and Structural States

| Pseudo-class         | Meaning                                     | Example                                          |
| -------------------- | ------------------------------------------- | ------------------------------------------------ |
| `:first-child`       | First child of its parent                   | `p:first-child { font-weight: bold; }`           |
| `:last-child`        | Last child of its parent                    | `li:last-child { margin-right: 0; }`             |
| `:nth-child(n)`      | The nth child (can use numbers or patterns) | `li:nth-child(2) { color: red; }`                |
| `:nth-last-child(n)` | The nth child from the end                  | `li:nth-last-child(1) { color: blue; }`          |

---

### ⚡ Other Useful Pseudo-classes

| Pseudo-class     | Meaning                                       | Example                                     |
| ---------------- | --------------------------------------------- | ------------------------------------------- |
| `:empty`         | Element has no children (no text or elements) | `div:empty { display: none; }`              |
| `:not(selector)` | Select everything **except** the selector     | `div:not(.active) { opacity: 0.5; }`        |
| `:enabled`       | Select enabled form elements                  | `input:enabled { background: white; }`      |
| `:required`      | Select inputs with `required` attribute       | `input:required { border: 2px solid red; }` |
| `:optional`      | Select inputs without `required`              | `input:optional { border: 2px dashed; }`    |

---

### 🛠 Example CSS Using Pseudo-classes

```css
button:hover {
    background-color: #4CAF50;
    color: white;
}

input:focus {
    border: 2px solid blue;
}

li:nth-child(odd) {
    background-color: #f9f9f9;
}

a:visited {
    color: purple;
}

input:checked + label {
    font-weight: bold;
}
```

### 🔢 **`:nth-child(n)` in CSS – With HTML & CSS Example**

The `:nth-child(n)` pseudo-class targets elements based on their position in a parent element. It's **1-based**, meaning `:nth-child(1)` targets the **first child**.

---

### ✅ **Syntax:**

```css
element:nth-child(n) {
  /* styles */
}
```

* `n` can be:

  * A number → `:nth-child(2)` — selects the second child
  * A formula → `:nth-child(2n)` — selects every even child
  * `odd` or `even` → predefined formulas

---

### 💡 **Example 1: Highlight Every Even List Item**

**HTML:**

```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
  <li>Item 5</li>
</ul>
```

**CSS:**

```css
li:nth-child(even) {
  background-color: #dff9fb;
}
```

**Result:** Highlights Item 2 and Item 4.

---

### 💡 **Example 2: Style Every 3rd Paragraph**

**HTML:**

```html
<div class="content">
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
  <p>Paragraph 3</p>
  <p>Paragraph 4</p>
  <p>Paragraph 5</p>
  <p>Paragraph 6</p>
</div>
```

**CSS:**

```css
.content p:nth-child(3n) {
  color: red;
  font-weight: bold;
}
```

**Result:** Paragraphs 3 and 6 will be bold and red.

---

### 💡 **Example 3: Zebra-Striped Table Rows**

**HTML:**

```html
<table>
  <tr><td>Row 1</td></tr>
  <tr><td>Row 2</td></tr>
  <tr><td>Row 3</td></tr>
  <tr><td>Row 4</td></tr>
</table>
```

**CSS:**

```css
tr:nth-child(odd) {
  background-color: #f1f2f6;
}
```

**Result:** Alternates the row colors like a zebra pattern.

---

### 💡 **Advanced Formula Example**

**Highlight the 2nd, 5th, 8th... items using `3n+2`**

**CSS:**

```css
li:nth-child(3n+2) {
  background-color: #c7ecee;
}

```

### 🧠 What does `:nth-child(3n+2)` mean?

The `:nth-child(an + b)` formula selects elements based on their position (1-based) in a parent container.

---

### ✅ `3n + 2` means:

> Start at the **2nd** element, then select **every 3rd element after that**.

So it selects elements at these positions:

```
n = 0 → 3(0) + 2 = 2
n = 1 → 3(1) + 2 = 5
n = 2 → 3(2) + 2 = 8
n = 3 → 3(3) + 2 = 11
```

### 🎯 It matches elements at positions:

**2, 5, 8, 11, 14, ...**

---

### 📘 Example:

#### HTML:

```html
<ul>
  <li>Item 1</li>  <!-- ❌ -->
  <li>Item 2</li>  <!-- ✅ -->
  <li>Item 3</li>  <!-- ❌ -->
  <li>Item 4</li>  <!-- ❌ -->
  <li>Item 5</li>  <!-- ✅ -->
  <li>Item 6</li>  <!-- ❌ -->
  <li>Item 7</li>  <!-- ❌ -->
  <li>Item 8</li>  <!-- ✅ -->
</ul>
```

#### CSS:

```css
li:nth-child(3n+2) {
  background-color: lightblue;
}
```

✔️ **Items 2, 5, 8** will be highlighted.

---



---

### ✅ Summary

* **State-based styles** → `:hover`, `:focus`, `:active`
* **Position-based styles** → `:first-child`, `:nth-child()`
* **Form states** → `:checked`, `:disabled`, `:required`

---
