const express = require("express");
const path = require("path");

const app = express();

// ambil file hasil build flutter
app.use(express.static(path.join(__dirname, "build")));

// kalau refresh atau route lain tetap ke index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// port Railway
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});