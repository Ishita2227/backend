const express = require("express");
const app = express();
app.get("/ishu", (req, res) => {
// "/ " is the root route of the application. When a GET request is made to this route, the callback function is executed, which sends a response back to the client.
  res.send("radha ramanam hare hare.............");
});

app.listen(3000);