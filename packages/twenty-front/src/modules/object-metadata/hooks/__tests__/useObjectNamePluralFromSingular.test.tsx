import { renderHook } from '@testing-library/react';
import { useObjectNamePluralFromSingular } from '@/object-metadata/hooks/useObjectNamePluralFromSingular';
import { JestObjectMetadataItemSetter } from '~/testing/jest/JestObjectMetadataItemSetter';

describe('useObjectNamePluralFromSingular', () => {
  it('should work as expected', async () => {
    const { result } = renderHook(
      () => useObjectNamePluralFromSingular({ objectNameSingular: 'person' }),
      {
        wrapper: ({ children }) => (
          <JestObjectMetadataItemSetter>
            {children}
          </JestObjectMetadataItemSetter>
        ),
      },
    );

    expect(result.current.objectNamePlural).toBe('people');
  });
});
