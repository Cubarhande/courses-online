document.addEventListener("DOMContentLoaded", function() {
    const dropdowns = document.querySelectorAll(".nav-item.dropdown");

    dropdowns.forEach(function(dropdown) {
        dropdown.addEventListener("mouseenter", function() {
            const menu = dropdown.querySelector(".dropdown-menu");
            const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dropdown.querySelector(".dropdown-toggle"));
            bsDropdown.show();
        });

        dropdown.addEventListener("mouseleave", function() {
            const menu = dropdown.querySelector(".dropdown-menu");
            const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dropdown.querySelector(".dropdown-toggle"));
            bsDropdown.hide();
        });
    });
});
