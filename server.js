const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ===== DATA DEMO =====
let data = {
  temp: 28.5,
  tds: 120,
  ec: 0.45,
  salt: 1.2,
  ph: 7.6,
  motorRunning: false,
  isAlarm: false,
  updatedAt: Date.now(),
};

// ===== NGƯỠNG =====
const LIMITS = {
  TEMP_MIN: 22, TEMP_MAX: 30,
  TDS_MIN: 50, TDS_MAX: 500,
  EC_MIN: 0.2, EC_MAX: 1.0,
  SALT_MAX: 2.0,
  PH_MIN: 7.0, PH_MAX: 8.5
};

function computeAlarm(d) {
  return (
    d.temp < LIMITS.TEMP_MIN || d.temp > LIMITS.TEMP_MAX ||
    d.tds  < LIMITS.TDS_MIN  || d.tds  > LIMITS.TDS_MAX  ||
    d.ec   < LIMITS.EC_MIN   || d.ec   > LIMITS.EC_MAX   ||
    d.salt > LIMITS.SALT_MAX ||
    d.ph   < LIMITS.PH_MIN   || d.ph   > LIMITS.PH_MAX
  );
}

// ===== API =====
app.get("/api/data", (req, res) => {
  res.json({ ...data, limits: LIMITS });
});

app.post("/api/relay/toggle", (req, res) => {
  data.motorRunning = !data.motorRunning;
  res.json({ ok: true, motorRunning: data.motorRunning });
});

// ===== HOME =====
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ===== START =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
