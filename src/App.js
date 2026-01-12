import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    person: {
      fullName: "Olowokere Olukemi Mojirayo",
      bio: "I advocate for women's and children's rights and love community work.",
      imgSrc: "https://via.placeholder.com/150",
      profession: "Community Advocate"
    },
    show: false
  };

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { person, show } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <img src={person.imgSrc} alt="Profile" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}
      </div>
    );
  }
}

export default App;

