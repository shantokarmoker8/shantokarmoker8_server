const swaggerDocument = {
  openapi: "3.0.3",

  info: {
    title: "Shanto Karmoker Portfolio API",
    version: "1.0.0",
    description:
      "REST API documentation for Shanto Karmoker Portfolio Backend.",
  },

  servers: [
    {
      url: "https://shantokarmoker8-server.vercel.app",
      description: "Production Server",
    },
    {
      url: "http://localhost:4000",
      description: "Local Development Server",
    },
  ],

  tags: [
    { name: "Projects", description: "Portfolio project management" },
    { name: "Blogs", description: "Blog management" },
    { name: "Comments", description: "Blog comment management" },
    { name: "Contacts", description: "Contact message management" },
    { name: "Skills", description: "Portfolio skills management" },
    { name: "Experiences", description: "Work experience management" },
    { name: "Education", description: "Education management" },
    { name: "Dashboard", description: "Admin dashboard statistics" },
    { name: "Authentication", description: "User authentication" },
  ],

  components: {
    securitySchemes: {
      sessionCookie: {
        type: "apiKey",
        in: "cookie",
        name: "better-auth.session_token",
        description: "Better Auth session cookie.",
      },
    },

    parameters: {
      id: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "string", format: "uuid" },
      },
    },

    schemas: {
      Error: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string", example: "Validation failed" },
        },
      },

      ProjectInput: {
        type: "object",
        required: ["title", "slug", "short_description"],
        properties: {
          title: { type: "string", maxLength: 150 },
          slug: { type: "string", maxLength: 180 },
          short_description: { type: "string", maxLength: 300 },
          description: { type: "string" },
          thumbnail_url: { type: "string", format: "uri" },
          live_url: { type: "string", format: "uri" },
          github_url: { type: "string", format: "uri" },
          tech_stack: {
            type: "array",
            items: { type: "string" },
            default: [],
          },
          is_featured: { type: "boolean", default: false },
          status: {
            type: "string",
            enum: ["draft", "published"],
            default: "draft",
          },
          sort_order: { type: "integer", default: 0 },
        },
      },

      BlogInput: {
        type: "object",
        required: ["title", "slug", "excerpt", "content"],
        properties: {
          title: { type: "string", maxLength: 180 },
          slug: { type: "string", maxLength: 200 },
          excerpt: { type: "string", maxLength: 400 },
          content: { type: "string" },
          cover_image_url: { type: "string", format: "uri" },
          tags: {
            type: "array",
            items: { type: "string" },
            default: [],
          },
          is_featured: { type: "boolean", default: false },
          status: {
            type: "string",
            enum: ["draft", "published"],
            default: "draft",
          },
        },
      },

      CommentInput: {
        type: "object",
        required: ["blog_id", "content"],
        properties: {
          blog_id: { type: "string", format: "uuid" },
          content: { type: "string", minLength: 1, maxLength: 2000 },
        },
      },

      ContactInput: {
        type: "object",
        required: ["name", "email", "subject", "message"],
        properties: {
          name: { type: "string", minLength: 2, maxLength: 100 },
          email: { type: "string", format: "email", maxLength: 255 },
          subject: { type: "string", minLength: 3, maxLength: 200 },
          message: { type: "string", minLength: 10, maxLength: 5000 },
        },
      },

      SkillInput: {
        type: "object",
        required: ["name", "category"],
        properties: {
          name: { type: "string", minLength: 2, maxLength: 100 },
          category: { type: "string", minLength: 2, maxLength: 50 },
          proficiency: {
            type: "string",
            enum: ["beginner", "intermediate", "advanced"],
            default: "intermediate",
          },
          is_featured: { type: "boolean", default: false },
          sort_order: { type: "integer", default: 0 },
        },
      },

      ExperienceInput: {
        type: "object",
        required: [
          "company",
          "designation",
          "employment_type",
          "start_date",
          "description",
        ],
        properties: {
          company: { type: "string", minLength: 2, maxLength: 150 },
          designation: { type: "string", minLength: 2, maxLength: 150 },
          employment_type: {
            type: "string",
            enum: [
              "full_time",
              "part_time",
              "internship",
              "contract",
              "freelance",
            ],
          },
          location: { type: "string", nullable: true, maxLength: 150 },
          start_date: { type: "string", format: "date" },
          end_date: { type: "string", format: "date", nullable: true },
          is_current: { type: "boolean", default: false },
          description: { type: "string", minLength: 10 },
          sort_order: { type: "integer", default: 0 },
        },
      },

      EducationInput: {
        type: "object",
        required: ["institution", "degree", "field_of_study", "start_date"],
        properties: {
          institution: { type: "string", minLength: 2, maxLength: 200 },
          degree: { type: "string", minLength: 2, maxLength: 150 },
          field_of_study: { type: "string", minLength: 2, maxLength: 150 },
          location: { type: "string", nullable: true, maxLength: 150 },
          start_date: { type: "string", format: "date" },
          end_date: { type: "string", format: "date", nullable: true },
          is_current: { type: "boolean", default: false },
          grade: { type: "string", nullable: true, maxLength: 50 },
          description: { type: "string", nullable: true, maxLength: 5000 },
          sort_order: { type: "integer", default: 0 },
        },
      },

      ContactStatus: {
        type: "object",
        required: ["status"],
        properties: {
          status: {
            type: "string",
            enum: ["new", "read", "replied"],
          },
        },
      },

      CommentModeration: {
        type: "object",
        required: ["status"],
        properties: {
          status: {
            type: "string",
            enum: ["approved", "rejected"],
          },
        },
      },

      SignInInput: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", format: "password" },
        },
      },
    },
  },

  paths: {
    // Projects
    "/api/v1/projects": {
      get: {
        tags: ["Projects"],
        summary: "Get all published projects",
        responses: {
          "200": { description: "Projects retrieved successfully" },
        },
      },

      post: {
        tags: ["Projects"],
        summary: "Create a project (Admin)",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProjectInput" },
            },
          },
        },
        responses: {
          "201": { description: "Project created successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/projects/{id}": {
      get: {
        tags: ["Projects"],
        summary: "Get a project by ID",
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Project retrieved successfully" },
          "404": { description: "Project not found" },
        },
      },

      patch: {
        tags: ["Projects"],
        summary: "Update a project (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                minProperties: 1,
                properties: {
                  title: { type: "string" },
                  slug: { type: "string" },
                  short_description: { type: "string" },
                  description: { type: "string" },
                  thumbnail_url: { type: "string", format: "uri" },
                  live_url: { type: "string", format: "uri" },
                  github_url: { type: "string", format: "uri" },
                  tech_stack: {
                    type: "array",
                    items: { type: "string" },
                  },
                  is_featured: { type: "boolean" },
                  status: { type: "string", enum: ["draft", "published"] },
                  sort_order: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Project updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Project not found" },
        },
      },

      delete: {
        tags: ["Projects"],
        summary: "Delete a project (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Project deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Project not found" },
        },
      },
    },

    // Blogs
    "/api/v1/blogs": {
      get: {
        tags: ["Blogs"],
        summary: "Get all published blogs",
        responses: {
          "200": { description: "Blogs retrieved successfully" },
        },
      },

      post: {
        tags: ["Blogs"],
        summary: "Create a blog (Admin)",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BlogInput" },
            },
          },
        },
        responses: {
          "201": { description: "Blog created successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/blogs/{slug}": {
      get: {
        tags: ["Blogs"],
        summary: "Get a published blog by slug",
        parameters: [
          {
            name: "slug",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": { description: "Blog retrieved successfully" },
          "404": { description: "Blog not found" },
        },
      },
    },

    "/api/v1/blogs/{id}": {
      patch: {
        tags: ["Blogs"],
        summary: "Update a blog (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                minProperties: 1,
                properties: {
                  title: { type: "string" },
                  slug: { type: "string" },
                  excerpt: { type: "string" },
                  content: { type: "string" },
                  cover_image_url: { type: "string", format: "uri" },
                  tags: { type: "array", items: { type: "string" } },
                  is_featured: { type: "boolean" },
                  status: { type: "string", enum: ["draft", "published"] },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Blog updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Blog not found" },
        },
      },

      delete: {
        tags: ["Blogs"],
        summary: "Delete a blog (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Blog deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Blog not found" },
        },
      },
    },

    // Comments
    "/api/v1/comments/blog/{blogId}": {
      get: {
        tags: ["Comments"],
        summary: "Get approved comments by blog ID",
        parameters: [
          {
            name: "blogId",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          "200": { description: "Comments retrieved successfully" },
        },
      },
    },

    "/api/v1/comments": {
      post: {
        tags: ["Comments"],
        summary: "Submit a comment",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CommentInput" },
            },
          },
        },
        responses: {
          "201": { description: "Comment submitted successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "404": { description: "Published blog not found" },
        },
      },
    },

    "/api/v1/comments/{id}": {
      patch: {
        tags: ["Comments"],
        summary: "Update your own comment",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["content"],
                properties: {
                  content: { type: "string", minLength: 1, maxLength: 2000 },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Comment updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "404": { description: "Comment not found" },
        },
      },

      delete: {
        tags: ["Comments"],
        summary: "Delete your own comment",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Comment deleted successfully" },
          "401": { description: "Authentication required" },
          "404": { description: "Comment not found" },
        },
      },
    },

    "/api/v1/comments/admin/all": {
      get: {
        tags: ["Comments"],
        summary: "Get all comments (Admin)",
        security: [{ sessionCookie: [] }],
        responses: {
          "200": { description: "All comments retrieved successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/comments/admin/{id}/moderate": {
      patch: {
        tags: ["Comments"],
        summary: "Approve or reject a comment (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CommentModeration" },
            },
          },
        },
        responses: {
          "200": { description: "Comment moderation updated" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Comment not found" },
        },
      },
    },

    "/api/v1/comments/admin/{id}": {
      delete: {
        tags: ["Comments"],
        summary: "Delete any comment (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Comment deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Comment not found" },
        },
      },
    },

    // Contacts
    "/api/v1/contacts": {
      post: {
        tags: ["Contacts"],
        summary: "Send a contact message",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ContactInput" },
            },
          },
        },
        responses: {
          "201": { description: "Message sent successfully" },
          "400": { description: "Validation failed" },
        },
      },

      get: {
        tags: ["Contacts"],
        summary: "Get all contact messages (Admin)",
        security: [{ sessionCookie: [] }],
        responses: {
          "200": { description: "Contact messages retrieved successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/contacts/{id}": {
      get: {
        tags: ["Contacts"],
        summary: "Get a contact message (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Contact message retrieved successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Contact message not found" },
        },
      },

      delete: {
        tags: ["Contacts"],
        summary: "Delete a contact message (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Contact message deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Contact message not found" },
        },
      },
    },

    "/api/v1/contacts/{id}/status": {
      patch: {
        tags: ["Contacts"],
        summary: "Update contact message status (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ContactStatus" },
            },
          },
        },
        responses: {
          "200": { description: "Contact status updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Contact message not found" },
        },
      },
    },

    // Skills
    "/api/v1/skills": {
      get: {
        tags: ["Skills"],
        summary: "Get all skills",
        responses: {
          "200": { description: "Skills retrieved successfully" },
        },
      },

      post: {
        tags: ["Skills"],
        summary: "Create a skill (Admin)",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/SkillInput" },
            },
          },
        },
        responses: {
          "201": { description: "Skill created successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/skills/{id}": {
      patch: {
        tags: ["Skills"],
        summary: "Update a skill (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                minProperties: 1,
                properties: {
                  name: { type: "string" },
                  category: { type: "string" },
                  proficiency: {
                    type: "string",
                    enum: ["beginner", "intermediate", "advanced"],
                  },
                  is_featured: { type: "boolean" },
                  sort_order: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Skill updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Skill not found" },
        },
      },

      delete: {
        tags: ["Skills"],
        summary: "Delete a skill (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Skill deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Skill not found" },
        },
      },
    },

    // Experiences
    "/api/v1/experiences": {
      get: {
        tags: ["Experiences"],
        summary: "Get all experiences",
        responses: {
          "200": { description: "Experiences retrieved successfully" },
        },
      },

      post: {
        tags: ["Experiences"],
        summary: "Create an experience (Admin)",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ExperienceInput" },
            },
          },
        },
        responses: {
          "201": { description: "Experience created successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/experiences/{id}": {
      patch: {
        tags: ["Experiences"],
        summary: "Update an experience (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                minProperties: 1,
                properties: {
                  company: { type: "string" },
                  designation: { type: "string" },
                  employment_type: {
                    type: "string",
                    enum: [
                      "full_time",
                      "part_time",
                      "internship",
                      "contract",
                      "freelance",
                    ],
                  },
                  location: { type: "string", nullable: true },
                  start_date: { type: "string", format: "date" },
                  end_date: { type: "string", format: "date", nullable: true },
                  is_current: { type: "boolean" },
                  description: { type: "string" },
                  sort_order: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Experience updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Experience not found" },
        },
      },

      delete: {
        tags: ["Experiences"],
        summary: "Delete an experience (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Experience deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Experience not found" },
        },
      },
    },

    // Education
    "/api/v1/education": {
      get: {
        tags: ["Education"],
        summary: "Get all education records",
        responses: {
          "200": { description: "Education records retrieved successfully" },
        },
      },

      post: {
        tags: ["Education"],
        summary: "Create an education record (Admin)",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/EducationInput" },
            },
          },
        },
        responses: {
          "201": { description: "Education record created successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    "/api/v1/education/{id}": {
      patch: {
        tags: ["Education"],
        summary: "Update an education record (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                minProperties: 1,
                properties: {
                  institution: { type: "string" },
                  degree: { type: "string" },
                  field_of_study: { type: "string" },
                  location: { type: "string", nullable: true },
                  start_date: { type: "string", format: "date" },
                  end_date: { type: "string", format: "date", nullable: true },
                  is_current: { type: "boolean" },
                  grade: { type: "string", nullable: true },
                  description: { type: "string", nullable: true },
                  sort_order: { type: "integer" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Education record updated successfully" },
          "400": { description: "Validation failed" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Education record not found" },
        },
      },

      delete: {
        tags: ["Education"],
        summary: "Delete an education record (Admin)",
        security: [{ sessionCookie: [] }],
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": { description: "Education record deleted successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
          "404": { description: "Education record not found" },
        },
      },
    },

    // Dashboard
    "/api/v1/dashboard/stats": {
      get: {
        tags: ["Dashboard"],
        summary: "Get dashboard statistics (Admin)",
        security: [{ sessionCookie: [] }],
        responses: {
          "200": { description: "Dashboard statistics retrieved successfully" },
          "401": { description: "Authentication required" },
          "403": { description: "Admin permission required" },
        },
      },
    },

    // Authentication
    "/api/auth/sign-in/email": {
      post: {
        tags: ["Authentication"],
        summary: "Sign in with email and password",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/SignInInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Sign in successful. Session cookie is issued.",
          },
          "401": { description: "Invalid email or password" },
          "429": { description: "Too many login attempts" },
        },
      },
    },

    "/api/auth/sign-out": {
      post: {
        tags: ["Authentication"],
        summary: "Sign out",
        security: [{ sessionCookie: [] }],
        responses: {
          "200": { description: "Signed out successfully" },
          "401": { description: "Authentication required" },
        },
      },
    },
  },
};

export default swaggerDocument;
