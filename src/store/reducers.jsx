import {
    FETCH_SERVICES_REQUEST,
    FETCH_SERVICES_SUCCESS,
    FETCH_SERVICES_FAILURE,
    FETCH_SERVICE_DETAILS_REQUEST,
    FETCH_SERVICE_DETAILS_SUCCESS,
    FETCH_SERVICE_DETAILS_FAILURE
  } from './actions';
  
  const initialState = {
    services: {
      items: [],
      loading: false,
      error: null
    },
    serviceDetails: {
      item: null,
      loading: false,
      error: null
    }
  };
  
  export const reducer = (state = initialState, action) => {
    switch (action.type) {
      case FETCH_SERVICES_REQUEST:
        return {
          ...state,
          services: {
            ...state.services,
            loading: true,
            error: null
          }
        };
      
      case FETCH_SERVICES_SUCCESS:
        return {
          ...state,
          services: {
            items: action.payload,
            loading: false,
            error: null
          }
        };
      
      case FETCH_SERVICES_FAILURE:
        return {
          ...state,
          services: {
            ...state.services,
            loading: false,
            error: action.payload
          }
        };
      
      case FETCH_SERVICE_DETAILS_REQUEST:
        return {
          ...state,
          serviceDetails: {
            item: null,
            loading: true,
            error: null
          }
        };
      
      case FETCH_SERVICE_DETAILS_SUCCESS:
        return {
          ...state,
          serviceDetails: {
            item: action.payload,
            loading: false,
            error: null
          }
        };
      
      case FETCH_SERVICE_DETAILS_FAILURE:
        return {
          ...state,
          serviceDetails: {
            ...state.serviceDetails,
            loading: false,
            error: action.payload
          }
        };
      
      default:
        return state;
    }
  };