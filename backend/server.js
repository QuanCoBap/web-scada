const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMTliYmI4Zi0yZDUzLTdmYTQtYWU0ZC0wMTBkOTJmYmIxYzgiLCJzY29wZXMiOlsidXNlcjpibG9jayIsImNvbmZpZzpyZWFkIiwiY29uZmlnOnVwZGF0ZSIsInJvbGU6ZGVsZXRlIiwicmVwb3J0OmV4cG9ydCIsInBlcm1pc3Npb246dXBkYXRlIiwidXNlcjpkZWxldGUiLCJhZ2VudDp1c2UiLCJ1c2VyOmFzc2lnbl9yb2xlIiwic2NhZGE6dmlld19hbGxsaW5lcyIsInVzZXI6Y3JlYXRlIiwicGVybWlzc2lvbjpjcmVhdGUiLCJyb2xlOnVwZGF0ZSIsInNjcmVlbjpyZWFkIiwicGVybWlzc2lvbjpkZWxldGUiLCJ1c2VyOnVwZGF0ZSIsInVzZXI6cmVhZCIsInNjYWRhOnZpZXdfbGluZTMiLCJzY2FkYTp2aWV3X2Zyb250ZW5kIiwic2NhZGE6dmlld19saW5lMSIsIm1vbml0b3I6dmlldyIsInBlcm1pc3Npb246cmVhZCIsInNjcmVlbjp1cGRhdGUiLCJzY2FkYTp2aWV3X2xpbmUyIiwicm9sZTpjcmVhdGUiLCJ1c2VyOnJlc2V0X3Bhc3N3b3JkIiwicmVwb3J0OnZpZXciLCJyb2xlOnJlYWQiXSwidG9rZW5fdmVyc2lvbiI6MSwiZXhwIjoxNzc5ODY4NDE0LCJ0eXBlIjoiYWNjZXNzIn0.slgGL6W9cfl8PKwmUVP6R3r8sagf7cf2TIJ-F_XzeS0";

// ==========================
// API TELEMETRY ALL LINES
// ==========================
app.get("/api/telemetry/:line", async (req, res) => {

    try {

        const line = req.params.line;

        const response = await axios.get(
            `http://nhatvietindustrial.ddns.net:1610/api/telemetry/line/${line}/current`,
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        res.json(response.data);

    } catch (error) {

        console.log(error.message);

        res.status(500).json({
            error: "Telemetry error"
        });
    }
});

app.listen(5000, () => {

    console.log("Server running on port 5000");
    console.log("API endpoint: http://localhost:5000/api/telemetry/:line");

});