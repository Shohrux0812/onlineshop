export interface Product {
  productName: string;
  description: string;
  price: number;
  imagePrompt: string;
}

export interface CartItem extends Product {
  quantity: number;
}
