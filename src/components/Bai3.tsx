import { Component } from 'react'

interface State {
    company: string
}

export default class Bai3 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            company: "Rikkei Academy"
        }
    }
    handleChange = () => {
        this.setState({
            company: "RikkeiSoft"
        });
    }
  render() {
    return (
      <div>
        <h1>{this.state.company}</h1>
        <button onClick={this.handleChange}>Click change</button>
      </div>
    )
  }
}

