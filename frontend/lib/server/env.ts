const env = {
  PRODUCT_SERVICE_URL: process.env.PRODUCT_SERVICE_URL ?? 'http://localhost:3001',
  ORDER_SERVICE_URL: process.env.ORDER_SERVICE_URL ?? 'http://localhost:3002',
  USER_SERVICE_URL: process.env.USER_SERVICE_URL ?? 'http://localhost:3003',
  SERVICE_API_KEY: process.env.SERVICE_API_KEY ?? '',
  JWT_SECRET: process.env.JWT_SECRET ?? '',
};

export const serverEnv = env;
