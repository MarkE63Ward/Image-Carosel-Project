let index = 0
const nextBtn = document.getElementById("next");
nextBtn.addEventListener("click", nextImage);
const lastBtn = document.getElementById("last");
lastBtn.addEventListener("click", lastImage);
let myImages = document.getElementsByTagName("img")

function nextImage() {
console.log("clicked Next")
myImages[index].classList.remove("visible")
if (index === 19) {
  index = 0
} else
index++
myImages[index].classList.add("visible")
}

function lastImage() {
  console.log("clicked Last")
  myImages[index].classList.remove("visible")
  if (index === 0) {
    index = 19
  } else
index--
myImages[index].classList.add("visible")
}
