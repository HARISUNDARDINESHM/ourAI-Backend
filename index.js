// Config & Middleware
import admin from './config/firebase.js';
import { errorHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.use(limiter);
app.use(cors());
app.use(express.json());

// Routes
import interviewRoutes from './routes/interviewRoutes.js';
import learningRoutes from './routes/learningRoutes.js';
import assessmentRoutes from './routes/assessmentRoutes.js';

app.use('/api/interview', interviewRoutes);
app.use('/api/learning', learningRoutes);
app.use('/api/assessment', assessmentRoutes);

// Global Error Handler
app.use(errorHandler);

// Basic Route
app.get('/', (req, res) => {
    res.send('AuraLearn Pro API is running with Startup-Level Architecture 🚀');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
