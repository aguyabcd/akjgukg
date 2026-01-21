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

  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: user, password: pass })
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        msg.style.color = "var(--color-success)";
        msg.innerText = "Login Successful! Redirecting...";
        setTimeout(() => {
          alert("Welcome back, Admin!");
        }, 500);
      } else {
        msg.style.color = "var(--color-danger)";
        msg.innerText = "Invalid Username or Password";
      }
    })
    .catch(error => {
      console.error('Error:', error);
      msg.style.color = "var(--color-danger)";
      msg.innerText = "Login failed. Server error.";
    });

  return false; // Prevent form submission
}

// Sign Up Functionality
function signupUser() {
  const fullname = document.getElementById("fullname").value;
  const username = document.getElementById("new_username").value;
  const password = document.getElementById("new_password").value;
  const confirmPassword = document.getElementById("confirm_password").value;
  const msg = document.getElementById("signupMsg");

  if (password !== confirmPassword) {
    msg.style.color = "var(--color-danger)";
    msg.innerText = "Passwords do not match!";
    return false;
  }

  fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullname, username, password })
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        msg.style.color = "var(--color-success)";
        msg.innerText = "Account Created! Please Login.";
        // Optional: Clear form
        document.querySelector('#signup form').reset();
      }
    })
    .catch(error => {
      console.error('Error:', error);
      msg.style.color = "var(--color-danger)";
      msg.innerText = "Signup failed. Server error.";
    });

  return false;
}

// Open Order Form with Selected Flower
function openOrder(name, price) {
  const flowerInput = document.getElementById("flower");
  const priceInput = document.getElementById("price");

  if (flowerInput) {
    flowerInput.value = name;
    if (priceInput) priceInput.value = price;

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

// Submit Order Functionality - WhatsApp Integration
function submitOrder() {
  const flower = document.getElementById("flower").value;
  const price = document.getElementById("price").value;
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const mobile = document.getElementById("mobile").value;
  const msgElement = document.getElementById("orderMsg");

  if (!flower || !name || !address || !mobile) {
    msgElement.style.color = "var(--color-danger)";
    msgElement.innerText = "Please fill in all fields.";
    return false;
  }

  // Format the message for WhatsApp
  const message = `*New Order Request* 🌸%0A%0A*Flower:* ${flower}%0A*Amount:* ₹${price}%0A*Customer Name:* ${name}%0A*Address:* ${address}%0A*Contact:* ${mobile}%0A%0APlease confirm my order and payment options.`;

  // WhatsApp Number from user request
  const whatsappNumber = "917838850888";
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  // Send order to backend
  fetch('/api/order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ flower, price, name, address, mobile }),
  })
    .then(response => response.json())
    .then(data => console.log('Order saved:', data))
    .catch((error) => console.error('Error:', error));

  msgElement.style.color = "var(--color-success)";
  msgElement.innerText = "Redirecting to WhatsApp for payment...";

  // Redirect to WhatsApp
  setTimeout(() => {
    window.open(whatsappURL, '_blank');
  }, 1000);

  return false; // Prevent form submission
}

// Handle bouquet selection
const submitButton = document.getElementById('submit-selection');

submitButton.addEventListener('click', () => {
  const selectedBouquets = [];
  document.querySelectorAll('.bouquet-item input[type="checkbox"]:checked').forEach(checkbox => {
    selectedBouquets.push(checkbox.value);
  });

  if (selectedBouquets.length > 0) {
    alert(`You have selected: ${selectedBouquets.join(', ')}`);
  } else {
    alert('Please select at least one bouquet.');
  }
});
