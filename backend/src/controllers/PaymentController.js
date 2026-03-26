const postPayment = (req, res) => {
  res.json({ message: "This is payment post request." });
};
const getPayment = (req, res) => {
  res.json({ message: "This is payment get request." });
};
export { postPayment, getPayment };
