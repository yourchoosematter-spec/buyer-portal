export type ProcessingStageId =
  | 'received'
  | 'matching'
  | 'offer_ready'
  | 'in_fulfillment'
  | 'completed';

export type PaymentStatus = 'unpaid' | 'paid';

export type ItemStatus = 'matched' | 'pending';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface PayerInfo {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderData {
  number: string;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: PayerInfo;
  invoice: InvoiceInfo;
  items: OrderItem[];
  processingNote?: string;
}

export interface StageDefinition {
  id: ProcessingStageId;
  shortLabel: string;
  title: string;
  description: string;
  nextStep: string;
  actionRequired: boolean;
  actionLabel: string;
  invoiceAvailable: boolean;
  invoiceHint: string;
}

export interface DemoScenario {
  id: ProcessingStageId;
  tabLabel: string;
  isDefaultTrainingData?: boolean;
  order: OrderData;
}
