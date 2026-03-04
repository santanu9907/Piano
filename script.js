var h1 = document.querySelector("h1");

const sound1 = new Audio("./music/28.mp3");
const sound2 = new Audio("./music/29.mp3");
const sound3 = new Audio("./music/30.mp3");
const sound4 = new Audio("./music/31.mp3");
const sound5 = new Audio("./music/32.mp3");
const sound6 = new Audio("./music/33.mp3");
const sound7 = new Audio("./music/34.mp3");
const sound8 = new Audio("./music/35.mp3");
const sound9 = new Audio("./music/36.mp3");
const sound10 = new Audio("./music/37.mp3");
const sound11 = new Audio("./music/38.mp3");
const sound12 = new Audio("./music/39.mp3");
const sound13 = new Audio("./music/40.mp3");
const sound14 = new Audio("./music/41.mp3");
const sound15 = new Audio("./music/42.mp3");
const sound16 = new Audio("./music/43.mp3");
const sound17 = new Audio("./music/44.mp3");

document.addEventListener("keydown", function (elam) {
  h1.innerHTML = `${elam.key}`;
  if (elam.code == "KeyC") {
    sound1.play();
    document.querySelector("#KeyC").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyC").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad2") {
    sound2.play();

    document.querySelector("#Numpad2").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad2").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyD") {
    sound3.play();
    document.querySelector("#KeyD").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyD").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad3") {
    sound4.play();

    document.querySelector("#Numpad3").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad3").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyE") {
    sound5.play();
    document.querySelector("#KeyE").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyE").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyF") {
    sound6.play();
    document.querySelector("#KeyF").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyF").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad4") {
    sound7.play();
    document.querySelector("#Numpad4").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad4").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyG") {
    sound8.play();
    document.querySelector("#KeyG").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyG").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad5") {
    sound9.play();
    document.querySelector("#Numpad5").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad5").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyH") {
    sound10.play();
    document.querySelector("#KeyH").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyH").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad6") {
    sound11.play();
    document.querySelector("#Numpad6").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad6").style.backgroundColor = "black"; // restore opacity
    }, 2000);
  } else if (elam.code == "KeyI") {
    sound12.play();
    document.querySelector("#KeyI").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyI").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyJ") {
    sound13.play();
    document.querySelector("#KeyJ").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyJ").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad7") {
    sound14.play();
    document.querySelector("#Numpad7").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad7").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyK") {
    sound15.play();
    document.querySelector("#KeyK").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyK").style.backgroundColor = "white"; // restore opacity
    }, 200);
  } else if (elam.code == "Numpad8") {
    sound16.play();
    document.querySelector("#Numpad8").style.backgroundColor =
      "rgb(24, 24, 24)";

    setTimeout(function () {
      document.querySelector("#Numpad8").style.backgroundColor = "black"; // restore opacity
    }, 200);
  } else if (elam.code == "KeyL") {
    sound17.play();
    document.querySelector("#KeyL").style.backgroundColor =
      "rgb(196, 187, 187)";

    setTimeout(function () {
      document.querySelector("#KeyL").style.backgroundColor = "white"; // restore opacity
    }, 200);
  }
});
