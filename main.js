// หาปุ่มและเมนู
const toggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

// กดปุ่ม ☰ สลับเปิด/ปิดเมนู
toggle.addEventListener("click", () => {
  if (sidebar.style.left === "0px") {
    sidebar.style.left = "-220px"; // ปิด
  } else {
    sidebar.style.left = "0px";    // เปิด
  }
});
