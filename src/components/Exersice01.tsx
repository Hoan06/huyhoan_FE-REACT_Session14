import { Component } from 'react'

interface State {
    name: string
}

export default class Exersice01 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            name: "Nguyễn Huy Hoàn"
        }
    }
    componentDidMount(): void {
        console.log("Component did mouse");
    }
    componentDidUpdate(): void {
        console.log("Component đã được cập nhật");
    }
    componentWillUnmount(): void {
        console.log("Component sắp bị gỡ bỏ khỏi DOM");
    }
  render() {
    return (
      <div>
        Tên tôi là {this.state.name}
      </div>
    )
  }
}

