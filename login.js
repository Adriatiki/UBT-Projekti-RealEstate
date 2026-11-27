    document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); 
    document.getElementById("customAlert").style.display = "block";
    document.getElementById("overlay").style.display = "block";
    });
              
    function closeAlert() {
    document.getElementById("customAlert").style.display = "none";
    document.getElementById("overlay").style.display = "none";
    location.reload(); 
    return document.getElementById('contactForm').reportValidity();}
    
