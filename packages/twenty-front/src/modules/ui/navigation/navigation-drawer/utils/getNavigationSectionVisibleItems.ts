import { isDefined } from 'twenty-shared/utils';

export const getNavigationSectionVisibleItems = <TItem>({
  items,
  visibleItemLimit,
  hasMoreItemsToLoad,
  isShowingAllItems,
}: {
  items: TItem[];
  visibleItemLimit?: number | null;
  hasMoreItemsToLoad: boolean;
  isShowingAllItems: boolean;
}) => {
  const hasHiddenItems =
    isDefined(visibleItemLimit) &&
    (items.length > visibleItemLimit || hasMoreItemsToLoad);

  const visibleItems =
    hasHiddenItems && !isShowingAllItems
      ? items.slice(0, visibleItemLimit)
      : items;

  return { visibleItems, hasHiddenItems };
};
