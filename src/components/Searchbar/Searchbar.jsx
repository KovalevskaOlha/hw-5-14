import React, { Component } from "react";

export default class Searchbar extends Component {
  state = { query: "" };

  handleChange = (e) => this.setState({ query: e.target.value });

  handleSubmit = (e) => {
    e.preventDefault();
    const query = this.state.query.trim();
    if (!query) return;

    this.props.onSubmit(query);
    this.setState({ query: "" });
  };

  render() {
    return (
      <header className="Searchbar">
        <form className="SearchForm" onSubmit={this.handleSubmit}>
          <button type="submit" className="SearchForm-button">
            <span className="SearchForm-button-label">Search</span>
          </button>

          <input
            className="SearchForm-input"
            type="text"
            autoComplete="off"
            autoFocus
            placeholder="Search images and photos"
            value={this.state.query}
            onChange={this.handleChange}
          />
        </form>
      </header>
    );
  }
}
