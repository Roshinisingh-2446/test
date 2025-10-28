// Slider.jsx
import React from 'react';
import AwesomeSlider from 'react-awesome-slider';
import withAutoplay from 'react-awesome-slider/dist/autoplay';
import 'react-awesome-slider/dist/styles.css';
import 'react-awesome-slider/dist/custom-animations/cube-animation.css';

const AutoplaySlider = withAutoplay(AwesomeSlider);

const Slider = ({ images = [] }) => {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <div className="slider-wrapper">
        <AutoplaySlider
          play={true}
          cancelOnInteraction={false} // ✅ keeps autoplay after user interaction
          interval={4000} // ✅ 4000ms = 4 seconds
          bullets={false}
          className="awssld"
        >
          {images.map((img, index) => (
            <div key={index} data-src={img} />
          ))}
        </AutoplaySlider>
      </div>
    </div>
  );
};

export default Slider;


