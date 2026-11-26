import { styled } from '@linaria/react';
import { themeCssVariables } from 'twenty-ui/theme';

import { InboxViewHeading } from '@/inbox/components/InboxViewHeading';
import { useInboxPath } from '@/ai-chat/hooks/useInboxPath';
import { UndecoratedLink } from '@/ui/navigation/link/components/UndecoratedLink/UndecoratedLink';

const StyledBreadcrumb = styled(UndecoratedLink)`
  align-items: center;
  color: ${themeCssVariables.font.color.tertiary};
  display: flex;
  font-weight: ${themeCssVariables.font.weight.medium};
  gap: ${themeCssVariables.spacing[1]};
  min-width: 0;
  white-space: nowrap;
`;

export const InboxBreadcrumb = () => {
  const { getInboxThreadPath } = useInboxPath();

  return (
    <StyledBreadcrumb to={getInboxThreadPath(null)}>
      <InboxViewHeading />
      <span aria-hidden>/</span>
    </StyledBreadcrumb>
  );
};
