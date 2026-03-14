var gaming = false;
const cat = document.querySelector("img[alt='cat']");
// სქროლის რესეტი
window.addEventListener("unload", function () {
  window.scrollTo(0, 0);
});
window.addEventListener("click", () => {
  if (gaming == false) {
    gaming = true;
    play();
  } else {
    gaming = false;
    location.reload();

    cat.style.left = "150px";
    audio.pause();
  }
});

function play() {
  // disapear text
  document.querySelector("h2").style.display = "none";
  // play audio
  var audio = document.getElementById("audio");
  audio.volume = 0.5;
//   audio.play();

  const cat = document.querySelector("img[alt='cat']");
  // start top value = 388
  window.addEventListener("keydown", (e) => {
    //  top bottom limits
    if (cat.offsetTop > 838) {
      cat.style.top = "838px";
    } else if (cat.offsetTop < -32) {
      cat.style.top = "-32px";
    }

    // cat move
    else {
      if (e.key == "w") {
        cat.style.top = `${cat.offsetTop - 20}px`;
      } else if (e.key == "s") {
        cat.style.top = `${cat.offsetTop + 20}px`;
      }
    }
  });

  //   move cat one pixel left by 1 px as well as scroll 1px  10ms
  function scrollHorizontally() {
    var pos = 0;
    setInterval(function () {
        pos += 1
      cat.style.left = `${cat.offsetLeft + 1}px`;

      window.scrollTo(pos, 0);
     

      // check if enemy near
      var birds = document.querySelectorAll(".enemies img");
      for (var bird of birds) {
        if (doElementsCross(cat, bird)) {
          console.log("yes");
        }
      }
    }, 10); // Scroll every 10 milliseconds

    

   
  }
  scrollHorizontally();
}

// enemy touch

function doElementsCross(elem1, elem2) {
  const rect1 = elem1.getBoundingClientRect();
  const rect2 = elem2.getBoundingClientRect();

  return !(
    rect1.right < rect2.left ||
    rect1.left > rect2.right ||
    rect1.bottom < rect2.top ||
    rect1.top > rect2.bottom
  );
}


// spawn
setInterval(function () {
    var birds = document.querySelectorAll(".enemies img");
    
      var birds = Math.floor(Math.random() * (4 - 1 + 1)) + 1;

      var elements = document.querySelector(".enemies");

      for (let i = 0; i <= birds; i++) {
        elements.innerHTML += `<img src="src/bird.gif" alt="">`;
      }
    console.log("spawn");
}, 5000);


//    fly
setInterval(function () {
    const cat = document.querySelector("img[alt='cat']");
    var birds = document.querySelectorAll(".enemies img");
    for (var bird of birds) {
      bird.style.top = `${top+100}px`;
      if (bird.offsetLeft < cat.offsetLeft - 400) {
        bird.remove();
      }

      // random position on range  838 -32
      var top =
        Math.floor(Math.random() * (838 - -32 + 1)) +
        -32 +
        Math.floor(Math.random() * 101) -
        50;


      bird.style.top = `${top}px`;

      //    bird moving to the left
      bird.style.left = `${bird.offsetLeft - 500 }px`;
      console.log("fly");
    }
  }, 50);