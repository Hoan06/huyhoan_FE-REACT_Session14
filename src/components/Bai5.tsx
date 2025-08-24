import { Component, createRef } from 'react'

interface State {
    id: string
    name: string
    price: number
    quantity: number
}

export default class Bai5 extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state = {
            id: "",
            name: "",
            price: 0,
            quantity: 0
        }
    }

    private idRef = createRef<HTMLInputElement>();
    private nameRef = createRef<HTMLInputElement>();
    private priceRef = createRef<HTMLInputElement>();
    private quantityRef = createRef<HTMLInputElement>();


    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const id = this.idRef.current?.value ?? "";
        const name = this.nameRef.current?.value ?? "";
        const price = this.priceRef.current?.value ?? 0;
        const quantity = this.quantityRef.current?.value ?? 0;
        this.setState({
            id: id,
            name: name,
            price: Number(price),
            quantity: Number(quantity)
        });
        console.log("Product:", {
            id,
            name,
            price: Number(price),
            quantity: Number(quantity)
        });
    }

  render() {

    
    return (
      <form onSubmit={this.handleSubmit}>
        <div style={{display: "flex",padding: "15px",flexDirection: "column"}}>
            <label htmlFor="id">Mã Sản Phẩm</label>
            <input type="text" name='id' ref={this.idRef} />
        </div>
        <div style={{display: "flex",padding: "15px",flexDirection: "column"}}>
            <label htmlFor="name">Tên Sản Phẩm</label>
            <input type="text" name='name' ref={this.nameRef}/>
        </div>
        <div style={{display: "flex",padding: "15px",flexDirection: "column"}}>
            <label htmlFor="price">Giá</label>
            <input type="text" name='price' ref={this.priceRef}/>
        </div>
        <div style={{display: "flex",padding: "15px",flexDirection: "column"}}>
            <label htmlFor="quantity">Số lượng</label>
            <input type="number" name='quantity' ref={this.quantityRef}/>
        </div>
        <button type='submit' style={{backgroundColor: "blue",color: "white",marginTop: "20px"}}>Đăng ký</button>
      </form>
    )
  }
}
