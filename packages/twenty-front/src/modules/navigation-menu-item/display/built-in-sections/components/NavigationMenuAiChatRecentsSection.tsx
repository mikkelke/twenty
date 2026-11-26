import { useLingui } from '@lingui/react/macro';
import { type ReactNode } from 'react';
import { isDefined } from 'twenty-shared/utils';

import { AiChatSkeletonLoader } from '@/ai-chat/components/AiChatSkeletonLoader';
import { useAiChatPageThreadId } from '@/ai-chat/hooks/useAiChatPageThreadId';
import { useAiChatThreadClick } from '@/ai-chat/threads/hooks/useAiChatThreadClick';
import { InboxThreadListFetchMoreTrigger } from '@/inbox/components/InboxThreadListFetchMoreTrigger';
import { NavigationDrawerInboxThreadSection } from '@/inbox/components/NavigationDrawerInboxThreadSection';
import { INBOX_RECENT_THREAD_LIST_SOURCE } from '@/inbox/constants/InboxRecentThreadListSource';
import { INBOX_RECENTS_NAVIGATION_SECTION_ID } from '@/inbox/constants/InboxRecentsNavigationSectionId';
import { useInboxThreadList } from '@/inbox/hooks/useInboxThreadList';
import { inboxFavoriteThreadsSelector } from '@/inbox/states/selectors/inboxFavoriteThreadsSelector';
import { filterInboxRecentThreads } from '@/inbox/utils/filterInboxRecentThreads';
import { NavigationDrawerSeeMoreItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSeeMoreItem';
import { useIsNavigationDrawerContentExpanded } from '@/ui/navigation/navigation-drawer/hooks/useIsNavigationDrawerContentExpanded';
import { useNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSectionVisibleItems';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useIsFeatureEnabled } from '@/workspace/hooks/useIsFeatureEnabled';
import { FeatureFlagKey } from '~/generated-metadata/graphql';

type NavigationMenuAiChatRecentsSectionProps = {
  visibleItemLimit?: number | null;
  headerAction?: ReactNode;
};

export const NavigationMenuAiChatRecentsSection = ({
  visibleItemLimit,
  headerAction,
}: NavigationMenuAiChatRecentsSectionProps) => {
  const { t } = useLingui();
  const currentThreadId = useAiChatPageThreadId();
  const isAiChatInboxEnabled = useIsFeatureEnabled(
    FeatureFlagKey.IS_AI_CHAT_INBOX_ENABLED,
  );
  const { handleThreadClick } = useAiChatThreadClick(
    isAiChatInboxEnabled
      ? { shouldOpenInFullPage: true }
      : { resetNavigationStack: true },
  );
  const isExpanded = useIsNavigationDrawerContentExpanded();
  const { threads, inboxThreadList, isLoading } = useInboxThreadList(
    INBOX_RECENT_THREAD_LIST_SOURCE,
  );
  const inboxFavoriteThreads = useAtomStateValue(inboxFavoriteThreadsSelector);
  const recentThreads = filterInboxRecentThreads({
    threads,
    favoriteThreads: inboxFavoriteThreads,
    shouldExcludeDirectMessages: false,
  });
  const {
    visibleItems: displayedThreads,
    hasHiddenItems: hasHiddenThreads,
    isShowingAllItems: isShowingAllThreads,
    toggleShowingAllItems: toggleShowingAllThreads,
  } = useNavigationSectionVisibleItems({
    navigationSectionId: 'AiChatRecents',
    items: recentThreads,
    visibleItemLimit,
    hasMoreItemsToLoad: inboxThreadList?.hasNextPage ?? false,
  });

  if (isLoading && !isDefined(headerAction)) {
    return isExpanded ? <AiChatSkeletonLoader /> : null;
  }

  if (recentThreads.length === 0 && !isDefined(headerAction)) {
    return (
      <InboxThreadListFetchMoreTrigger
        key={inboxThreadList?.endCursor ?? ''}
        source={INBOX_RECENT_THREAD_LIST_SOURCE}
      />
    );
  }

  return (
    <NavigationDrawerInboxThreadSection
      sectionId={INBOX_RECENTS_NAVIGATION_SECTION_ID}
      title={t`Recent chats`}
      threads={displayedThreads}
      currentThreadId={currentThreadId}
      onThreadClick={handleThreadClick}
      headerAction={headerAction}
      footer={
        <>
          {(!hasHiddenThreads || isShowingAllThreads) && (
            <InboxThreadListFetchMoreTrigger
              source={INBOX_RECENT_THREAD_LIST_SOURCE}
            />
          )}
          {hasHiddenThreads && (
            <NavigationDrawerSeeMoreItem
              isShowingAllItems={isShowingAllThreads}
              onClick={toggleShowingAllThreads}
            />
          )}
        </>
      }
    />
  );
};
