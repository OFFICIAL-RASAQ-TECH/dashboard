 var form = document.getElementById("loginForm");
    var errorBox = document.getElementById("loginError");
    form.addEventListener("submit", function (e) {
      e.preventDefault(); 

      var username = document.getElementById("username").value;
      var password = document.getElementById("password").value;
      if (username === "admin" && password === "admin123") {
        window.location.href = "dashboard.html";
        return
      } else {
        errorBox.classList.add("show");
      }
    });