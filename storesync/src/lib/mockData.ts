export type PaymentStatus = 'paid' | 'partial' | 'pending' | 'credit';
export type PaymentMethod =
  | 'cash' |'card' |'bank_transfer' |'digital_wallet' |'credit' |'split';

export type StoreStatus = 'active' | 'inactive' | 'under_maintenance';
export type POStatus =
  | 'draft' |'sent' |'confirmed' |'received' |'cancelled';

export interface Store {
  id: string;
  name: string;
  code: string;
  city: string;
  manager: string;
  status: StoreStatus;
  revenue_today: number;
  revenue_month: number;
}

export interface SaleItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  discount: number;
  total: number;
}

export interface Sale {
  id: string;
  invoice_number: string;
  store_id: string;
  store_name: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  sale_date: string;
  items: SaleItem[];
  subtotal: number;
  discount_amount: number;
  tax_amount: number;
  total_amount: number;
  amount_paid: number;
  balance_due: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  notes: string;
}

export interface PurchaseOrder {
  id: string;
  po_number: string;
  store_id: string;
  store_name: string;
  supplier_name: string;
  order_date: string;
  expected_delivery: string;
  total_amount: number;
  status: POStatus;
}

export interface InventoryAlert {
  id: string;
  product_name: string;
  sku: string;
  store_name: string;
  quantity: number;
  min_stock_level: number;
}

export interface DailySales {
  date: string;
  amount: number;
  transactions: number;
}

export const STORES: Store[] = [
  {
    id: 'store-001',
    name: 'Lagos Island',
    code: 'LGS-ISL',
    city: 'Lagos',
    manager: 'Adaeze Okonkwo',
    status: 'active',
    revenue_today: 284500,
    revenue_month: 4_820_000,
  },
  {
    id: 'store-002',
    name: 'Abuja Central',
    code: 'ABJ-CTR',
    city: 'Abuja',
    manager: 'Emeka Nwosu',
    status: 'active',
    revenue_today: 193200,
    revenue_month: 3_210_000,
  },
  {
    id: 'store-003',
    name: 'Port Harcourt',
    code: 'PHC-MNK',
    city: 'Port Harcourt',
    manager: 'Chisom Eze',
    status: 'active',
    revenue_today: 156800,
    revenue_month: 2_640_000,
  },
  {
    id: 'store-004',
    name: 'Kano North',
    code: 'KAN-NTH',
    city: 'Kano',
    manager: 'Musa Aliyu',
    status: 'under_maintenance',
    revenue_today: 0,
    revenue_month: 1_180_000,
  },
  {
    id: 'store-005',
    name: 'Ibadan West',
    code: 'IBD-WST',
    city: 'Ibadan',
    manager: 'Funmilayo Adeyemi',
    status: 'active',
    revenue_today: 98400,
    revenue_month: 1_940_000,
  },
];

