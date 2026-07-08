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
 var modal = document.querySelector(".modal-overlay")
    function log_out() {
      modal.classList.add("open");
    }
    var cancel_logout = document.getElementById("logoutCancel").addEventListener('click', () =>{
      modal.classList.remove("open");
    })
    var logOutUser = document.getElementById("logoutConfirm").addEventListener('click', () =>{
      window.location.href = "login.html"

    })
