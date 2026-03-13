import { useEffect, useState } from "react"

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

function ShuffleText({ text }) {

const [display, setDisplay] = useState(text)

useEffect(() => {

let iteration = 0

const interval = setInterval(() => {

setDisplay(
text
.split("")
.map((letter, index) => {

if (index < iteration) {
return text[index]
}

return letters[Math.floor(Math.random() * 26)]

})
.join("")
)

iteration += 1 / 3

if (iteration >= text.length) {
clearInterval(interval)
}

}, 30)

return () => clearInterval(interval)

}, [text])

return (
<h1 className="shuffle-text">
{display}
</h1>
)

}

export default ShuffleText