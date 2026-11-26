import { getNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/utils/getNavigationSectionVisibleItems';

const ITEMS = ['a', 'b', 'c', 'd'];

describe('getNavigationSectionVisibleItems', () => {
  it('shows every item when there is no limit', () => {
    expect(
      getNavigationSectionVisibleItems({
        items: ITEMS,
        visibleItemLimit: null,
        hasMoreItemsToLoad: false,
        isShowingAllItems: false,
      }),
    ).toEqual({ visibleItems: ITEMS, hasHiddenItems: false });
  });

  it('shows the first items up to the limit', () => {
    expect(
      getNavigationSectionVisibleItems({
        items: ITEMS,
        visibleItemLimit: 2,
        hasMoreItemsToLoad: false,
        isShowingAllItems: false,
      }),
    ).toEqual({ visibleItems: ['a', 'b'], hasHiddenItems: true });
  });

  it('shows every item once expanded', () => {
    expect(
      getNavigationSectionVisibleItems({
        items: ITEMS,
        visibleItemLimit: 2,
        hasMoreItemsToLoad: false,
        isShowingAllItems: true,
      }),
    ).toEqual({ visibleItems: ITEMS, hasHiddenItems: true });
  });

  it('hides nothing when the items fit the limit', () => {
    expect(
      getNavigationSectionVisibleItems({
        items: ITEMS,
        visibleItemLimit: 4,
        hasMoreItemsToLoad: false,
        isShowingAllItems: false,
      }),
    ).toEqual({ visibleItems: ITEMS, hasHiddenItems: false });
  });

  it('reports hidden items when more can still be loaded', () => {
    expect(
      getNavigationSectionVisibleItems({
        items: ITEMS,
        visibleItemLimit: 4,
        hasMoreItemsToLoad: true,
        isShowingAllItems: false,
      }).hasHiddenItems,
    ).toBe(true);
  });
});
