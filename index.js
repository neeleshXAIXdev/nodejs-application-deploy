import express from "express";

const app = express();
const PORT = process.env.PORT ?? 5500;

app.get("/", (req, res) => {
  res.json({
    message: "Server started",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
