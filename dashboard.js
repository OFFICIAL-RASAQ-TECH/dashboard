var themeBtn = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark')
  themeBtn.textContent = "🔆"
}

themeBtn.addEventListener("click", () => {
    const isLight = body.classList.toggle('dark');
    localStorage.setItem('theme', isLight ? 'dark' : 'light')
    themeBtn.textContent = isLight ? "🔆" : "🌙"
})
