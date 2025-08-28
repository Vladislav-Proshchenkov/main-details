import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchServiceDetailsRequest } from '../store/actions';
import Loading from './Loading';
import Error from './Error';

const ServiceDetails = () => {
  const { id } = useParams();
  const { item, loading, error } = useSelector(state => state.app.serviceDetails);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchServiceDetailsRequest(id));
  }, [dispatch, id]);

  const handleRetry = () => {
    dispatch(fetchServiceDetailsRequest(id));
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} onRetry={handleRetry} />;
  }

  if (!item) {
    return <div>Услуга не найдена</div>;
  }

  return (
    <div className="service-details">
      <Link to="/">← Назад к списку</Link>
      <h1>{item.name}</h1>
      <p>Цена: {item.price} руб.</p>
      <p>Описание: {item.content}</p>
    </div>
  );
};

export default ServiceDetails;