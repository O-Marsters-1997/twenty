import { useApolloClient } from '@apollo/client/react';
import { useContext } from 'react';
import { ApolloCoreClientContext } from '@/object-metadata/contexts/ApolloCoreClientContext';

export const useApolloCoreClient = () => {
  const apolloCoreClient = useContext(ApolloCoreClientContext);
  const apolloClient = useApolloClient();

  if (process.env.NODE_ENV === 'test') {
    return apolloClient;
  }

  if (!apolloCoreClient) {
    throw new Error('ApolloCoreClient not found');
  }

  return apolloCoreClient;
};
