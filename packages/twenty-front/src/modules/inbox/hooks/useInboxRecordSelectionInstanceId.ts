import { useId, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { useInboxRouteThreadId } from '@/inbox/hooks/useInboxRouteThreadId';
import { getInboxRecordSelectionScope } from '@/inbox/utils/getInboxRecordSelectionScope';

export const useInboxRecordSelectionInstanceId = () => {
  const baseInstanceId = useId();
  const threadId = useInboxRouteThreadId();
  const { key: locationKey } = useLocation();
  const [selectionScope, setSelectionScope] = useState(() =>
    getInboxRecordSelectionScope({ threadId, locationKey }),
  );
  const nextSelectionScope = getInboxRecordSelectionScope({
    threadId,
    locationKey,
    previousScope: selectionScope,
  });

  if (nextSelectionScope !== selectionScope) {
    setSelectionScope(nextSelectionScope);
  }

  return `${baseInstanceId}-${nextSelectionScope.generation}`;
};
