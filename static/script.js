
const form = document.getElementById("contactForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();
    console.log("Contact form loaded!");

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        alert(result.message);
        form.reset();

    } catch (error) {
        alert("Something went wrong!");
        console.error(error);
    }
});
