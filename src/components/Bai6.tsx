import { Component } from "react";

interface State {
  gender: string;
}

export default class GenderForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: ""
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Giới tính được chọn:", this.state.gender);
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ padding: "20px" }}>
        <h3>Chọn giới tính:</h3>

        <label>
          <input
            type="radio"
            name="gender"
            value="Nam"
            checked={this.state.gender === "Nam"}
            onChange={this.handleChange}
          />
          Nam
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Nữ"
            checked={this.state.gender === "Nữ"}
            onChange={this.handleChange}
          />
          Nữ
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Khác"
            checked={this.state.gender === "Khác"}
            onChange={this.handleChange}
          />
          Khác
        </label>
        <br />

        <button type="submit" style={{ marginTop: "10px" }}>
          Submit
        </button>
      </form>
    );
  }
}
