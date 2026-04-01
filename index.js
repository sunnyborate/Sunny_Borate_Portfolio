var x = document.querySelector(".aesthetic-contact");

// Add attribute on hover
x.addEventListener('mouseenter', () => {
    x.setAttribute('style', "background-image: url('./images/pattern.png');");
});

// Remove attribute when mouse leaves
x.addEventListener('mouseleave', () => {
    x.removeAttribute('style');
});
  
