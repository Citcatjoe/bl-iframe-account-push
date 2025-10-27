(function ($) {
  window.scrollTo(0, 0);

  document.addEventListener("DOMContentLoaded", function () {
      window.blickDataLayer.push({
          event: "iframe_impression",
          iframe_name: "storytelling_darkmode_account_push",
          iframe_id: "iframe_impression"
      });

  });

  setTimeout(function () {
    $("body").addClass("is-visible");
    // window.scrollTo(0, 0);
    setTimeout(function () {
      //  qrCodeTl.play();
    }, 200);
  }, 1000);

  setTimeout(function () {
    //$overlay.fadeIn();
    //$(".ringg").addClass("is-highlighted");
    // setTimeout(function () {
    //   $(".ringg").removeClass("is-highlighted");
    //   $overlay.fadeOut();
    //   // Code to be executed after 2000ms
    // }, 2500);
  }, 5000);

  // var isMobileApp = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  // if (isMobileApp) {
  //     document.body.style.display = 'none'; // Masquer le contenu
  // }

  var userAgent = navigator.userAgent || navigator.vendor || window.opera;

  if (
    (/iPhone|iPod|iPad/.test(userAgent) &&
      !window.MSStream &&
      !/Safari/.test(userAgent)) ||
    (/Android/.test(userAgent) && /wv/.test(userAgent))
  ) {
    // alert('webview');
  }

  var userAgent = navigator.userAgent || navigator.vendor || window.opera;

  // if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
  //   $("#link").attr(
  //     "href",
  //     "https://apps.apple.com/ch/app/blick-fr/id1596317983?l=fr-FR"
  //   );
  //   $(".img-qr").hide();
  // } else if (/android/i.test(userAgent)) {
  //   $("#link").attr(
  //     "href",
  //     "https://play.google.com/store/apps/details?id=ch.blick.news.fr"
  //   );
  //   $(".img-qr").hide();
  // } else {
    // if (/Macintosh|MacIntel|MacPPC|Mac68K/.test(userAgent)) {
    //     alert('mac');
    // } else if (/Win32|Win64|Windows|WinCE/.test(userAgent)) {

    // } else {

    // }
    // $("#link").contents().unwrap();

    // $('#link').attr('href', 'https://play.google.com/store/apps/details?id=ch.blick.news.fr');
    // $(".img-btn").hide();
  // }

  // INIT CONTROLLER
  var controller = new ScrollMagic.Controller();
  var $phoneContainerInner = $(".phone-container-inner");
  var $phoneImg1 = $(".phone-img-1");
  var $phoneImg2 = $(".phone-img-2");
  var $phoneImg3 = $(".phone-img-3");
  var $phoneImg4 = $(".phone-img-4");
  var $phoneImg5 = $(".phone-img-5");
  var $phoneImgWhite = $(".phone-img-white");
  
  // Elements pour animations GSAP
  var $line1 = $(".line1");
  var $line2 = $(".line2");
  var $ringg = $(".ringg");
  var $changing = $(".changing");
  
  // Timeline simple sans CSSRulePlugin
  setTimeout(function() {
    var qrCodeTl = new TimelineMax({ paused: false, repeat: -1 })
      .to({}, 1.33, {})
      // HIGHLIGHT + GRAYSCALE IN
      .call(function() { $changing.addClass('animate-underline'); })
      .to($phoneContainerInner, 0.53, { filter: "grayscale(100%)", ease: Power2.easeInOut })
      .to($ringg, 0.67, { autoAlpha: 1, scale: 1, ease: Power4.easeInOut }, "-=0.53")
      .call(function() { $ringg.addClass('is-highlighted'); }, null, null, "-=0.2")
      
      // HIGHLIGHT + GRAYSCALE OFF
      .to({}, 2.3, {})
      .call(function() { $ringg.removeClass('is-highlighted'); })
      .to({}, 0.5, {})
      .to($ringg, 0.67, { autoAlpha: 0, ease: Power4.easeInOut })
      //.to($phoneContainerInner, 0.53, { filter: "grayscale(0%)", ease: Power2.easeInOut }, "-=0.67")
      //.to({}, 1, {})

      // Animations des téléphones (à réutiliser plus tard)
      .to($phoneImg1, 0.33, { autoAlpha: 0, ease: Power4.easeInOut }, "-=0.33")
      .to($phoneContainerInner, 0.01, { filter: "grayscale(0%)", ease: Power2.easeInOut })
      .to($phoneImg2, 0.33, { autoAlpha: 1, ease: Power4.easeInOut }, "-=0.2")



      .to($phoneImg2, 0.33, { autoAlpha: 0, ease: Power4.easeInOut }, "+=4.0")
      .call(function() { $changing.removeClass('animate-underline'); }, null, null, "-=0.33")
      .to($phoneImg1, 0.33, { autoAlpha: 1, ease: Power4.easeInOut }, "-=0.2");
      
  }, 100);

  clearScene();
  function clearScene() {
    //alert('lol');
    var clearSceneTl = new TimelineMax();
    clearSceneTl
      .set($phoneContainerInner, {
        autoAlpha: 0,
        y: "+=20px",
        transformOrigin: "center center",
      })
      //.set($phoneImg1, { autoAlpha: 0, transformOrigin: "center center" })
      .set($ringg, { autoAlpha: 0, scale: 2, transformOrigin: "center center" })
      .set($phoneImg2, { autoAlpha: 0, transformOrigin: "center center" })
      .set($phoneImg3, { autoAlpha: 0, transformOrigin: "center center" })
      .set($phoneImg4, { autoAlpha: 0, transformOrigin: "center center" })
      .set($phoneImg5, { autoAlpha: 0, transformOrigin: "center center" })
      .set($phoneImgWhite, { autoAlpha: 0, transformOrigin: "center center" });
    return clearSceneTl;
  }

  var phoneSlideUp = new TimelineMax({ paused: false, repeat: 0 }).to(
    $phoneContainerInner,
    0.5,
    { autoAlpha: 1, y: "-=20px", ease: Power4.easeInOut },
    "+=1.0"
  );




  //.seek('stop1');

  // const swiper = new Swiper('.swiper', {
  //     direction: 'vertical',
  //     loop: true,
  //     effect: 'fade',
  //     autoplay: {
  //         delay: 2500,
  //         disableOnInteraction: false,
  //       }
  // });

  //console.clear();

  // const circle2 = document.querySelector(".circle-2");
  // const circle3 = document.querySelector(".circle-3");
  // const circleA = document.querySelector(".circle-a");
  // const circleB = document.querySelector(".circle-b");
  // const circleC = document.querySelector(".circle-c");
  // const circleD = document.querySelector(".circle-d");

  // const randomX = random(5, 10);
  // const randomY = random(10, 20);

  // //pour les éléments au second plan
  // const randomX2 = random(3, 5);
  // const randomY2 = random(3, 5);

  // const randomDelay = random(0, 1);
  // const randomTime = random(3, 5);
  // const randomTime2 = random(5, 10);
  // const randomAngle = random(8, 12);

  // TweenLite.set(circle2, {
  //     x: randomX2(-1),
  //     y: randomX2(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX2(circle2, 1);
  // moveY2(circle2, -1);
  // rotate(circle2, 1);

  // TweenLite.set(circle3, {
  //     x: randomX2(-1),
  //     y: randomX2(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX2(circle3, 1);
  // moveY2(circle3, -1);
  // rotate(circle3, 1);

  // TweenLite.set(circleA, {
  //     x: randomX(-1),
  //     y: randomX(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX(circleA, 1);
  // moveY(circleA, -1);
  // rotate(circleA, 1);

  // TweenLite.set(circleB, {
  //     x: randomX(-1),
  //     y: randomX(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX(circleB, 1);
  // moveY(circleB, -1);
  // rotate(circleB, 1);

  // TweenLite.set(circleC, {
  //     x: randomX(-1),
  //     y: randomX(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX(circleC, 1);
  // moveY(circleC, -1);
  // rotate(circleC, 1);

  // TweenLite.set(circleD, {
  //     x: randomX(-1),
  //     y: randomX(1),
  //     rotation: randomAngle(-1)
  // });
  // moveX(circleD, 1);
  // moveY(circleD, -1);
  // rotate(circleD, 1);

  // function rotate(target, direction) {

  //   TweenLite.to(target, randomTime2(), {
  //     rotation: randomAngle(direction),
  //     ease: Sine.easeInOut,
  //     onComplete: rotate,
  //     onCompleteParams: [target, direction * -1]
  //   });
  // }

  // function moveX(target, direction) {

  //   TweenLite.to(target, randomTime(), {
  //     x: randomX(direction),
  //     ease: Sine.easeInOut,
  //     onComplete: moveX,
  //     onCompleteParams: [target, direction * -1]
  //   });
  // }

  // function moveY(target, direction) {

  //   TweenLite.to(target, randomTime(), {
  //     y: randomY(direction),
  //     ease: Sine.easeInOut,
  //     onComplete: moveY,
  //     onCompleteParams: [target, direction * -1]
  //   });
  // }

  //pour les éléments au second plan
  // function moveX2(target, direction) {

  //     TweenLite.to(target, randomTime(), {
  //       x: randomX2(direction),
  //       ease: Sine.easeInOut,
  //       onComplete: moveX2,
  //       onCompleteParams: [target, direction * -1]
  //     });
  //   }

  //   function moveY2(target, direction) {

  //     TweenLite.to(target, randomTime(), {
  //       y: randomY2(direction),
  //       ease: Sine.easeInOut,
  //       onComplete: moveY2,
  //       onCompleteParams: [target, direction * -1]
  //     });
  //   }

  function random(min, max) {
    const delta = max - min;
    return (direction = 1) => (min + delta * Math.random()) * direction;
  }
})(jQuery);
