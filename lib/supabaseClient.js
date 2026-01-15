import { createClient } from "@supabase/supabase-js";

// Validate and get Supabase URL
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();

if (!supabaseUrl) {
  console.error(
    "❌ Missing NEXT_PUBLIC_SUPABASE_URL environment variable.\n" +
    "📝 Please add it to your .env.local file.\n" +
    "🔗 Get it from: Supabase Dashboard → Settings → API → Project URL\n" +
    "📋 Example: NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co"
  );
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL environment variable. Please set it in your .env.local file."
  );
}

// Validate URL format
try {
  const url = new URL(supabaseUrl);
  if (!url.protocol.startsWith("http")) {
    throw new Error("URL must use HTTP or HTTPS protocol");
  }
} catch (error) {
  console.error(
    "❌ Invalid NEXT_PUBLIC_SUPABASE_URL format.\n" +
    `📝 Current value: "${supabaseUrl}"\n` +
    "✅ Expected format: https://your-project-ref.supabase.co\n" +
    "🔗 Get it from: Supabase Dashboard → Settings → API → Project URL"
  );
  throw new Error(
    `Invalid NEXT_PUBLIC_SUPABASE_URL format: "${supabaseUrl}". Must be a valid HTTP or HTTPS URL.`
  );
}

// Use service role key for server-side operations (bypasses RLS)
// For client-side operations, use NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();

if (!supabaseKey) {
  console.error(
    "❌ Missing Supabase key.\n" +
    "📝 Please set either SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file.\n" +
    "🔗 Get it from: Supabase Dashboard → Settings → API\n" +
    "💡 SUPABASE_SERVICE_ROLE_KEY is recommended for server-side operations"
  );
  throw new Error(
    "Missing Supabase key. Please set either SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file."
  );
}

// Configure custom fetch to handle SSL certificate issues in development
// This is needed when Node.js rejects Supabase's SSL certificate
let customFetch = undefined;

if (typeof process !== "undefined" && process.versions?.node) {
  // Only in Node.js environment (server-side)
  const https = require("https");
  const http = require("http");
  
  // Create custom fetch with access to supabaseKey
  customFetch = (() => {
    const apiKey = supabaseKey; // Capture supabaseKey in closure
    
    return async (url, options = {}) => {
      return new Promise((resolve, reject) => {
        const urlObj = new URL(url);
        const isHttps = urlObj.protocol === "https:";
        const client = isHttps ? https : http;
        
        // Ensure API key is in headers (Supabase requires apikey header)
        const headers = {
          ...options.headers,
          // Supabase expects the API key in the apikey header
          apikey: apiKey,
          // Also include Authorization header if present
          ...(options.headers?.Authorization && {
            Authorization: options.headers.Authorization,
          }),
        };
        
        const requestOptions = {
          hostname: urlObj.hostname,
          port: urlObj.port || (isHttps ? 443 : 80),
          path: urlObj.pathname + urlObj.search,
          method: options.method || "GET",
          headers: headers,
          // Handle SSL certificate issues in development
          // WARNING: Only use in development, never in production
          ...(isHttps && process.env.NODE_ENV === "development" && {
            rejectUnauthorized: false,
          }),
        };
        
        const req = client.request(requestOptions, (res) => {
          let data = "";
          res.on("data", (chunk) => {
            data += chunk;
          });
          res.on("end", () => {
            // Create a Headers-like object for compatibility
            const headersObj = {};
            Object.keys(res.headers).forEach(key => {
              headersObj[key] = res.headers[key];
            });
            
            const response = {
              ok: res.statusCode >= 200 && res.statusCode < 300,
              status: res.statusCode,
              statusText: res.statusMessage,
              statusCode: res.statusCode,
              json: async () => {
                try {
                  if (!data) return null;
                  return JSON.parse(data);
                } catch (e) {
                  console.error("Failed to parse JSON response:", data);
                  throw new Error(`Failed to parse JSON: ${data.substring(0, 100)}...`);
                }
              },
              text: async () => data || "",
              headers: {
                get: (name) => res.headers[name.toLowerCase()] || res.headers[name],
                has: (name) => !!res.headers[name.toLowerCase()] || !!res.headers[name],
                ...headersObj,
              },
            };
            resolve(response);
          });
        });
        
        req.on("error", reject);
        
        if (options.body) {
          req.write(options.body);
        }
        
        req.end();
      });
    };
  })();
}

// Create Supabase client with proper configuration
const clientOptions = {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
};

// Only use custom fetch if we're in Node.js and have SSL issues
if (customFetch && typeof process !== "undefined" && process.versions?.node) {
  clientOptions.global = {
    fetch: customFetch,
  };
}

export const supabase = createClient(
  supabaseUrl,
  supabaseKey,
  clientOptions
);

// Test the connection on initialization (in development)
if (process.env.NODE_ENV === "development") {
  console.log("✅ Supabase client initialized");
  console.log("📍 URL:", supabaseUrl.substring(0, 30) + "...");
  console.log("🔑 Key:", supabaseKey ? `${supabaseKey.substring(0, 20)}...` : "Missing");
}
