const connectDatabase = require("./src/db/db");
const app = require("./src/app");

let dbConnectionPromise;

module.exports = async (req, res) => {
    try {
        if (!dbConnectionPromise) {
            dbConnectionPromise = connectDatabase();
        }

        await dbConnectionPromise;

        return app(req, res);
    } catch (error) {
        console.error("Database Connection Error:", error);

        dbConnectionPromise = null;

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};