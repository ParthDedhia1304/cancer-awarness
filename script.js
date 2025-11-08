async function getQuote() {
  const quoteElement = document.getElementById("quote");
  const spinner = document.getElementById("spinner");

  spinner.classList.remove("hidden");
  quoteElement.style.opacity = 0.3;

  try {
    const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
      headers: { "X-Api-Key": "sjdSFCeH9EVt+4C4lUwVEQ==wCmIv4naNbKtGCJW" },
    });
    if (!response.ok) throw new Error("Network error");

    const data = await response.json();
    const quote = data[0].quote;
    const author = data[0].author;

    quoteElement.textContent = `"${quote}" — ${author}`;
    spinner.classList.add("hidden");
    quoteElement.style.opacity = 1;
  } catch (error) {
    console.error("Quote fetch failed:", error);
    quoteElement.textContent = "⚠️ Could not load quote. Please try again.";
    spinner.classList.add("hidden");
  }
}

// Contact form thank-you popup
const contactForm = document.getElementById("contact-form");
const thankyou = document.getElementById("thankyou");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Thank you! Your message has been submitted successfully.");
  contactForm.reset(); 
});

document.addEventListener("DOMContentLoaded", getQuote);
document.getElementById("new-quote").addEventListener("click", getQuote);
