const objectId = require("mongodb").ObjectId;
const validateObjectId = (req, res, next) => {
  if (!objectId.isValid(req.params.id)) {
     res.status(400).json({ error: `The ID (${req.params.id })is Invalid ID ` });
  } else {
    next();
  }
};
const raiseRecord404FoundError = (req,res) => {
  res.status(404).json({ error: "Record not found"+req.params.id });
}
const errorHandler = (err, req, res, next) => {
  res.status(500).json({ error: "Internal Server Error" });
}
module.exports = {validateObjectId, raiseRecord404FoundError,errorHandler};