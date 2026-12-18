package com.devspark;

/**
 * DEVSPARK '27 — Hackathon Registration & Fee Validation Utility.
 * Enforces team size limits and computes INR registration totals.
 */
public final class RegistrationRuleEngine {
    public static final int MAX_TEAM_SIZE = 4;
    public static final int DEVSPARK_FEE_INR = 650;

    private RegistrationRuleEngine() {}

    public static int computeFeeInr(int members) {
        if (members < 1 || members > MAX_TEAM_SIZE) {
            throw new IllegalArgumentException("Team size must be 1 to " + MAX_TEAM_SIZE);
        }
        return DEVSPARK_FEE_INR * members;
    }

    public static void main(String[] args) {
        System.out.println("DEVSPARK '27 Hackathon (4 members): INR " + computeFeeInr(4));
    }
}
