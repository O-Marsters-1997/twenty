import { act, renderHook } from '@testing-library/react';
import {
  findManyCommandMenuItemsQuery,
  findManyNavigationMenuItemsQuery,
  findManyViewsQuery,
  query,
  responseData,
  variables,
} from '@/object-metadata/hooks/__mocks__/useCreateOneObjectMetadataItem';
import {
  query as findManyObjectMetadataItemsQuery,
  responseData as findManyObjectMetadataItemsResponseData,
} from '@/object-metadata/hooks/__mocks__/useFindManyObjectMetadataItems';
import { jestExpectSuccessfulMetadataRequestResult } from '@/object-metadata/hooks/__tests__/utils/jest-expect-metadata-request-status.util';
import { useCreateOneObjectMetadataItem } from '@/object-metadata/hooks/useCreateOneObjectMetadataItem';
import { GetCurrentUserDocument } from '~/generated-metadata/graphql';
import { getJestMetadataAndApolloMocksWrapper } from '~/testing/jest/getJestMetadataAndApolloMocksWrapper';
import { mockedUserData } from '~/testing/mock-data/users';

const mocks = [
  {
    request: {
      query,
      variables,
    },
    result: jest.fn(() => ({
      data: {
        createOneObject: responseData,
      },
    })),
  },
  {
    request: {
      query: GetCurrentUserDocument,
      variables: {},
    },
    result: jest.fn(() => ({
      data: {
        currentUser: mockedUserData,
      },
    })),
  },
  {
    request: {
      query: findManyObjectMetadataItemsQuery,
      variables: {},
    },
    result: jest.fn(() => ({
      data: findManyObjectMetadataItemsResponseData,
    })),
  },
  {
    request: {
      query: findManyViewsQuery,
      variables: {
        objectMetadataId: responseData.id,
      },
    },
    result: jest.fn(() => ({
      data: {
        getViews: [],
      },
    })),
  },
  {
    request: {
      query: findManyNavigationMenuItemsQuery,
      variables: {},
    },
    result: jest.fn(() => ({
      data: {
        navigationMenuItems: [],
      },
    })),
  },
  {
    request: {
      query: findManyCommandMenuItemsQuery,
      variables: {},
    },
    result: jest.fn(() => ({
      data: {
        commandMenuItems: [],
      },
    })),
  },
];

const Wrapper = getJestMetadataAndApolloMocksWrapper({
  apolloMocks: mocks,
});

describe('useCreateOneObjectMetadataItem', () => {
  it('should work as expected', async () => {
    const { result } = renderHook(() => useCreateOneObjectMetadataItem(), {
      wrapper: Wrapper,
    });

    await act(async () => {
      const res = await result.current.createOneObjectMetadataItem({
        icon: 'IconPlus',
        labelPlural: 'View Filters',
        labelSingular: 'View Filter',
        namePlural: 'viewFilters',
        nameSingular: 'viewFilter',
      });
      jestExpectSuccessfulMetadataRequestResult(res);
      expect(res.response).toEqual({ data: { createOneObject: responseData } });
    });
  });
});
