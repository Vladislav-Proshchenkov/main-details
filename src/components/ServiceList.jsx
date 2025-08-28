import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchServicesRequest } from '../store/actions';
import Loading from './Loading';
import Error from './Error';

const ServiceList = () => {
  const { items, loading, error } = useSelector(state => state.app.services);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchServicesRequest());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchServicesRequest());
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="service-list">
      <h1>Список услуг</h1>
      <ul>
        {items.map(service => (
          <li key={service.id}>
            <Link to={`/${service.id}/details`}>
              {service.name} - {service.price} руб.
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceList;