import React from 'react';

const techStackItemStyle = { display: 'flex', alignItems: 'center', gap: '1rem' };
const techStackLabelStyle = { fontSize: '1.2rem' };

const TechStackItem = ({ icon: Icon, label }) => {
  return (
    <div style={techStackItemStyle}>
      <Icon color="var(--accent-light)" />
      <span style={techStackLabelStyle}>{label}</span>
    </div>
  );
};

export default TechStackItem;
