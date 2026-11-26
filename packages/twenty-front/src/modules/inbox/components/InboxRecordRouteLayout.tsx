import { type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { useWorkspaceSurface } from '@/ui/layout/hooks/useWorkspaceSurface';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { isInboxPath } from '~/utils/isInboxPath';

type InboxRecordRouteLayoutProps = {
  inboxPage: ReactNode;
};

export const InboxRecordRouteLayout = ({
  inboxPage,
}: InboxRecordRouteLayoutProps) => {
  const { pathname } = useLocation();
  const workspaceSurface = useWorkspaceSurface();
  const inboxRecordRouteObjectNames = useAtomStateValue(
    inboxRecordRouteObjectNamesSelector,
  );

  const isInboxShown =
    workspaceSurface.type === 'main' &&
    isInboxPath(pathname, inboxRecordRouteObjectNames);

  return isInboxShown ? inboxPage : <Outlet />;
};
