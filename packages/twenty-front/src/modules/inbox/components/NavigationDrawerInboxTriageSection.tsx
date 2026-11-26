import { useLingui } from '@lingui/react/macro';
import { type ReactNode } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { AGENT_CHAT_THREAD_PRESET_FILTER } from 'twenty-shared/ai';

import { NavigationDrawerInboxTriageItem } from '@/inbox/components/NavigationDrawerInboxTriageItem';
import { useInboxOpenThreadsSummary } from '@/inbox/hooks/useInboxOpenThreadsSummary';
import { CollapsibleNavigationDrawerSection } from '@/ui/navigation/navigation-drawer/components/CollapsibleNavigationDrawerSection';
import { NavigationDrawerSeeMoreItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSeeMoreItem';
import { useNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSectionVisibleItems';

const INBOX_TRIAGE_NAVIGATION_SECTION_ID = 'AiChatTriage';

const INBOX_TRIAGE_PRESET_FILTERS = [
  AGENT_CHAT_THREAD_PRESET_FILTER.OPEN,
  AGENT_CHAT_THREAD_PRESET_FILTER.SNOOZED,
  AGENT_CHAT_THREAD_PRESET_FILTER.DONE,
];

type NavigationDrawerInboxTriageSectionProps = {
  label?: string;
  visibleItemLimit?: number | null;
  headerAction?: ReactNode;
};

export const NavigationDrawerInboxTriageSection = ({
  label,
  visibleItemLimit,
  headerAction,
}: NavigationDrawerInboxTriageSectionProps) => {
  const { t } = useLingui();
  const { openThreadCount, hasUnreadOpenThread } = useInboxOpenThreadsSummary();
  const {
    visibleItems: visiblePresetFilters,
    hasHiddenItems,
    isShowingAllItems,
    toggleShowingAllItems,
  } = useNavigationSectionVisibleItems({
    navigationSectionId: INBOX_TRIAGE_NAVIGATION_SECTION_ID,
    items: INBOX_TRIAGE_PRESET_FILTERS,
    visibleItemLimit,
  });

  return (
    <CollapsibleNavigationDrawerSection
      sectionId={INBOX_TRIAGE_NAVIGATION_SECTION_ID}
      label={label ?? t`Triage`}
      rightIcon={headerAction}
      alwaysShowRightIcon={isDefined(headerAction)}
    >
      {visiblePresetFilters.map((presetFilter) =>
        presetFilter === AGENT_CHAT_THREAD_PRESET_FILTER.OPEN ? (
          <NavigationDrawerInboxTriageItem
            key={presetFilter}
            presetFilter={presetFilter}
            count={openThreadCount}
            isUnread={hasUnreadOpenThread}
          />
        ) : (
          <NavigationDrawerInboxTriageItem
            key={presetFilter}
            presetFilter={presetFilter}
          />
        ),
      )}
      {hasHiddenItems && (
        <NavigationDrawerSeeMoreItem
          isShowingAllItems={isShowingAllItems}
          onClick={toggleShowingAllItems}
        />
      )}
    </CollapsibleNavigationDrawerSection>
  );
};
