import { isNavigationMenuSectionShowingAllItemsFamilyState } from '@/ui/navigation/navigation-drawer/states/isNavigationMenuSectionShowingAllItemsFamilyState';
import { getNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/utils/getNavigationSectionVisibleItems';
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

  const { visibleItems, hasHiddenItems } = getNavigationSectionVisibleItems({
    items,
    visibleItemLimit,
    hasMoreItemsToLoad,
    isShowingAllItems,
  });

  return {
    visibleItems,
    hasHiddenItems,
    isShowingAllItems,
    toggleShowingAllItems: () => setIsShowingAllItems(!isShowingAllItems),
  };
};
