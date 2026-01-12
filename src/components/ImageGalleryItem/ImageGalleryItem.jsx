import React, { Component } from "react";

export default class ImageGalleryItem extends Component {
  handleClick = () => {
    this.props.onClick(this.props.largeImageURL);
  };

  render() {
    const { webformatURL } = this.props;

    return (
      <li className="ImageGalleryItem">
        <img
          src={webformatURL}
          alt=""
          className="ImageGalleryItem-image"
          onClick={this.handleClick}
        />
      </li>
    );
  }
}
