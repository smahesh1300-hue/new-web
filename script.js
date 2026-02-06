const btn = document.getElementById("modeBtn");
btn.onclick = () => {
    document.body.classList.toggle("dark");
};

function openImg(src) {
    document.getElementById("imgBox").style.display = "block";
    document.getElementById("bigImg").src = src;
}
function validate() {
    if (name.value == "" || email.value == "") {
        alert("Please fill all fields");
        return false;
    }
    alert("Message sent successfully!");
    return true;
}