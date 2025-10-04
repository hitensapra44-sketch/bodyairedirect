import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post("/cashfree/redirect", (req, res) => {
  const status = req.body.order_status || req.body.txStatus || "FAILED";
  const orderId = req.body.order_id || req.body.orderId || "";

  const deepLink = 'bodyai://payment?status=${encodeURIComponent(status)}&order_id=${encodeURIComponent(orderId)}';

  res.send(`
    <html>
      <body>
        <p>Redirecting to app...</p>
        <script>
          window.location.href = "${deepLink}";
          setTimeout(() => {
            document.body.innerHTML = "<p>If nothing happened, <a href='${deepLink}'>Click here to open app</a></p>";
          }, 500);
        </script>
      </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Redirect server running on port", PORT));