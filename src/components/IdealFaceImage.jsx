import React from 'react';
import './IdealFaceImage.css';

function IdealFaceImage({ faceType, hairType, gender }) {
  // Assuming 'gender' is 'male' or 'female' and faceType/hairType are simple strings
  // For hairType, if it's an array, we'll use the first element for the image name for simplicity,
  // or you might want a more complex mapping based on your image naming convention.
  const hairFileName = Array.isArray(hairType) ? hairType[0] : hairType;

  // Construct image paths
  // These paths assume the image files will be named like 'male_soft.png', 'female_wavy.png' etc.
  const faceImagePath = `/src/assets/faces/${gender}_${faceType}.png`;
  const hairImagePath = `/src/assets/hairs/${gender}_${hairFileName}.png`;

  return (
    <div className="ideal-face-image-container">
      {/* Base face image */}
      <img src={faceImagePath} alt={`${gender} ${faceType} face`} className="base-image face-image" />
      {/* Hair image layered on top */}
      <img src={hairImagePath} alt={`${gender} ${hairType} hair`} className="overlay-image hair-image" />
    </div>
  );
}

export default IdealFaceImage;
