document.addEventListener('DOMContentLoaded', function(){
    setTimeout(function() {
        document.getElementById('logo-animation').style.display = 'none';
        const textContainer = document.getElementById('text-container');
        const fadeText = document.getElementById('fade-text')
        textContainer.style.display = 'block';
        textContainer.querySelector('h1').style.opacity = '1';
      
        setTimeout (function(){
            fadeText.style.animation = 'moveUpFadeOut 3s ease forwards'
        },2000)

        const fadeText2 = document.getElementById('fade-text2')
        textContainer.style.display = 'block';
        textContainer.querySelector('h2').style.opacity = '1';
      
        setTimeout (function(){
            fadeText2.style.animation = 'moveUpFadeOut 3s ease forwards'
        },2000)
    },2000);
});

//Redirect to the main page content after loading
setTimeout(function() {
    window.location.href = 'tuning gate.html'; //Redirect to the main page 
}, 6000);