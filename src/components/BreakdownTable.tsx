import { BloodTestResult, BloodTestInput } from '../logic/bloodTestCalculations';
interface Props { result: BloodTestResult; inputs: BloodTestInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const typeLabels: Record<string, string> = { basic: 'Basic (CBC, Lipid Panel)', metabolic: 'Metabolic Panel', hormone: 'Hormone Panel', specialty: 'Specialty' };
    const facLabels: Record<string, string> = { hospital_lab: 'Hospital Lab', independent_lab: 'Independent Lab' };
    const insLabels: Record<string, string> = { insured: 'Insured', uninsured: 'Uninsured / Self-Pay', high_deductible: 'High Deductible' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Test Type</td><td style={{ textAlign: 'right' }}>{typeLabels[inputs.testType]}</td></tr>
        <tr><td>Number of Tests</td><td style={{ textAlign: 'right' }}>{inputs.numberOfTests}</td></tr>
        <tr><td>Facility Type</td><td style={{ textAlign: 'right' }}>{facLabels[inputs.facilityType]}</td></tr>
        <tr><td>Insurance Status</td><td style={{ textAlign: 'right' }}>{insLabels[inputs.insuranceStatus]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Lab Processing</td><td style={{ textAlign: 'right' }}>{fmt(result.labProcessingLow)} &ndash; {fmt(result.labProcessingHigh)}</td></tr>
        <tr><td>Collection Fee</td><td style={{ textAlign: 'right' }}>{fmt(result.collectionFeeLow)} &ndash; {fmt(result.collectionFeeHigh)}</td></tr>
        <tr><td>Additional Test Fees</td><td style={{ textAlign: 'right' }}>{fmt(result.additionalTestFeesLow)} &ndash; {fmt(result.additionalTestFeesHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
