import type { Decorator } from '@storybook/react-vite';
import type { JSX } from 'react';
import {
  createMemoryRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from 'react-router-dom';
import { ComponentStorybookLayout } from 'twenty-ui/testing';
import { AppNavigatorProvider } from '@/app/components/AppNavigatorProvider';
import {
  computeLocation,
  isRouteParams,
} from '~/testing/decorators/PageDecorator';

interface StrictArgs {
  [name: string]: unknown;
}

const Providers = () => (
  <ComponentStorybookLayout>
    <Outlet />
  </ComponentStorybookLayout>
);

const createRouter = ({
  Story,
  args,
  initialEntries,
  initialIndex,
}: {
  Story: () => JSX.Element;
  args: StrictArgs;
  initialEntries?: {
    pathname: string;
  }[];
  initialIndex?: number;
}) =>
  createMemoryRouter(
    createRoutesFromElements(
      <Route element={<Providers />}>
        <Route path={(args.routePath as string) ?? '*'} element={<Story />} />
      </Route>,
    ),
    { initialEntries, initialIndex },
  );

export const ComponentWithRouterDecorator: Decorator = (Story, { args }) => {
  const router = createRouter({
    Story,
    args,
    initialEntries:
      args.routePath &&
      typeof args.routePath === 'string' &&
      (args.routeParams === undefined || isRouteParams(args.routeParams))
        ? [computeLocation(args.routePath, args.routeParams)]
        : [{ pathname: '/' }],
  });

  return (
    <AppNavigatorProvider router={router}>
      <RouterProvider useTransitions={false} router={router} />
    </AppNavigatorProvider>
  );
};
