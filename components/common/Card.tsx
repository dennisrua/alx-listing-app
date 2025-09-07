import React from 'react';
import Image from 'next/image';
// Define CardProps interface directly if the external file is missing
interface CardProps {
  title: string;
  description: string;
  image?: string;
}

const Card: React.FC<CardProps> = ({ title, description, image }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      {image && (
        <div className="mb-2 rounded-md overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={400}
            height={250}
            className="rounded-md object-cover"
          />
        </div>
      )}
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Card;
