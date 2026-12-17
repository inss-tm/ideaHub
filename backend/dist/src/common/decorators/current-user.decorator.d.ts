import { User } from '@prisma/client';
export type SafeUser = Omit<User, 'passwordHash'>;
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
