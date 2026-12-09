const menu = document.getElementById("mobileMenu");

document.getElementById("menuBtn").onclick = function () {
  menu.classList.add("open");
};

document.getElementById("closeBtn").onclick = function () {
  menu.classList.remove("open");
};

menu.querySelectorAll("a").forEach(function (link) {
  link.onclick = function () {
    menu.classList.remove("open");
  };
});
