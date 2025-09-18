// Placeholder for dynamic animations or additional interactivity
document.addEventListener("DOMContentLoaded", () => {
  console.log("Website is loaded");
});
// Function to open popup
function openPopup(popupId) {
  document.getElementById(popupId).style.display = "block";
}

// Function to close popup
function closePopup(popupId) {
  document.getElementById(popupId).style.display = "none";
}

// Function to submit form (simple validation)
function submitForm(popupId) {
  alert("Form submitted successfully!");
  closePopup(popupId);
}

function openPopup(type) {
  if (type === 'login-popup' || type === 'signup-popup') {
      window.location.href = "login.html";
  }
}

// Function to close the popup
function closePopup(popupId) {
  document.getElementById(popupId).style.display = 'none';
}

// Function to submit the form (for demonstration purposes)
function submitForm(popupId) {
  alert('Form submitted!');
  closePopup(popupId);
}

// Close the popup if the user clicks outside of it
window.onclick = function(event) {
  if (event.target.classList.contains('popup')) {
      event.target.style.display = 'none';
  }
}