export const RECENT_SALES: Sale[] = [
  {
    id: 'sale-001',
    invoice_number: 'INV-20260502-0041',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    customer_id: 'cust-012',
    customer_name: 'Blessing Okafor',
    customer_phone: '08031234567',
    sale_date: '2026-05-02T08:14:00',
    items: [
      { product_id: 'prod-001', product_name: 'Indomie Carton (40pcs)', quantity: 5, unit_price: 8400, discount: 0, total: 42000 },
      { product_id: 'prod-002', product_name: 'Milo 400g Tin', quantity: 3, unit_price: 3200, discount: 200, total: 9400 },
    ],
    subtotal: 51400,
    discount_amount: 200,
    tax_amount: 3855,
    total_amount: 55055,
    amount_paid: 55055,
    balance_due: 0,
    payment_method: 'cash',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-002',
    invoice_number: 'INV-20260502-0040',
    store_id: 'store-002',
    store_name: 'Abuja Central',
    customer_id: 'cust-007',
    customer_name: 'Olumide Fashola',
    customer_phone: '07055678901',
    sale_date: '2026-05-02T07:52:00',
    items: [
      { product_id: 'prod-003', product_name: 'Peak Milk 900g', quantity: 10, unit_price: 2800, discount: 0, total: 28000 },
    ],
    subtotal: 28000,
    discount_amount: 0,
    tax_amount: 2100,
    total_amount: 30100,
    amount_paid: 15000,
    balance_due: 15100,
    payment_method: 'credit',
    payment_status: 'partial',
    notes: 'Wholesale customer — balance on next delivery',
  },
  {
    id: 'sale-003',
    invoice_number: 'INV-20260502-0039',
    store_id: 'store-003',
    store_name: 'Port Harcourt',
    customer_id: 'cust-019',
    customer_name: 'Ngozi Amadi',
    customer_phone: '09012345678',
    sale_date: '2026-05-02T07:31:00',
    items: [
      { product_id: 'prod-004', product_name: 'Dangote Sugar 50kg', quantity: 2, unit_price: 48500, discount: 2000, total: 95000 },
      { product_id: 'prod-005', product_name: 'Vegetable Oil 5L', quantity: 4, unit_price: 9800, discount: 0, total: 39200 },
    ],
    subtotal: 134200,
    discount_amount: 2000,
    tax_amount: 9968,
    total_amount: 142168,
    amount_paid: 142168,
    balance_due: 0,
    payment_method: 'bank_transfer',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-004',
    invoice_number: 'INV-20260502-0038',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    customer_id: 'cust-003',
    customer_name: 'Taiwo Adeleke',
    customer_phone: '08099887766',
    sale_date: '2026-05-02T07:15:00',
    items: [
      { product_id: 'prod-006', product_name: 'Coca-Cola 35cl Crate', quantity: 3, unit_price: 7200, discount: 0, total: 21600 },
    ],
    subtotal: 21600,
    discount_amount: 0,
    tax_amount: 1620,
    total_amount: 23220,
    amount_paid: 0,
    balance_due: 23220,
    payment_method: 'credit',
    payment_status: 'credit',
    notes: 'Credit approved by manager',
  },
  {
    id: 'sale-005',
    invoice_number: 'INV-20260502-0037',
    store_id: 'store-005',
    store_name: 'Ibadan West',
    customer_id: 'cust-028',
    customer_name: 'Kehinde Salami',
    customer_phone: '08122334455',
    sale_date: '2026-05-02T06:58:00',
    items: [
      { product_id: 'prod-007', product_name: 'Golden Morn 1kg', quantity: 6, unit_price: 2100, discount: 0, total: 12600 },
      { product_id: 'prod-008', product_name: 'Semovita 2kg', quantity: 4, unit_price: 1850, discount: 100, total: 7300 },
    ],
    subtotal: 19900,
    discount_amount: 100,
    tax_amount: 1493,
    total_amount: 21293,
    amount_paid: 21293,
    balance_due: 0,
    payment_method: 'digital_wallet',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-006',
    invoice_number: 'INV-20260502-0036',
    store_id: 'store-002',
    store_name: 'Abuja Central',
    customer_id: 'cust-041',
    customer_name: 'Abubakar Suleiman',
    customer_phone: '07033445566',
    sale_date: '2026-05-02T06:44:00',
    items: [
      { product_id: 'prod-009', product_name: 'Nestle Milo Sachet Box', quantity: 20, unit_price: 950, discount: 0, total: 19000 },
    ],
    subtotal: 19000,
    discount_amount: 0,
    tax_amount: 1425,
    total_amount: 20425,
    amount_paid: 20425,
    balance_due: 0,
    payment_method: 'card',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-007',
    invoice_number: 'INV-20260502-0035',
    store_id: 'store-003',
    store_name: 'Port Harcourt',
    customer_id: 'cust-015',
    customer_name: 'Ifeoma Chukwu',
    customer_phone: '08177889900',
    sale_date: '2026-05-02T06:22:00',
    items: [
      { product_id: 'prod-010', product_name: 'Hollandia Yoghurt 1L', quantity: 8, unit_price: 1400, discount: 0, total: 11200 },
      { product_id: 'prod-011', product_name: 'Lacasera 50cl x 12', quantity: 2, unit_price: 3600, discount: 0, total: 7200 },
    ],
    subtotal: 18400,
    discount_amount: 0,
    tax_amount: 1380,
    total_amount: 19780,
    amount_paid: 19780,
    balance_due: 0,
    payment_method: 'cash',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-008',
    invoice_number: 'INV-20260501-0098',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    customer_id: 'cust-056',
    customer_name: 'Rotimi Bankole',
    customer_phone: '09088776655',
    sale_date: '2026-05-01T17:48:00',
    items: [
      { product_id: 'prod-012', product_name: 'Dangote Cement 50kg', quantity: 50, unit_price: 8800, discount: 5000, total: 435000 },
    ],
    subtotal: 440000,
    discount_amount: 5000,
    tax_amount: 32625,
    total_amount: 467625,
    amount_paid: 467625,
    balance_due: 0,
    payment_method: 'bank_transfer',
    payment_status: 'paid',
    notes: 'Bulk order — construction project',
  },
];

