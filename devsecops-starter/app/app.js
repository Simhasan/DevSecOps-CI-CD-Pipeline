import express from 'express';
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  res.status(200).json({status: 'ok', message: 'Hello from DevSecOps sample!'});
});

const server = app.listen(PORT, () => {
  console.log(`Sample app listening on port ${PORT}`);
});

export default server;
