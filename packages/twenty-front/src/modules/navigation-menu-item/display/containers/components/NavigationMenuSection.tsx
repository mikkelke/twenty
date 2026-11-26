import { type NamedNavigationMenuItem } from '@/navigation-menu-item/common/types/NamedNavigationMenuItem';
import { useNavigationMenuContainerItems } from '@/navigation-menu-item/display/hooks/useNavigationMenuContainerItems';
import { NavigationMenuItemSection } from '@/navigation-menu-item/display/sections/components/NavigationMenuItemSection';
import { StyledNavigationMenuItemSectionContentGapOffset } from '@/navigation-menu-item/display/sections/components/StyledNavigationMenuItemSectionContentGapOffset';
import { WorkspaceSectionListReadOnly } from '@/navigation-menu-item/display/sections/workspace/components/WorkspaceSectionListReadOnly';
import { NavigationDrawerSeeMoreItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSeeMoreItem';
import { useNavigationSection } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSection';
import { useNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSectionVisibleItems';

type NavigationMenuSectionProps = {
  section: Pick<NamedNavigationMenuItem, 'id' | 'name' | 'visibleItemLimit'>;
};

export const NavigationMenuSection = ({
  section,
}: NavigationMenuSectionProps) => {
  const { isNavigationSectionOpen, toggleNavigationSection } =
    useNavigationSection(`navigation-menu-section-${section.id}`);
  const { topLevelItems, folderChildrenById } = useNavigationMenuContainerItems(
    section.id,
  );
  const {
    visibleItems,
    hasHiddenItems,
    isShowingAllItems,
    toggleShowingAllItems,
  } = useNavigationSectionVisibleItems({
    navigationSectionId: section.id,
    items: topLevelItems,
    visibleItemLimit: section.visibleItemLimit,
  });

  if (topLevelItems.length === 0) {
    return null;
  }

  return (
    <NavigationMenuItemSection
      title={section.name}
      isOpen={isNavigationSectionOpen}
      onToggle={() => toggleNavigationSection()}
      contentWrapper={(children) => (
        <StyledNavigationMenuItemSectionContentGapOffset>
          {children}
        </StyledNavigationMenuItemSectionContentGapOffset>
      )}
    >
      <WorkspaceSectionListReadOnly
        filteredItems={visibleItems}
        folderChildrenById={folderChildrenById}
      />
      {hasHiddenItems && (
        <NavigationDrawerSeeMoreItem
          isShowingAllItems={isShowingAllItems}
          onClick={toggleShowingAllItems}
        />
      )}
    </NavigationMenuItemSection>
  );
};
