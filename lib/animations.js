// Wait for page load
window.addEventListener("load", () => {
  // Remove loading state after 2 seconds
  setTimeout(() => {
    document.body.classList.remove("loading")

    // Animate fade-in elements
    const elements = document.querySelectorAll(".fade-in")
    elements.forEach((el) => el.classList.add("visible"))
  }, 2000)

  // Play background sound
  const audio = document.getElementById("background-sound")
  if (audio) {
    audio.volume = 0.1
    audio.play().catch((e) => console.log("Audio autoplay blocked."))
  }
})

// Floating stats animation
const stats = document.querySelectorAll(".stat-number")
stats.forEach((stat) => {
  const value = Number.parseInt(stat.textContent)
  stat.textContent = "0"
  let counter = 0
  const interval = setInterval(() => {
    counter++
    stat.textContent = counter
    if (counter >= value) clearInterval(interval)
  }, 30)
})
