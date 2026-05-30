const publicContent = (req, res) => {
  res.json({
    message: "Public Content"
  });
};

const userContent = (req, res) => {
  res.json({
    message: "User Content"
  });
};

const adminContent = (req, res) => {
  res.json({
    message: "Admin Content"
  });
};

module.exports = {
  publicContent,
  userContent,
  adminContent
};