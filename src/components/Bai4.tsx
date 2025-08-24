import { Component } from "react";

interface State {
  message: string;
}

export default class MyClassComponent extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      message: "Học code để đi làm"
    };
  }

  shouldComponentUpdate() {
    return false; 
  }

  handleChange = () => {
    this.setState({
      message: "Học code sẽ thành công. Cố lên!!!"
    });
    console.log("State mới:", this.state.message);
  };

  render() {
    return (
      <div style={{ padding: "20px" }}>
        <h2>{this.state.message}</h2>
        <button onClick={this.handleChange}>Thay đổi</button>
      </div>
    );
  }
}
