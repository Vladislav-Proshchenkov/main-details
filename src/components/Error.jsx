import React from 'react';

const Error = ({ message, onRetry }) => (
  <div className="error">
    <h2>Произошла ошибка!</h2>
    <p>{message}</p>
    <button onClick={onRetry}>Повторить запрос</button>
  </div>
);

export default Error;