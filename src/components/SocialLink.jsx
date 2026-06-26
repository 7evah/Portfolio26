import React from 'react';

const socialLinkStyle = {
  color: 'var(--text-secondary)',
  transition: 'color 0.3s ease',
};

const SocialLink = ({ href = "#", icon: Icon, size = 20 }) => {
  return (
    <a
      href={href}
      style={socialLinkStyle}
      onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
      onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
    >
      <Icon size={size} />
    </a>
  );
};

export default SocialLink;
