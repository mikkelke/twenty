import { act, renderHook } from '@testing-library/react';
import { createStore, Provider } from 'jotai';
import { type ReactNode } from 'react';

import { useNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSectionVisibleItems';

const ITEMS = ['a', 'b', 'c', 'd'];

const renderVisibleItems = ({
  visibleItemLimit,
}: {
  visibleItemLimit: number | null;
}) =>
  renderHook(
    () =>
      useNavigationSectionVisibleItems({
        navigationSectionId: 'section',
        items: ITEMS,
        visibleItemLimit,
      }),
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <Provider store={createStore()}>{children}</Provider>
      ),
    },
  );

describe('useNavigationSectionVisibleItems', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows the first items up to the limit, then all of them once expanded', () => {
    const { result } = renderVisibleItems({ visibleItemLimit: 2 });

    expect(result.current.visibleItems).toEqual(['a', 'b']);
    expect(result.current.hasHiddenItems).toBe(true);

    act(() => result.current.toggleShowingAllItems());

    expect(result.current.visibleItems).toEqual(ITEMS);
    expect(result.current.isShowingAllItems).toBe(true);
  });
});
