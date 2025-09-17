// Simple form validation & alert (can be extended to backend/WordPress form handler)
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name && email && phone && message) {
    alert("✅ Thank you, " + name + "! Your message has been sent successfully.");
    document.getElementById("contactForm").reset();
  } else {
    alert("⚠️ Please fill in all fields before submitting.");
  }
});
