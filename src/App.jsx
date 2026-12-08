
import React, { useState } from "react";
import "./App.css";

function App() {

  const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1020/800/400"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <div className="container">

      <h1>Image Carousel</h1>

      <div className="carousel">

        <button onClick={prevImage}>❮</button>

        <img
          src={images[currentIndex]}
          alt="Carousel"
        />

        <button onClick={nextImage}>❯</button>

      </div>

      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;