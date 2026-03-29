exports.signup = async (req, res) => {
  try {
    console.log("Signup API hit");
    console.log(req.body);

    const { name, email, password } = req.body;
    const cors = require("cors");

    const app = express();

    app.use(express.json());
    app.use(cors());
    app.use("/api/auth", authRoutes);

    app.get("/", (req, res) => {
      res.send("Backend is running 🚀");
    });

    module.exports = app;