Great! Let me explain **media queries** clearly for you.

---

### 📱 **What Are Media Queries?**

Media queries are a **CSS feature** that lets you apply styles **based on the device or screen size** — they’re essential for **responsive design**.

For example:
✅ Desktop styles
✅ Tablet styles
✅ Mobile styles

---

### 🏗 **Basic Syntax**

```css
@media (condition) {
  /* CSS rules here */
}
```

Example:

```css
@media (max-width: 600px) {
  body {
    background-color: lightblue;
  }
}
```

👉 This says:
“If the screen width is **600px or less**, change the background to light blue.”

---

### 🌍 **Common Breakpoints**

| Device         | Width Example  |
| -------------- | -------------- |
| Large desktops | 1200px and up  |
| Desktops       | 992px – 1199px |
| Tablets        | 768px – 991px  |
| Mobile phones  | up to 767px    |

---

### 🧩 **Example: Responsive Layout**

```css
/* Default styles (desktop) */
.container {
  width: 1200px;
}

/* Tablet styles */
@media (max-width: 991px) {
  .container {
    width: 90%;
  }
}

/* Mobile styles */
@media (max-width: 767px) {
  .container {
    width: 100%;
  }
}
```

---

### 🎨 **What Can You Target?**

Media queries can check:
✅ Width / height (`min-width`, `max-width`)
✅ Device type (`screen`, `print`)
✅ Orientation (`landscape`, `portrait`)
✅ Resolution (`min-resolution`)

Example:

```css
@media (orientation: landscape) {
  body {
    font-size: 18px;
  }
}
```

---

### 🏆 **Why Use Media Queries?**

✅ Make your website **mobile-friendly**
✅ Improve **usability** on all devices
✅ Avoid duplicate code — **one stylesheet** for all

---

---

