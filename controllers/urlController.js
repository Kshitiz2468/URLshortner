const Url = require("../models/Url");
const { nanoid } = require("nanoid");

exports.shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    const shortCode = nanoid(6);

    const url = await Url.create({
      originalUrl,
      shortCode
    });

    res.json({
      shortUrl: `http://localhost:5000/${url.shortCode}`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.code
    });

    if (!url) {
      return res.status(404).json({
        message: "URL not found"
      });
    }

    return res.redirect(url.originalUrl);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};