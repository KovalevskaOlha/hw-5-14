import React, { Component } from "react";
import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";

export default class ImageGallery extends Component {
  render() {
    const { images, onItemClick } = this.props;

    return (
      <ul className="ImageGallery">
        {images.map(({ id, webformatURL, largeImageURL }) => (
  <ImageGalleryItem
    key={id}
    webformatURL={webformatURL}
    largeImageURL={largeImageURL}
    onClick={this.props.onItemClick}
  />
))}
      </ul>
    );
  }
}
