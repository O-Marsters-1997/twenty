import { renderHook } from '@testing-library/react';
import { useObjectNameSingularFromPlural } from '@/object-metadata/hooks/useObjectNameSingularFromPlural';
import { JestObjectMetadataItemSetter } from '~/testing/jest/JestObjectMetadataItemSetter';

describe('useObjectNameSingularFromPlural', () => {
  it('should work as expected', async () => {
    const { result } = renderHook(
      () => useObjectNameSingularFromPlural({ objectNamePlural: 'people' }),
      {
        wrapper: ({ children }) => (
          <JestObjectMetadataItemSetter>
            {children}
          </JestObjectMetadataItemSetter>
        ),
      },
    );

    expect(result.current.objectNameSingular).toBe('person');
  });
});
