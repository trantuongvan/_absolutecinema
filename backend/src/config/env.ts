export interface BackendEnv {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  corsOrigin: string;
  databaseUrl: string;
  jwtSecret: string;
  tmdbApiKey?: string;
}

export const env: BackendEnv = {
  nodeEnv: (process.env.NODE_ENV as BackendEnv['nodeEnv']) || 'development',
  port: Number(process.env.PORT || 4000),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || '',
  jwtSecret: process.env.JWT_SECRET || 'replace-in-production',
  tmdbApiKey: process.env.TMDB_API_KEY,
};
