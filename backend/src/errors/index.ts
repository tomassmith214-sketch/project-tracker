import { AppError } from './AppError';

export { AppError } from './AppError';

export const notFound = (resource: string) =>
  new AppError(`${resource} not found`, 404, 'NOT_FOUND');

export const forbidden = (message: string) =>
  new AppError(message, 403, 'FORBIDDEN');

export const badRequest = (message: string) =>
  new AppError(message, 400, 'BAD_REQUEST');
