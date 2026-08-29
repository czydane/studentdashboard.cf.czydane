/* =========================================================
   STUDENT INFORMATION DASHBOARD
   JavaScript
   ========================================================= */


/* =========================================================
   MOBILE SIDEBAR
   Opens and closes the sidebar.
   ========================================================= */

function toggleSidebar() {

    // Get the sidebar element
    const sidebar =
        document.getElementById("sidebar");

    // Toggle the Tailwind translate class
    sidebar.classList.toggle("-translate-x-full");

}


/* =========================================================
   DARK MODE
   Enables or disables dark mode.
   ========================================================= */

function toggleDarkMode() {

    // Add/remove dark class from HTML
    document.documentElement.classList.toggle("dark");


    // Save the user's preference
    if (
        document.documentElement.classList.contains("dark")
    ) {

        localStorage.setItem(
            "darkMode",
            "enabled"
        );

    } else {

        localStorage.setItem(
            "darkMode",
            "disabled"
        );

    }

}


/* =========================================================
   LOAD DARK MODE
   Checks the saved preference when the page loads.
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        // Check saved dark mode setting
        if (
            localStorage.getItem("darkMode")
            === "enabled"
        ) {

            document.documentElement.classList.add("dark");

        }

    }
);