import { useLingui } from '@lingui/react/macro';
import { type ReactNode } from 'react';
import { isDefined } from 'twenty-shared/utils';

import { NavigationDrawerInboxChannelItem } from '@/inbox/components/NavigationDrawerInboxChannelItem';
import { NavigationDrawerInboxThreadItem } from '@/inbox/components/NavigationDrawerInboxThreadItem';
import { inboxChannelSummariesState } from '@/inbox/states/inboxChannelSummariesState';
import { aiChatAccessibleChannelsSelector } from '@/ai-chat/threads/states/selectors/aiChatAccessibleChannelsSelector';
import { type InboxThreadListItemData } from '@/inbox/types/InboxThreadListItemData';
import { useHasPermissionFlag } from '@/settings/roles/hooks/useHasPermissionFlag';
import { CollapsibleNavigationDrawerSection } from '@/ui/navigation/navigation-drawer/components/CollapsibleNavigationDrawerSection';
import { NavigationDrawerSeeMoreItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSeeMoreItem';
import { useNavigationSectionVisibleItems } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSectionVisibleItems';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { type AiChatChannel } from '@/ai-chat/threads/types/AiChatChannel';
import { PermissionFlagType } from '~/generated-metadata/graphql';

const INBOX_FAVORITES_NAVIGATION_SECTION_ID = 'AiChatFavorites';

type NavigationDrawerInboxFavoritesSectionProps = {
  label?: string;
  channels: AiChatChannel[];
  threads: InboxThreadListItemData[];
  currentThreadId: string | null;
  onThreadClick: (thread: InboxThreadListItemData) => void;
  visibleItemLimit?: number | null;
  headerAction?: ReactNode;
};

export const NavigationDrawerInboxFavoritesSection = ({
  label,
  channels,
  threads,
  currentThreadId,
  onThreadClick,
  visibleItemLimit,
  headerAction,
}: NavigationDrawerInboxFavoritesSectionProps) => {
  const { t } = useLingui();
  const aiChatAccessibleChannels = useAtomStateValue(
    aiChatAccessibleChannelsSelector,
  );
  const inboxChannelSummaries = useAtomStateValue(inboxChannelSummariesState);
  const canManageChannels = useHasPermissionFlag(
    PermissionFlagType.AI_SETTINGS,
  );
  const {
    visibleItems: visibleFavorites,
    hasHiddenItems,
    isShowingAllItems,
    toggleShowingAllItems,
  } = useNavigationSectionVisibleItems({
    navigationSectionId: INBOX_FAVORITES_NAVIGATION_SECTION_ID,
    items: [
      ...channels.map((channel) => ({ type: 'channel' as const, channel })),
      ...threads.map((thread) => ({ type: 'thread' as const, thread })),
    ],
    visibleItemLimit,
  });

  if (
    channels.length === 0 &&
    threads.length === 0 &&
    !isDefined(headerAction)
  ) {
    return null;
  }

  return (
    <CollapsibleNavigationDrawerSection
      sectionId={INBOX_FAVORITES_NAVIGATION_SECTION_ID}
      label={label ?? t`Favorites`}
      rightIcon={headerAction}
      alwaysShowRightIcon={isDefined(headerAction)}
    >
      {visibleFavorites.map((favorite) =>
        favorite.type === 'channel' ? (
          <NavigationDrawerInboxChannelItem
            key={favorite.channel.id}
            channel={favorite.channel}
            summary={inboxChannelSummaries[favorite.channel.id]}
            destinationChannels={aiChatAccessibleChannels.filter(
              ({ id }) => id !== favorite.channel.id,
            )}
            canManage={canManageChannels}
            isExpandable={false}
          />
        ) : (
          <NavigationDrawerInboxThreadItem
            key={favorite.thread.id}
            thread={favorite.thread}
            isActive={currentThreadId === favorite.thread.id}
            onClick={onThreadClick}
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