export const RECENT_POS: PurchaseOrder[] = [
  {
    id: 'po-001',
    po_number: 'PO-20260501-0019',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    supplier_name: 'Dangote Distribution Ltd',
    order_date: '2026-05-01',
    expected_delivery: '2026-05-04',
    total_amount: 2_450_000,
    status: 'confirmed',
  },
  {
    id: 'po-002',
    po_number: 'PO-20260430-0018',
    store_id: 'store-002',
    store_name: 'Abuja Central',
    supplier_name: 'Nestlé Nigeria Plc',
    order_date: '2026-04-30',
    expected_delivery: '2026-05-03',
    total_amount: 1_180_000,
    status: 'sent',
  },
  {
    id: 'po-003',
    po_number: 'PO-20260429-0017',
    store_id: 'store-003',
    store_name: 'Port Harcourt',
    supplier_name: 'UAC Foods Ltd',
    order_date: '2026-04-29',
    expected_delivery: '2026-05-02',
    total_amount: 876_500,
    status: 'received',
  },
  {
    id: 'po-004',
    po_number: 'PO-20260429-0016',
    store_id: 'store-005',
    store_name: 'Ibadan West',
    supplier_name: 'Honeywell Flour Mills',
    order_date: '2026-04-29',
    expected_delivery: '2026-05-05',
    total_amount: 654_200,
    status: 'draft',
  },
  {
    id: 'po-005',
    po_number: 'PO-20260428-0015',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    supplier_name: 'Chi Limited',
    order_date: '2026-04-28',
    expected_delivery: '2026-05-01',
    total_amount: 412_800,
    status: 'received',
  },
];

export const LOW_STOCK_ALERTS: InventoryAlert[] = [
  { id: 'inv-alert-001', product_name: 'Indomie Carton (40pcs)', sku: 'INDO-CTN-40', store_name: 'Lagos Island', quantity: 4, min_stock_level: 20 },
  { id: 'inv-alert-002', product_name: 'Peak Milk 900g', sku: 'PKM-900G', store_name: 'Abuja Central', quantity: 7, min_stock_level: 30 },
  { id: 'inv-alert-003', product_name: 'Dangote Sugar 50kg', sku: 'DNG-SGR-50', store_name: 'Port Harcourt', quantity: 2, min_stock_level: 15 },
  { id: 'inv-alert-004', product_name: 'Vegetable Oil 5L', sku: 'VEG-OIL-5L', store_name: 'Lagos Island', quantity: 5, min_stock_level: 25 },
  { id: 'inv-alert-005', product_name: 'Golden Morn 1kg', sku: 'GLD-MRN-1K', store_name: 'Ibadan West', quantity: 9, min_stock_level: 40 },
  { id: 'inv-alert-006', product_name: 'Hollandia Yoghurt 1L', sku: 'HOL-YGT-1L', store_name: 'Port Harcourt', quantity: 3, min_stock_level: 20 },
];

export const DAILY_SALES_30: DailySales[] = [
  { date: '03/04', amount: 1_240_000, transactions: 38 },
  { date: '04/04', amount: 980_000, transactions: 31 },
  { date: '05/04', amount: 1_520_000, transactions: 47 },
  { date: '06/04', amount: 1_380_000, transactions: 43 },
  { date: '07/04', amount: 890_000, transactions: 28 },
  { date: '08/04', amount: 640_000, transactions: 21 },
  { date: '09/04', amount: 1_690_000, transactions: 52 },
  { date: '10/04', amount: 1_830_000, transactions: 57 },
  { date: '11/04', amount: 2_110_000, transactions: 64 },
  { date: '12/04', amount: 1_720_000, transactions: 53 },
  { date: '13/04', amount: 1_450_000, transactions: 44 },
  { date: '14/04', amount: 760_000, transactions: 24 },
  { date: '15/04', amount: 1_340_000, transactions: 41 },
  { date: '16/04', amount: 1_980_000, transactions: 61 },
  { date: '17/04', amount: 2_240_000, transactions: 69 },
  { date: '18/04', amount: 1_670_000, transactions: 51 },
  { date: '19/04', amount: 1_890_000, transactions: 58 },
  { date: '20/04', amount: 1_120_000, transactions: 35 },
  { date: '21/04', amount: 880_000, transactions: 27 },
  { date: '22/04', amount: 2_050_000, transactions: 63 },
  { date: '23/04', amount: 2_380_000, transactions: 73 },
  { date: '24/04', amount: 1_940_000, transactions: 60 },
  { date: '25/04', amount: 2_120_000, transactions: 65 },
  { date: '26/04', amount: 1_760_000, transactions: 54 },
  { date: '27/04', amount: 1_430_000, transactions: 44 },
  { date: '28/04', amount: 980_000, transactions: 30 },
  { date: '29/04', amount: 2_680_000, transactions: 82 },
  { date: '30/04', amount: 2_340_000, transactions: 72 },
  { date: '01/05', amount: 3_120_000, transactions: 96 },
  { date: '02/05', amount: 732_900, transactions: 41 },
];

