import { isDefined } from 'twenty-shared/utils';

import { isNavigationMenuSectionShowingAllItemsFamilyState } from '@/ui/navigation/navigation-drawer/states/isNavigationMenuSectionShowingAllItemsFamilyState';
import { useAtomFamilyState } from '@/ui/utilities/state/jotai/hooks/useAtomFamilyState';

export const useNavigationSectionVisibleItems = <TItem>({
  navigationSectionId,
  items,
  visibleItemLimit,
  hasMoreItemsToLoad = false,
}: {
  navigationSectionId: string;
  items: TItem[];
  visibleItemLimit?: number | null;
  hasMoreItemsToLoad?: boolean;
}) => {
  const [isShowingAllItems, setIsShowingAllItems] = useAtomFamilyState(
    isNavigationMenuSectionShowingAllItemsFamilyState,
    navigationSectionId,
  );

  const hasHiddenItems =
    isDefined(visibleItemLimit) &&
    (items.length > visibleItemLimit || hasMoreItemsToLoad);

  const visibleItems =
    hasHiddenItems && !isShowingAllItems
      ? items.slice(0, visibleItemLimit)
      : items;

  return {
    visibleItems,
    hasHiddenItems,
    isShowingAllItems,
    toggleShowingAllItems: () => setIsShowingAllItems(!isShowingAllItems),
  };
};
