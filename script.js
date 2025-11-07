let htmlinput = document.querySelector(".html textarea");
let cssinput = document.querySelector(".css textarea");
let jsinput = document.querySelector(".js textarea");
let save = document.querySelector("#save");
let outputcontainer = document.querySelector(".output-container");
let output = document.querySelector("#output");
let full = document.querySelector("#full");
let copy = document.querySelectorAll(".copy");
save.addEventListener("click", () => {
  output.contentDocument.body.innerHTML = htmlinput.value;
  output.contentDocument.head.innerHTML = `<style>${cssinput.value}</style>`;
  output.contentWindow.eval(jsinput.value); // Use contentWindow.eval for executing JavaScript in the iframe
});

full.addEventListener("click", () => {
  // Toggle the class and store the result in a variable
  let isActive = outputcontainer.classList.toggle("output-full-active");

  // Use the variable to determine the rotation
  if (isActive) {
    full.style.transform = "rotate(180deg)";
  } else {
    full.style.transform = "rotate(0deg)";
  }
});

copy.forEach((e) => {
  e.addEventListener("click", () => {
    // Add event listener to each element `e`
    if (e.classList.contains("copy1")) {
      // Use `classList.contains` to check for a class
      navigator.clipboard.writeText(htmlinput.value);
    } else if (e.classList.contains("copy2")) {
      navigator.clipboard.writeText(cssinput.value);
    } else {
      navigator.clipboard.writeText(jsinput.value);
    }
  });
});
