import { useContext } from 'react';
import { WorkspaceSurfaceHeaderPortalContext } from '@/ui/layout/contexts/WorkspaceSurfaceHeaderPortalContext';

export const useWorkspaceSurfaceHeaderPortal = () =>
  useContext(WorkspaceSurfaceHeaderPortalContext);
