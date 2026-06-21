import { State } from '../..';

const isUserLoadingSelector = (state: State) => state.user.isLoading;

const userDataSelector = (state: State) => state.user.data;

const isLoggedSelector = (state: State) => state.user.isLogged;

const baseRouteSelector = (state: State) => state.user.baseRoute;

export { isUserLoadingSelector, userDataSelector, isLoggedSelector, baseRouteSelector };
