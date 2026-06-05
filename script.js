document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");

    // Prevent errors if the form ID is not found on the page
    if (!form) return; 

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // 1. Create the popup element
        const popup = document.createElement("div");
        popup.innerHTML = "Your Message Sent Successfully!";
        
        // 2. Apply premium styles and transition effects
        popup.style.position = "fixed";
        popup.style.top = "20px";
        popup.style.right = "20px";
        popup.style.padding = "15px 25px";
        popup.style.background = "linear-gradient(90deg, #00f2fe, #7c3aed)"; // Matches your CSS gradient theme
        popup.style.color = "#fff";
        popup.style.borderRadius = "10px";
        popup.style.fontSize = "16px";
        popup.style.fontWeight = "bold";
        popup.style.zIndex = "9999";
        popup.style.boxShadow = "0 10px 25px rgba(124, 58, 237, 0.3)";
        popup.style.transition = "opacity 0.5s ease, transform 0.5s ease"; // For smooth animation
        popup.style.opacity = "0";
        popup.style.transform = "translateY(-20px)";

        document.body.appendChild(popup);

        // Trigger Fade-In effect smoothly onto the screen
        setTimeout(() => {
            popup.style.opacity = "1";
            popup.style.transform = "translateY(0)";
        }, 100);

        // 3. Reset the form fields (Clears data without refreshing the page)
        form.reset();

        // 4. Start Fade-Out effect after 2.5 seconds
        setTimeout(() => {
            popup.style.opacity = "0";
            popup.style.transform = "translateY(-20px)";
            
            // Remove the popup from the DOM entirely after the fade-out animation completes
            setTimeout(() => {
                popup.remove();
            }, 500); 

        }, 2500); // Entire process completes in 3 seconds
    });
});