'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import Modal from '@/components/ui/Modal';

import Icon from '@/components/ui/AppIcon';
import { useCurrency } from '@/lib/useCurrency';
import { STORES } from '@/lib/mockData';

interface LineItem {
  product_name: string;
  sku: string;
  quantity: number;
  unit_price: number;
  discount: number;
}

interface PaymentEntry {
  method: string;
  amount: number;
}

interface NewSaleFormData {
  store_id: string;
  customer_name: string;
  customer_phone: string;
  customer_type: string;
  notes: string;
  items: LineItem[];
  discount_amount: number;
  prepayment_applied: number;
  payment_entries: PaymentEntry[];
}

const MOCK_PRODUCTS = [
  { id: 'prod-001', name: 'Indomie Carton (40pcs)', sku: 'INDO-CTN-40', price: 8400 },
  { id: 'prod-002', name: 'Milo 400g Tin', sku: 'MLO-400G', price: 3200 },
  { id: 'prod-003', name: 'Peak Milk 900g', sku: 'PKM-900G', price: 2800 },
  { id: 'prod-004', name: 'Dangote Sugar 50kg', sku: 'DNG-SGR-50', price: 48500 },
  { id: 'prod-005', name: 'Vegetable Oil 5L', sku: 'VEG-OIL-5L', price: 9800 },
  { id: 'prod-006', name: 'Coca-Cola 35cl Crate', sku: 'CCA-35CL-CR', price: 7200 },
  { id: 'prod-007', name: 'Golden Morn 1kg', sku: 'GLD-MRN-1K', price: 2100 },
  { id: 'prod-008', name: 'Semovita 2kg', sku: 'SMV-2KG', price: 1850 },
];

const MOCK_CUSTOMERS = [
  { id: 'cust-012', name: 'Blessing Okafor', phone: '08031234567', type: 'retail', prepayment: 0, outstanding: 0 },
  { id: 'cust-007', name: 'Olumide Fashola', phone: '07055678901', type: 'wholesale', prepayment: 50000, outstanding: 15100 },
  { id: 'cust-019', name: 'Ngozi Amadi', phone: '09012345678', type: 'retail', prepayment: 0, outstanding: 0 },
  { id: 'cust-003', name: 'Taiwo Adeleke', phone: '08099887766', type: 'credit', prepayment: 0, outstanding: 23220 },
  { id: 'cust-028', name: 'Kehinde Salami', phone: '08122334455', type: 'retail', prepayment: 15000, outstanding: 0 },
];

