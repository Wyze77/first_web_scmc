document.addEventListener("DOMContentLoaded", () => {
  const navbarPlaceholder = document.getElementById("navbar-placeholder");
  if (navbarPlaceholder) {
    fetch("/FrontEnd/_navbar.html")
      .then((response) => response.text())
      .then((data) => {
        navbarPlaceholder.innerHTML = data;
        // Get the current page name from the body's data attribute
        const currentPage = document.body.getAttribute("data-page-name");
        if (currentPage) {
          // Find the corresponding nav button and add the 'active' class
          const navButton = document.querySelector(
            `.nav-btn[data-page='${currentPage}']`,
          );
          if (navButton) {
            navButton.classList.add("active");
          }
        }
      })
      .catch((error) => console.error("Error loading the navbar:", error));
  }
});
