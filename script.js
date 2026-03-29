  function showCat() {
      var code = document.getElementById("status").value;
      var img = document.getElementById("cat");
    if (code === "") {
       alert("Please enter a status code!");
       return;
     }
      img.src = "https://http.cat/" + code + ".jpg";
      img.style.display = "block";
    }