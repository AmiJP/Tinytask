import express from 'express';
import { registerUser } from '../controller/registerUser';
import passport from 'passport';
import { isAuthenticated } from "../middleware/isAuthenticated";
import { getUser } from '../controller/getUser';
import { registerSchema, loginSchema } from '../schema';
import { validateBody } from '../middleware/validate';

const router = express.Router();

router.post("/register",validateBody(registerSchema), async (req, res) => {
    try {
    const { name, email, password } = req.body;
    const result = await registerUser(name, email, password);
    return res.status(201).json({ success: true, ...result });
  } catch (error: any) {
    console.error("Register error:", error.message);

    return res.status(error.status || 400).json({
      success: false,
      message: error.message || "Registration failed",
    });
  }
});


router.post("/login", validateBody(loginSchema),(req, res, next) => {
  passport.authenticate("local", (err: any, user: any, info: any) => {
    if (err) {
      return res.status(500).json({ message: "Authentication error", error: err.message });
    }

    if (!user) {
      return res.status(400).json({ message: info?.message || "Invalid credentials" });
    }

    req.logIn(user, (err) => {
      if (err) {
        return res.status(500).json({ message: "Login error", error: err.message });
      }

      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    });
  })(req, res, next);
});

router.get("/:id", isAuthenticated, async (req, res) => {
const userId = req.params.id;
  const result = await getUser(userId)
  res.send(result);
});

router.post("/logout", (req, res) => {
  if (!req.session) {
    return res.json({ message: "Already logged out" });
  }

  req.logout((err) => {
    if (err) {
      console.error("Logout error:", err);
      return res.status(500).json({ message: "Error logging out" });
    }

    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
        return res.status(500).json({ message: "Session destroy failed" });
      }

      res.clearCookie("connect.sid");
      res.json({ message: "Logout successful" });
    });
  });
});



export  { router as userRouter };
