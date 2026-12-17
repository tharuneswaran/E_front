import React from 'react';

function OrderTimeline({ order }) {
  return (
    <div>
      <p><strong>Status:</strong> {order?.orderStatus || 'Pending'}</p>
      <p><strong>Location:</strong> {order?.orderLocation || 'N/A'}</p>
    </div>
  );
}

export default OrderTimeline;
