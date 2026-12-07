const mongo = require('../db/mongo');

module.exports = mongo;
module.exports.initializeDatabase = mongo.initializeDatabase;
