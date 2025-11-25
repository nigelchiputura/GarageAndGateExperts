$(document).ready(function () {
  $("#navbar-toggler").click(function () {
    // $(".navbar-collapse").slideToggle(400);
    // let navbar = document.querySelector(".navbar");
    // let showNav = navbar.querySelector("show");
    // console.log(showNav);
  });

  $(window).scroll(function () {
    let pos = $(window).scrollTop();
    if (pos >= 100) {
      $(".navbar").addClass("cng-navbar");
    } else {
      $(".navbar").removeClass("cng-navbar");
    }
  });

  const deviceWidth = window.innerWidth;

  if (deviceWidth <= 992) {
    $(".navbar").addClass("navbar-light");
    $(".navbar").removeClass("navbar-dark");
  } else {
    $(".navbar").addClass("navbar-dark");
    $(".navbar").removeClass("navbar-light");
  }
});

// const navbar = document.querySelector(".navbar");
// let showNav = navbar.querySelector("show");
// console.log;