const TAX_RATE = 0.075;

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export default function NewSaleDialog({ open, onClose, onSubmit }: Props) {
  const { format, symbol } = useCurrency();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [saving, setSaving] = useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<typeof MOCK_CUSTOMERS[0] | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<NewSaleFormData>({
    defaultValues: {
      store_id: 'store-001',
      customer_name: '',
      customer_phone: '',
      customer_type: 'retail',
      notes: '',
      items: [{ product_name: '', sku: '', quantity: 1, unit_price: 0, discount: 0 }],
      discount_amount: 0,
      prepayment_applied: 0,
      payment_entries: [{ method: 'cash', amount: 0 }],
    },
  });

  const { fields: itemFields, append: appendItem, remove: removeItem } = useFieldArray({ control, name: 'items' });
  const { fields: payFields, append: appendPay, remove: removePay } = useFieldArray({ control, name: 'payment_entries' });

  const watchedItems = watch('items');
  const watchedDiscount = watch('discount_amount') || 0;
  const watchedPrepayment = watch('prepayment_applied') || 0;
  const watchedPayments = watch('payment_entries');

  const subtotal = watchedItems.reduce((s, item) => {
    const lineTotal = (item.quantity || 0) * (item.unit_price || 0) - (item.discount || 0);
    return s + Math.max(0, lineTotal);
  }, 0);
  const afterDiscount = Math.max(0, subtotal - Number(watchedDiscount));
  const taxAmount = afterDiscount * TAX_RATE;
  const totalAmount = afterDiscount + taxAmount;
  const afterPrepayment = Math.max(0, totalAmount - Number(watchedPrepayment));
  const totalPaid = watchedPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const balanceDue = Math.max(0, afterPrepayment - totalPaid);

  const handleClose = () => {
    reset();
    setStep(1);
    setSelectedCustomer(null);
    setCustomerSearch('');
    onClose();
  };

  const handleFinalSubmit = async () => {
    setSaving(true);
    // Backend integration: POST /api/sales with form data
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    handleClose();
    onSubmit();
  };

  const filteredCustomers = MOCK_CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.phone.includes(customerSearch)
  );
  const filteredProducts = MOCK_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase())
  );

  const STEPS = ['Customer & Store', 'Line Items', 'Payment'];

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="New Sale"
      subtitle={`Step ${step} of 3 — ${STEPS[step - 1]}`}
      size="2xl"
      footer={
        <div className="flex items-center justify-between">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary transition-all active:scale-95"
          >
            Cancel
          </button>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary transition-all active:scale-95 flex items-center gap-1.5"
              >
                <Icon name="ArrowLeftIcon" size={14} />
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                className="btn-primary px-4 py-2 text-sm flex items-center gap-1.5"
              >
                Continue
                <Icon name="ArrowRightIcon" size={14} />
              </button>
            ) : (
              <button
                onClick={handleSubmit(handleFinalSubmit)}
                disabled={saving}
                className="btn-primary px-5 py-2 text-sm flex items-center gap-2 min-w-[120px] justify-center disabled:opacity-70"
              >
                {saving ? (
                  <>
                    <Icon name="ArrowPathIcon" size={14} className="animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    <Icon name="CheckIcon" size={14} />
                    Record Sale
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      }
    >
      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-6">
        {STEPS.map((label, i) => (
          <React.Fragment key={`step-ind-${i}`}>
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  i + 1 < step
                    ? 'bg-green-500 text-white'
                    : i + 1 === step
                    ? 'bg-primary text-white' :'bg-secondary text-muted-foreground'
                }`}
              >
                {i + 1 < step ? <Icon name="CheckIcon" size={12} /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${i + 1 === step ? 'text-foreground' : 'text-muted-foreground'}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-3 transition-all ${i + 1 < step ? 'bg-green-400' : 'bg-border'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* STEP 1: Customer & Store */}
      {step === 1 && (
        <div className="space-y-5">
          {/* Store selector */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Store <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">Select which store this sale is recorded for</p>
            <select {...register('store_id', { required: 'Store is required' })} className="input-base">
              {STORES.filter((s) => s.status === 'active').map((s) => (
                <option key={`ns-store-${s.id}`} value={s.id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
            {errors.store_id && <p className="text-xs text-red-500 mt-1">{errors.store_id.message}</p>}
          </div>

          {/* Customer search */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Customer <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">Search existing customers or enter new details below</p>
            <div className="relative">
              <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name or phone…"
                value={customerSearch}
                onChange={(e) => { setCustomerSearch(e.target.value); setShowCustomerDropdown(true); }}
                onFocus={() => setShowCustomerDropdown(true)}
                className="input-base pl-9"
              />
              {showCustomerDropdown && filteredCustomers.length > 0 && (
                <div className="absolute z-20 top-full left-0 right-0 bg-card border border-border rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto scrollbar-thin">
                  {filteredCustomers.map((c) => (
                    <button
                      key={`ns-cust-${c.id}`}
                      type="button"
                      onClick={() => {
                        setSelectedCustomer(c);
                        setCustomerSearch(c.name);
                        setValue('customer_name', c.name);
                        setValue('customer_phone', c.phone);
                        setValue('customer_type', c.type);
                        if (c.prepayment > 0) setValue('prepayment_applied', c.prepayment);
                        setShowCustomerDropdown(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-muted text-left transition-colors"
                    >
                      <div>
                        <p className="text-xs font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.phone} · {c.type}</p>
                      </div>
                      {c.prepayment > 0 && (
                        <span className="text-xs text-green-600 font-medium">
                          Prepay: {format(c.prepayment)}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Customer fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">
                Customer Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('customer_name', { required: 'Name is required' })}
                type="text"
                placeholder="e.g. Blessing Okafor"
                className="input-base"
              />
              {errors.customer_name && <p className="text-xs text-red-500 mt-1">{errors.customer_name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Phone Number</label>
              <input
                {...register('customer_phone')}
                type="tel"
                placeholder="e.g. 08031234567"
                className="input-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Customer Type</label>
            <select {...register('customer_type')} className="input-base">
              <option value="retail">Retail</option>
              <option value="wholesale">Wholesale</option>
              <option value="credit">Credit Account</option>
            </select>
          </div>

          {/* Customer balance info */}
          {selectedCustomer && (selectedCustomer.prepayment > 0 || selectedCustomer.outstanding > 0) && (
            <div className="p-3 rounded-lg border border-blue-200 bg-blue-50 space-y-1">
              <p className="text-xs font-semibold text-blue-700">Customer Account Summary</p>
              {selectedCustomer.prepayment > 0 && (
                <p className="text-xs text-blue-600">
                  Prepayment balance: <span className="font-semibold">{format(selectedCustomer.prepayment)}</span> (will be applied)
                </p>
              )}
              {selectedCustomer.outstanding > 0 && (
                <p className="text-xs text-amber-700">
                  Outstanding balance: <span className="font-semibold">{format(selectedCustomer.outstanding)}</span>
                </p>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Notes</label>
            <textarea
              {...register('notes')}
              rows={2}
              placeholder="Optional — e.g. delivery instructions, special terms…"
              className="input-base resize-none"
            />
          </div>
        </div>
      )}

      {/* STEP 2: Line Items */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Add Product</label>
            <p className="text-xs text-muted-foreground mb-2">Search and select products to add to the sale</p>
            <div className="relative">
              <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search product name or SKU…"
                value={productSearch}
                onChange={(e) => { setProductSearch(e.target.value); setShowProductDropdown(true); }}
                onFocus={() => setShowProductDropdown(true)}
                className="input-base pl-9"
              />
              {showProductDropdown && productSearch && filteredProducts.length > 0 && (
                <div className="absolute z-20 top-full left-0 right-0 bg-card border border-border rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto scrollbar-thin">
                  {filteredProducts.map((p) => (
                    <button
                      key={`ns-prod-${p.id}`}
                      type="button"
                      onClick={() => {
                        appendItem({ product_name: p.name, sku: p.sku, quantity: 1, unit_price: p.price, discount: 0 });
                        setProductSearch('');
                        setShowProductDropdown(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-muted text-left transition-colors"
                    >
                      <div>
                        <p className="text-xs font-medium text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.sku}</p>
                      </div>
                      <span className="text-xs font-semibold text-foreground tabular-nums">
                        {format(p.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Line items table */}
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Product</th>
                  <th className="text-left px-3 py-2.5 font-medium text-muted-foreground w-20">SKU</th>
                  <th className="text-center px-3 py-2.5 font-medium text-muted-foreground w-20">Qty</th>
                  <th className="text-right px-3 py-2.5 font-medium text-muted-foreground w-28">Unit Price ({symbol})</th>
                  <th className="text-right px-3 py-2.5 font-medium text-muted-foreground w-24">Discount ({symbol})</th>
                  <th className="text-right px-3 py-2.5 font-medium text-muted-foreground w-28">Line Total</th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {itemFields.map((field, idx) => {
                  const qty = Number(watchedItems[idx]?.quantity) || 0;
                  const price = Number(watchedItems[idx]?.unit_price) || 0;
                  const disc = Number(watchedItems[idx]?.discount) || 0;
                  const lineTotal = Math.max(0, qty * price - disc);
                  return (
                    <tr key={`li-${field.id}`} className="border-b border-border last:border-0">
                      <td className="px-3 py-2">
                        <input
                          {...register(`items.${idx}.product_name`, { required: true })}
                          type="text"
                          placeholder="Product name"
                          className="input-base text-xs py-1.5"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          {...register(`items.${idx}.sku`)}
                          type="text"
                          placeholder="SKU"
                          className="input-base text-xs py-1.5"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          {...register(`items.${idx}.quantity`, { valueAsNumber: true, min: 1 })}
                          type="number"
                          min={1}
                          className="input-base text-xs py-1.5 text-center"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          {...register(`items.${idx}.unit_price`, { valueAsNumber: true, min: 0 })}
                          type="number"
                          min={0}
                          step="0.01"
                          className="input-base text-xs py-1.5 text-right"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          {...register(`items.${idx}.discount`, { valueAsNumber: true, min: 0 })}
                          type="number"
                          min={0}
                          step="0.01"
                          className="input-base text-xs py-1.5 text-right"
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-semibold tabular-nums text-foreground">
                        {format(lineTotal)}
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          disabled={itemFields.length === 1}
                          className="w-6 h-6 rounded-md hover:bg-red-100 flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                          aria-label="Remove line item"
                        >
                          <Icon name="TrashIcon" size={12} className="text-red-500" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => appendItem({ product_name: '', sku: '', quantity: 1, unit_price: 0, discount: 0 })}
            className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline"
          >
            <Icon name="PlusCircleIcon" size={14} />
            Add another line item
          </button>

          {/* Totals summary */}
          <div className="border border-border rounded-lg p-4 bg-muted/30 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium text-foreground">{format(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">Order Discount ({symbol})</span>
              <input
                {...register('discount_amount', { valueAsNumber: true, min: 0 })}
                type="number"
                min={0}
                step="0.01"
                className="input-base text-xs py-1 w-36 text-right"
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>VAT (7.5%)</span>
              <span className="tabular-nums font-medium text-foreground">{format(taxAmount)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-foreground border-t border-border pt-2 mt-1">
              <span>Total</span>
              <span className="tabular-nums">{format(totalAmount)}</span>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Payment */}
      {step === 3 && (
        <div className="space-y-5">
          {/* Order summary recap */}
          <div className="p-4 rounded-lg border border-border bg-muted/30 space-y-1.5">
            <p className="text-xs font-semibold text-foreground mb-2">Order Summary</p>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Subtotal</span>
              <span className="tabular-nums">{format(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Discount</span>
              <span className="tabular-nums text-red-500">- {format(Number(watchedDiscount))}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>VAT (7.5%)</span>
              <span className="tabular-nums">{format(taxAmount)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-foreground border-t border-border pt-2">
              <span>Total Due</span>
              <span className="tabular-nums">{format(totalAmount)}</span>
            </div>
          </div>

          {/* Prepayment */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Apply Prepayment Balance ({symbol})
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              {selectedCustomer && selectedCustomer.prepayment > 0
                ? `Customer has ${format(selectedCustomer.prepayment)} prepayment available`
                : 'No prepayment balance on file for this customer'}
            </p>
            <input
              {...register('prepayment_applied', { valueAsNumber: true, min: 0 })}
              type="number"
              min={0}
              step="0.01"
              max={selectedCustomer?.prepayment ?? 0}
              className="input-base"
              placeholder="0.00"
            />
            {Number(watchedPrepayment) > 0 && (
              <p className="text-xs text-green-600 mt-1">
                After prepayment: <span className="font-semibold">{format(afterPrepayment)}</span> remaining
              </p>
            )}
          </div>

          {/* Payment entries */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <label className="block text-xs font-medium text-foreground">Payment Methods</label>
                <p className="text-xs text-muted-foreground mt-0.5">Add multiple methods for split payments</p>
              </div>
              <button
                type="button"
                onClick={() => appendPay({ method: 'cash', amount: 0 })}
                className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
              >
                <Icon name="PlusIcon" size={12} />
                Split
              </button>
            </div>
            <div className="space-y-2">
              {payFields.map((field, idx) => (
                <div key={`pay-${field.id}`} className="flex items-center gap-2">
                  <select
                    {...register(`payment_entries.${idx}.method`)}
                    className="input-base flex-1"
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Card (POS)</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="digital_wallet">e-Wallet (Opay/Palmpay)</option>
                    <option value="credit">Credit Account</option>
                  </select>
                  <input
                    {...register(`payment_entries.${idx}.amount`, { valueAsNumber: true, min: 0 })}
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="Amount"
                    className="input-base w-40 text-right"
                  />
                  <button
                    type="button"
                    onClick={() => removePay(idx)}
                    disabled={payFields.length === 1}
                    className="w-8 h-8 rounded-lg hover:bg-red-100 flex items-center justify-center transition-all disabled:opacity-30 shrink-0"
                    aria-label="Remove payment entry"
                  >
                    <Icon name="MinusCircleIcon" size={15} className="text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Balance summary */}
          <div className={`p-4 rounded-lg border space-y-2 ${balanceDue > 0 ? 'border-amber-200 bg-amber-50' : 'border-green-200 bg-green-50'}`}>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Amount Paid</span>
              <span className="tabular-nums font-semibold text-foreground">{format(totalPaid + Number(watchedPrepayment))}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span className={balanceDue > 0 ? 'text-amber-700' : 'text-green-700'}>
                {balanceDue > 0 ? 'Balance Due' : 'Change / Overpayment'}
              </span>
              <span className={`tabular-nums ${balanceDue > 0 ? 'text-amber-700' : 'text-green-700'}`}>
                {format(Math.abs(balanceDue))}
              </span>
            </div>
            {balanceDue > 0 && (
              <p className="text-xs text-amber-600">
                Remaining balance will be recorded as credit on the customer account
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Sale Notes</label>
            <textarea
              {...register('notes')}
              rows={2}
              placeholder="Optional — delivery notes, special instructions…"
              className="input-base resize-none"
            />
          </div>
        </div>
      )}
    </Modal>
  );
}