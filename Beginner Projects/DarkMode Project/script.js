//Gets the button by its Id theme-toggle and saves it in the variable toggleButton
const toggleButton = document.getElementById("theme-toggle");

const nav = document.querySelector("nav");

//captures the entire body and saves it in the variable body
const body = document.body;

//the entire documents body has the class light mode added to it by default
body.classList.add("light-mode");

//the button has an event listener added to it
toggleButton.addEventListener("click", () => {
  //when the body classList is on lightmode the the following comments
  if (body.classList.contains("light-mode")) {
    //replace the class light-mode with dark-mode
    body.classList.replace("light-mode", "dark-mode");
    //if the dark class for the nav is not there add it
    nav.classList.toggle("nav-dark");
    //if the dark class fot the button is not there add it
    toggleButton.classList.toggle("button-dark");

    //change the content of the button that enables the switching between modes
    toggleButton.textContent = "Switch to Light Mode";

    //if the light mode class is not applied on the button
  } else {
    //replace it and make it light mode
    body.classList.replace("dark-mode", "light-mode");
    //change the nav and remove its previous class value
    nav.classList.toggle("nav-dark");
    //change the button and remove its previous dark value
    toggleButton.classList.toggle("button-dark");
    //switch the content of the button to switch to dark mode
    toggleButton.textContent = "Switch to Dark Mode";
  }
});
