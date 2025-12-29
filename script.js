// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
});

// Smooth Scroll for Anchor Links (polifill-like behavior if needed, but CSS smooth-scroll covers most)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      // Offset for fixed navbar
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  });
});

// Login Functionality
function loginUser() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const msg = document.getElementById("message");

  // Simple validation for demo
  if (user === "admin" && pass === "1234") {
    msg.style.color = "var(--color-success)";
    msg.innerText = "Login Successful! Redirecting...";
    setTimeout(() => {
      alert("Welcome back, Admin!");
    }, 500);
  } else {
    msg.style.color = "var(--color-danger)";
    msg.innerText = "Invalid Username or Password";
  }
  return false; // Prevent form submission
}

// Open Order Form with Selected Flower
function openOrder(name) {
  const flowerInput = document.getElementById("flower");
  if (flowerInput) {
    flowerInput.value = name;
    // Scroll to order section
    const orderSection = document.getElementById("order");
    const headerOffset = 80;
    const elementPosition = orderSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

// Submit Order Functionality
function submitOrder() {
  const msg = document.getElementById("orderMsg");
  msg.style.color = "var(--color-success)";
  msg.innerText = "Order placed successfully! 🌸 We will contact you shortly.";

  // Optional: Reset form after a delay
  setTimeout(() => {
    document.querySelector('#order form').reset();
    msg.innerText = "";
  }, 3000);

  return false; // Prevent form submission
}
