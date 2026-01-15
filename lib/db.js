import pg from "pg";
const { Pool } = pg;

let pool = null;

const getPool = () => {
  if (!pool) {
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL environment variable is not set. Please check your .env.local file."
      );
    }

    const connectionString = process.env.DATABASE_URL;

    // Validate connection string format
    if (!connectionString.startsWith("postgresql://")) {
      throw new Error(
        "Invalid DATABASE_URL format. It should start with 'postgresql://'"
      );
    }

    // For Supabase, prefer connection pooler (port 6543) over direct connection (port 5432)
    const isSupabase = connectionString.includes("supabase");
    
    pool = new Pool({
      connectionString: connectionString,
      ssl: isSupabase ? { rejectUnauthorized: false } : false,
      // Add connection timeout
      connectionTimeoutMillis: 10000,
      // Add query timeout
      query_timeout: 10000,
    });

    // Test connection on pool creation
    pool.on("error", (err) => {
      console.error("Unexpected database pool error:", err);
    });
  }

  return pool;
};

export const query = async (text, params) => {
  const pool = getPool();
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log("Executed query", { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error("Database query error", { text, error: error.message });
    throw error;
  }
};

export const closePool = async () => {
  if (pool) {
    await pool.end();
    pool = null;
  }
};
