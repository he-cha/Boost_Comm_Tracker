const mongoose = require("mongoose");

const DummySchema = new mongoose.Schema({
    name: String,
    value: Number
});

module.exports = mongoose.model("Dummy", DummySchema);
