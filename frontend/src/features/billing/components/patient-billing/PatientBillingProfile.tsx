import type { PatientBillingData } from "../../types/billing.types";
import { PatientBillingSummary } from "./PatientBillingSummary";
import { PatientBillingHistory } from "./PatientBillingHistory";
export function PatientBillingProfile({ data }: { data: PatientBillingData }) { return <div className="space-y-6"><PatientBillingSummary data={data}/><PatientBillingHistory data={data}/></div>; }
