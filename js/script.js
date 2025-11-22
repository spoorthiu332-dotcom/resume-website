$(document).ready(function(){
  // Smooth scroll effect
  $('a').on('click', function(event){
    if(this.hash !== ""){
      event.preventDefault();
      $('html, body').animate({
        scrollTop: $(this.hash).offset().top
      }, 800);
    }
  });

  // Navbar hover effect
  $(".nav-links li a").hover(
    function(){ $(this).css("color", "#ff9800"); },
    function(){ $(this).css("color", "#fff"); }
  );
});