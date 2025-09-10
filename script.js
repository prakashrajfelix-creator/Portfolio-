<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Webpage</title>
</head>
<body>
  <h1>Welcome to My Webpage</h1>
  <p>Enter your name and click the button:</p>

  <input type="text" id="nameInput" placeholder="Enter your name">
  <button onclick="sayHello()">Submit</button>

  <h2 id="message"></h2>

  <script>
    function sayHello() {
      let name = document.getElementById("nameInput").value;
      let message = document.getElementById("message");
      
      if (name.trim() === "") {
        message.innerText = "Please enter your name!";
        message.style.color = "red";
      } else {
        message.innerText = "Hello, " + name + "! Welcome!";
        message.style.color = "green";
      }
    }
  </script>
</body>
</html>
