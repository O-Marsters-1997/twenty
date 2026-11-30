import { useContext } from 'react';
import { WorkspaceSurfaceContext } from '@/ui/layout/contexts/WorkspaceSurfaceContext';

export const useWorkspaceSurface = () => useContext(WorkspaceSurfaceContext);
