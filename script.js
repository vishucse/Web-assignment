$(document).ready(function () {
  $("main").hide().fadeIn(800);
  $(".toggle").click(function () { $(this).next().slideToggle(); });
  $("#print").click(function () { window.print(); });
});
