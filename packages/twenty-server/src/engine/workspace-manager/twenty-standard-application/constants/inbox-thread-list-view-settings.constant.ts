import { type STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { ViewType } from 'twenty-shared/types';

export const INBOX_THREAD_LIST_VIEW_SETTINGS = {
  type: ViewType.LIST,
  isCompact: false,
  listPinnedFieldNames: ['lastActivityAt'],
} as const satisfies {
  type: ViewType;
  isCompact: boolean;
  listPinnedFieldNames: readonly (keyof typeof STANDARD_OBJECTS.agentChatThread.fields)[];
};
