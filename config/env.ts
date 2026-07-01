import dotenv from 'dotenv';

dotenv.config();

function getEnvVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Environment variable "${name}" is not defined. Please check your .env file.`
    );
  }

  return value;
}

export const env = {
  baseUrl: getEnvVariable('BASE_URL'),
};