const axios = require("axios");

exports.handler = async function (event, context) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: headers,
      body: ""
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: headers,
      body: "Method Not Allowed, use POST",
    };
  }

  console.log("Received event body:", event.body);

  let requestBody;
  try {
    requestBody = JSON.parse(event.body);
  } catch (parseError) {
    console.error("Error parsing request body:", parseError);
    return {
      statusCode: 400,
      headers: headers,
      body: "Invalid JSON",
    };
  }

  const { name, subject, description, email, category, text } = requestBody;

  if (!name || !subject || !description || !email || !category || !text) {
    return {
      statusCode: 400,
      headers: headers,
      body: "Missing required fields",
    };
  }

  console.log("Sending request to API with data:", { name, subject, description, email, category, text });

  try {
    const response = await axios.post(
      "/api/1.1/json/tickets/",
      { name, subject, description, email, category, text },
      {
        auth: {
          username: "",
          password: "",
        },
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 20000 // Set timeout to 20 seconds
      }
    );

    console.log("API response:", response.data);

    return {
      statusCode: 200,
      headers: headers,
      body: JSON.stringify(response.data),
    };
  } catch (error) {
    console.error("Error during API call:", error);

    if (error.response) {
      console.error("Error response data:", error.response.data);
      console.error("Error response status:", error.response.status);
      console.error("Error response headers:", error.response.headers);
      return {
        statusCode: error.response.status,
        headers: headers,
        body: JSON.stringify(error.response.data),
      };
    } else if (error.request) {
      console.error("Error request data:", error.request);
      return {
        statusCode: 500,
        headers: headers,
        body: "No response received from the API",
      };
    } else {
      console.error("Error message:", error.message);
      return {
        statusCode: 500,
        headers: headers,
        body: "Error creating ticket",
      };
    }
  }
};