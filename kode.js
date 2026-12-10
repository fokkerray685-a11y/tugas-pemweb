$(function() {
 
// slideToggle: tampil/sembunyi informasi
$("#btnToggle").click(function(){
$(".info").slideToggle("slow");
});

// mouseenter & mouseleave: ubah warna kotak
$("#kotak").mouseenter(function(){
$(this).css("background", "orange");
});
$("#kotak").mouseleave(function(){
$(this).css("background", "steelblue");
});

// animate + callback perlebar kotak lalu ubah warna
$("#btnAnimasi").click(function(){
$("#kotak").stop().animate({width:"250px"},600,
function(){
$(this).css("background", "green");
}
);
});

// chaining: ubah warna judul lalu fadeOut dan fadeIn
$("#judul").css("color", "navy").fadeOut(800).fadeIn(800);

});
