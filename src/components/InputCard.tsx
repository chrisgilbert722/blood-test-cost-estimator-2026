import { BloodTestInput } from '../logic/bloodTestCalculations';
interface Props { inputs: BloodTestInput; setInputs: (v: BloodTestInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'numberOfTests' ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Test Type</label><select value={inputs.testType} onChange={e => u('testType', e.target.value)}><option value="basic">Basic (CBC, Lipid Panel)</option><option value="metabolic">Metabolic Panel</option><option value="hormone">Hormone Panel</option><option value="specialty">Specialty (Autoimmune, Cancer Markers)</option></select></div>
            <div className="input-group"><label>Number of Tests</label><input type="number" min="1" max="20" value={inputs.numberOfTests} onChange={e => u('numberOfTests', e.target.value)} /></div>
            <div className="input-group"><label>Facility Type</label><select value={inputs.facilityType} onChange={e => u('facilityType', e.target.value)}><option value="independent_lab">Independent Lab</option><option value="hospital_lab">Hospital Lab</option></select></div>
            <div className="input-group"><label>Insurance Status</label><select value={inputs.insuranceStatus} onChange={e => u('insuranceStatus', e.target.value)}><option value="insured">Insured</option><option value="uninsured">Uninsured / Self-Pay</option><option value="high_deductible">High Deductible Plan</option></select></div>
        </div></div>);
}
