declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: string;
      DB_NAME: string;
      DB_USER: string;
      DB_PASSWORD: string;
      HOST: string;
      DB_DIALECT: "postgres";
      JWT_SECRET: string;
      JWT_REFRESH: string;
      SECRET_ENCRIPT: string;
      FRONTEND_URL: string;
      NODE_ENV: "development" | "production" | "test";
    }
  }
}

export {};
