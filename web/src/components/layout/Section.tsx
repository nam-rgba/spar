import React from "react";

interface SectionProps {
  title?: string;
  children?: React.ReactNode;
}

const Section = (props: SectionProps) => {
  const { title, children } = props;
  return (
    <div className="card-section">
      {title && <p className="section-title">{title}</p>}
      {children}
    </div>
  );
};

export default Section;
