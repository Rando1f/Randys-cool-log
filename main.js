const loader = document.querySelector(".loader");

loader.addEventListener("load", function() {
window.setTimeout(function(){
    $('#loader-container').hide();
}, 11500);
});
