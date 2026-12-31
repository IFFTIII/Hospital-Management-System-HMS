export interface Receipt {
  id: string;
  receipt_number: string;
  payment_id: string;
  invoice_number: string;
  patient_name: string;
  mrn: string;
  amount: number;
  method: string;
  issued_at: string;
  issued_by?: string | null;
}
