export interface OrderItem {
  courseId: string;
  courseTitle: string;
  price: number;
}

export interface CheckoutState {
  orderId: string;
  orderName: string;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerMobilePhone: string;
  items: OrderItem[];
}

export interface TossPaymentConfirmResponse {
  paymentKey: string;
  orderId: string;
  orderName: string;
  status: string;
  approvedAt: string;
  totalAmount: number;
  method: '카드' | '가상계좌' | '간편결제' | '휴대폰' | '계좌이체' | '문화상품권' | '도서문화상품권' | '게임문화상품권';
  receipt: { url: string };
  card?: {
    number: string;
    installmentPlanMonths: number;
    isInterestFree: boolean;
    approveNo: string;
    issuerCode: string;
    acquirerCode: string;
  };
}

export interface TossPaymentError {
  code: string;
  message: string;
}
