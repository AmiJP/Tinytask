import express from 'express';
import session from 'express-session';
import { userRouter } from './route/user.route';
import passport from './config/passportConfig';
import { taskRouter } from './route/task.route';
import { rateLimit } from 'express-rate-limit'
import { shareRouter } from './route/share.route';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from "./middleware/requestLogger";
import logger from "./utils/logger";
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // allow cookies / session
  })
);


const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
})

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // only 10 auth attempts per 15 min per IP
  message: "Too many login/register attempts. Try again later.",
});


const taskLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20, // 20 writes per minute per IP
  message: "Too many write operations. Slow down!",
});


app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);
app.use(requestLogger)
app.use(passport.initialize());
app.use(passport.session());
app.use("/user", authLimiter, userRouter);
app.use("/task", taskLimiter, taskRouter);
app.use("/share",shareRouter)
app.use(errorHandler as any)

app.use((err: any, req: any, res: any, next: any) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    userId: (req.user as any)?.id || "guest",
  });
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});



