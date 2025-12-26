const stripeController = (req, res) => {
  console.log(req.body);
  res.send('stripe payment');
};

module.exports = stripeController;
