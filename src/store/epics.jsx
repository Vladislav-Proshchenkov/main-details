import { combineEpics, ofType } from 'redux-observable';
import { mergeMap, map, catchError, delay } from 'rxjs/operators';
import { from, of } from 'rxjs';
import {
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchServiceDetailsSuccess,
  fetchServiceDetailsFailure
} from './actions';

const API_BASE = 'http://localhost:7000/api';

const fetchServicesEpic = (action$) =>
  action$.pipe(
    ofType('FETCH_SERVICES_REQUEST'),
    mergeMap(() =>
      from(fetch(`${API_BASE}/services`)).pipe(
        mergeMap(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        }),
        map(services => fetchServicesSuccess(services)),
        catchError(error => of(fetchServicesFailure(error.message)))
      )
    )
  );

const fetchServiceDetailsEpic = (action$) =>
  action$.pipe(
    ofType('FETCH_SERVICE_DETAILS_REQUEST'),
    mergeMap(action =>
      from(fetch(`${API_BASE}/services/${action.payload}`)).pipe(
        mergeMap(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        }),
        map(service => fetchServiceDetailsSuccess(service)),
        catchError(error => of(fetchServiceDetailsFailure(error.message)))
      )
    )
  );

export const rootEpic = combineEpics(
  fetchServicesEpic,
  fetchServiceDetailsEpic
);