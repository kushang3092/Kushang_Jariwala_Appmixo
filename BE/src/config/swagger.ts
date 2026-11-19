
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Review Moderation API",
      version: "1.0.0",
      description:
        "API documentation for the Review Moderation application.",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server",
      },
    ],
    components: {
      schemas: {
        Review: {
          type: "object",
          properties: {
            _id: { type: "string", example: "673a1234567890abcdef1234" },
            prodId: { type: "string", example: "PROD-101" },
            author: { type: "string", example: "Kushang" },
            rating: { type: "number", example: 4 },
            description: {
              type: "string",
              example: "Excellent product!",
            },
            status: {
              type: "string",
              enum: ["pending", "approved", "rejected"],
              example: "pending",
            },
            riskScore: { type: "number", example: 15 },
            flags: {
              type: "array",
              items: { type: "string" },
              example: [],
            },
            moderatorReason: {
              type: "string",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
        CreateReview: {
          type: "object",
          required: ["prodId", "author", "rating", "text"],
          properties: {
            prodId: { type: "string", example: "PROD-101" },
            author: { type: "string", example: "Kushang" },
            rating: {
              type: "number",
              minimum: 1,
              maximum: 5,
              example: 4,
            },
            text: {
              type: "string",
              example: "Excellent product!",
            },
          },
        },
        UpdateReview: {
          type: "object",
          properties: {
            rating: {
              type: "number",
              minimum: 1,
              maximum: 5,
              example: 5,
            },
            text: {
              type: "string",
              example: "Updated review text",
            },
          },
        },
        RejectReview: {
          type: "object",
          required: ["moderatorReason"],
          properties: {
            moderatorReason: {
              type: "string",
              example: "Contains inappropriate content",
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: {
              type: "string",
              example: "Validation failed",
            },
          },
        },
      },
    },
  },
  apis: ["./src/modules/**/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
