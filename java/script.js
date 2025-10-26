// Qabso heading
const heading = document.querySelector('.heading')

// Qabso image
const image = document.querySelector('img')
image.setAttribute('src', './image1.png')

// Add class
heading.classList.add('class-added')

console.log(heading.classList)

// Style ku dar heading
heading.style.color = "#ff0000"
heading.style.paddingLeft = "50px"
heading.style.fontSize = "90px"
heading.style.fontWeight = "900"

// ====================
// Element cusub samee (li)
const ListItem = document.createElement('li')
ListItem.textContent = "This is the list item"

// li ku dar ul
const ul = document.querySelector('ul')
ul.appendChild(ListItem)

// -------------------------------------------------
// Age area
const ageArea = document.getElementById('age')
ageArea.textContent = 21

// Function si loo kordhiyo da’da
function CalculateAge() {
    ageArea.textContent++
}