// Extended sales for /sales page
export const ALL_SALES: Sale[] = [
  ...RECENT_SALES,
  {
    id: 'sale-009',
    invoice_number: 'INV-20260501-0097',
    store_id: 'store-005',
    store_name: 'Ibadan West',
    customer_id: 'cust-033',
    customer_name: 'Yetunde Olatunji',
    customer_phone: '08066554433',
    sale_date: '2026-05-01T16:30:00',
    items: [
      { product_id: 'prod-013', product_name: 'Semovita 5kg', quantity: 3, unit_price: 4200, discount: 0, total: 12600 },
    ],
    subtotal: 12600,
    discount_amount: 0,
    tax_amount: 945,
    total_amount: 13545,
    amount_paid: 13545,
    balance_due: 0,
    payment_method: 'cash',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-010',
    invoice_number: 'INV-20260501-0096',
    store_id: 'store-002',
    store_name: 'Abuja Central',
    customer_id: 'cust-009',
    customer_name: 'Chukwuemeka Ibe',
    customer_phone: '07011223344',
    sale_date: '2026-05-01T15:12:00',
    items: [
      { product_id: 'prod-014', product_name: 'Omo Washing Powder 5kg', quantity: 10, unit_price: 3800, discount: 500, total: 37500 },
      { product_id: 'prod-015', product_name: 'Ariel Detergent 2.5kg', quantity: 6, unit_price: 2900, discount: 0, total: 17400 },
    ],
    subtotal: 54900,
    discount_amount: 500,
    tax_amount: 4118,
    total_amount: 58518,
    amount_paid: 30000,
    balance_due: 28518,
    payment_method: 'split',
    payment_status: 'partial',
    notes: 'Cash 30k, balance on credit',
  },
  {
    id: 'sale-011',
    invoice_number: 'INV-20260501-0095',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    customer_id: 'cust-021',
    customer_name: 'Adunola Bello',
    customer_phone: '09044556677',
    sale_date: '2026-05-01T14:05:00',
    items: [
      { product_id: 'prod-016', product_name: 'Dano Milk 360g', quantity: 12, unit_price: 1650, discount: 0, total: 19800 },
    ],
    subtotal: 19800,
    discount_amount: 0,
    tax_amount: 1485,
    total_amount: 21285,
    amount_paid: 21285,
    balance_due: 0,
    payment_method: 'digital_wallet',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-012',
    invoice_number: 'INV-20260501-0094',
    store_id: 'store-003',
    store_name: 'Port Harcourt',
    customer_id: 'cust-044',
    customer_name: 'Ekene Obi',
    customer_phone: '08155667788',
    sale_date: '2026-05-01T12:48:00',
    items: [
      { product_id: 'prod-017', product_name: 'Coca-Cola 50cl x 24', quantity: 5, unit_price: 9600, discount: 0, total: 48000 },
      { product_id: 'prod-018', product_name: 'Sprite 35cl Crate', quantity: 2, unit_price: 6800, discount: 0, total: 13600 },
    ],
    subtotal: 61600,
    discount_amount: 0,
    tax_amount: 4620,
    total_amount: 66220,
    amount_paid: 0,
    balance_due: 66220,
    payment_method: 'credit',
    payment_status: 'credit',
    notes: 'Approved credit — hospitality client',
  },
  {
    id: 'sale-013',
    invoice_number: 'INV-20260430-0089',
    store_id: 'store-002',
    store_name: 'Abuja Central',
    customer_id: 'cust-007',
    customer_name: 'Olumide Fashola',
    customer_phone: '07055678901',
    sale_date: '2026-04-30T16:22:00',
    items: [
      { product_id: 'prod-003', product_name: 'Peak Milk 900g', quantity: 15, unit_price: 2800, discount: 1000, total: 41000 },
    ],
    subtotal: 42000,
    discount_amount: 1000,
    tax_amount: 3075,
    total_amount: 44075,
    amount_paid: 44075,
    balance_due: 0,
    payment_method: 'bank_transfer',
    payment_status: 'paid',
    notes: '',
  },
  {
    id: 'sale-014',
    invoice_number: 'INV-20260430-0088',
    store_id: 'store-001',
    store_name: 'Lagos Island',
    customer_id: 'cust-062',
    customer_name: 'Babatunde Ogunleye',
    customer_phone: '08033445566',
    sale_date: '2026-04-30T11:15:00',
    items: [
      { product_id: 'prod-019', product_name: 'Dangote Cement 50kg', quantity: 100, unit_price: 8800, discount: 20000, total: 860000 },
    ],
    subtotal: 880000,
    discount_amount: 20000,
    tax_amount: 64500,
    total_amount: 924500,
    amount_paid: 924500,
    balance_due: 0,
    payment_method: 'bank_transfer',
    payment_status: 'paid',
    notes: 'Large contractor order',
  },
];