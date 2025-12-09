const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageDiv = document.getElementById("message");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if(username === "" || password === "") {
        messageDiv.textContent = "Vui lòng nhập đầy đủ username và password!";
        messageDiv.className = "message error";
        messageDiv.style.display = "block";
    } else {
        messageDiv.textContent = "Validate thành công!";
        messageDiv.className = "message success";
        messageDiv.style.display = "block";
    }
});
