export interface BloodTestInput {
    testType: 'basic' | 'metabolic' | 'hormone' | 'specialty';
    numberOfTests: number;
    facilityType: 'hospital_lab' | 'independent_lab';
    insuranceStatus: 'insured' | 'uninsured' | 'high_deductible';
}

export interface BloodTestResult {
    totalCostLow: number;
    totalCostHigh: number;
    labProcessingLow: number;
    labProcessingHigh: number;
    collectionFeeLow: number;
    collectionFeeHigh: number;
    additionalTestFeesLow: number;
    additionalTestFeesHigh: number;
    avgTotalCost: number;
}

export function calculateBloodTest(input: BloodTestInput): BloodTestResult {
    const tests = Math.max(1, input.numberOfTests);

    const perTestCosts = {
        basic: { low: 25, high: 80 },
        metabolic: { low: 50, high: 150 },
        hormone: { low: 75, high: 250 },
        specialty: { low: 100, high: 400 },
    } as const;
    const perTest = perTestCosts[input.testType];

    const facilityMultipliers = {
        hospital_lab: 1.6,
        independent_lab: 1.0,
    } as const;
    const facMul = facilityMultipliers[input.facilityType];

    let labProcessingLow = Math.round(perTest.low * facMul);
    let labProcessingHigh = Math.round(perTest.high * facMul);

    let collectionFeeLow = Math.round(15 * facMul);
    let collectionFeeHigh = Math.round(40 * facMul);

    let additionalTestFeesLow = 0;
    let additionalTestFeesHigh = 0;
    if (tests > 1) {
        additionalTestFeesLow = Math.round(perTest.low * (tests - 1) * facMul * 0.85);
        additionalTestFeesHigh = Math.round(perTest.high * (tests - 1) * facMul * 0.85);
    }

    const insuranceMultipliers = {
        insured: { low: 0.10, high: 0.30 },
        uninsured: { low: 1.0, high: 1.0 },
        high_deductible: { low: 0.25, high: 0.55 },
    } as const;
    const ins = insuranceMultipliers[input.insuranceStatus];

    const grossLow = labProcessingLow + collectionFeeLow + additionalTestFeesLow;
    const grossHigh = labProcessingHigh + collectionFeeHigh + additionalTestFeesHigh;

    labProcessingLow = Math.round(labProcessingLow * ins.low);
    labProcessingHigh = Math.round(labProcessingHigh * ins.high);
    collectionFeeLow = Math.round(collectionFeeLow * ins.low);
    collectionFeeHigh = Math.round(collectionFeeHigh * ins.high);
    additionalTestFeesLow = Math.round(additionalTestFeesLow * ins.low);
    additionalTestFeesHigh = Math.round(additionalTestFeesHigh * ins.high);

    const totalCostLow = Math.round(grossLow * ins.low);
    const totalCostHigh = Math.round(grossHigh * ins.high);
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        labProcessingLow,
        labProcessingHigh,
        collectionFeeLow,
        collectionFeeHigh,
        additionalTestFeesLow,
        additionalTestFeesHigh,
        avgTotalCost,
    };
}
