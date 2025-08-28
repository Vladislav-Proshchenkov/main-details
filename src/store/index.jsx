import { createStore, applyMiddleware, combineReducers } from 'redux';
import { createEpicMiddleware } from 'redux-observable';
import { reducer } from './reducers';
import { rootEpic } from './epics';

const epicMiddleware = createEpicMiddleware();

const rootReducer = combineReducers({
  app: reducer
});

export const store = createStore(
  rootReducer,
  applyMiddleware(epicMiddleware)
);

epicMiddleware.run(rootEpic);