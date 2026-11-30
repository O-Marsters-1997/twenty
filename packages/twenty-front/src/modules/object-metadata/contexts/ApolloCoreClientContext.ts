import type { ApolloClient } from '@apollo/client';
import { createContext } from 'react';

export const ApolloCoreClientContext = createContext<ApolloClient | null>(null);
