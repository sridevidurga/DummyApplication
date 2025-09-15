import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB
mongoose.connect('mongodb://localhost:27017/selva', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected '))
.catch((err) => console.log('MongoDB connection error ', err));



// ✅ Create Mongoose Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  address: String,
  phone: String,
});

// ✅ POST route to receive form data
const User = mongoose.model('User', userSchema);

// ✅ Route: Register a new user
app.post('/Registerpage', async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;

    // ✅ Check for missing fields
    if (!name || !email || !password || !address || !phone) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);


    // ✅ Save user to MongoDB
    const newUser = new User({ name, email, password: hashedPassword, address, phone });
    await newUser.save();

    res.status(200).json({ message:'User registered successfully with encrypted password' });
  
  } catch (error) {
    console.error(' Registration error:', error);
    res.status(500).json({ message: ' Internal server error' });
  }
});

// ✅ Route: Login user

app.post('/Loginpage', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Incoming login data:", email, password);

    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found in DB");
      return res.status(404).json({ message: 'User not found. Please register first.' });
    }

    console.log("User from DB:", user);
    console.log("DB password:", user.password);
    console.log("Entered password:", password);

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match result:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({ message: 'Login successful', user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// User profile route

app.get('/user', async (req, res) => {
  const { email, password } = req.query;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const { password: _, ...userWithoutPassword } = user._doc;
    res.json(userWithoutPassword);
  } catch (err) {
    console.error("Error in /user route:", err);
    res.status(500).json({ message: "Server error" });
  }
});




// ✅ Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
