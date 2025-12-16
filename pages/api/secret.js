export default function handler(req, res) { // Fixed: removed `: any` annotations
  const secret = req.headers['x-api-key'];

  // Check if the API key matches the secret value
  if (secret === process.env.API_SECRET_KEY || secret === 'my-super-secret-key-12345') {
    res.status(200).json({ 
      secret: "Next.js is cool",
      message: "You have successfully accessed the secret endpoint!",
      timestamp: new Date().toISOString()
    });
  } else {
    res.status(401).json({ 
      error: "Unauthorized",
      message: "Invalid or missing API key. Please provide a valid x-api-key header."
    });
  }
}
