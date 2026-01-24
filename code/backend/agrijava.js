function showMap() {
    window.open("map.html"); 
  }
function wheather(){
  window.open("webindex.html")
}


      let images = ["a1.jpg", "a2.avif", "a3.jpeg","farmerphoto3.jpg"];
      let index = 0;
      let imgElement;

      function changeImage() {
          imgElement.style.opacity = 0; 
          setTimeout(() => {
              index = (index + 1) % images.length;
              imgElement.src = images[index];
              imgElement.style.opacity = 1; 
          }, 1000);
      }

      window.onload = function () {
          imgElement = document.getElementById("changingImage");
          setInterval(changeImage, 5000);
      };
