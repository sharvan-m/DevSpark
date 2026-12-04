package com.devspark;

/**
 * DEVSPARK '27 — Registration & Fee Validation Utility.
 * Enforces team size limits and computes INR registration totals.
 */
public final class RegistrationRuleEngine {
    public static final int MAX_TEAM_SIZE = 4;
    public static final int DEVSPARK_FEE_INR = 650;
    public static final int PITCHSPARK_FEE_INR = 500;
    public static final int COMBO_FEE_INR = 900;

    private RegistrationRuleEngine() {}

    public static int computeFeeInr(String track, int members) {
        if (members < 1 || members > MAX_TEAM_SIZE) {
            throw new IllegalArgumentException("Team size must be 1 to " + MAX_TEAM_SIZE);
        }
        return switch (track.toLowerCase()) {
            case "devspark" -> DEVSPARK_FEE_INR * members;
            case "pitchspark" -> PITCHSPARK_FEE_INR * members;
            case "combo" -> COMBO_FEE_INR * members;
            default -> throw new IllegalArgumentException("Unknown track: " + track);
        };
    }

    public static void main(String[] args) {
        System.out.println("DEVSPARK '27 Combo (4 members): INR " + computeFeeInr("combo", 4));
    }
}
