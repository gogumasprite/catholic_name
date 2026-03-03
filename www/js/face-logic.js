/**
 * Face Logic & Physiognomy Calculator
 * Handles geometric calculations from MediaPipe landmarks.
 * Focuses on Face Ratios and Jawline Sharpness.
 */
class FaceAnalyzer {
    constructor(data) {
        this.data = data; // Physiognomy JSON data (physiognomy_results)
    }

    /**
     * Map MediaPipe Results to a Result Type
     * @param {Object} landmarks 468+ MediaPipe Landmarks
     */
    analyze(landmarks) {
        if (!landmarks || landmarks.length === 0) return this.data.physiognomy_results[0];

        // 1. Core Landmark Indices
        const topForehead = landmarks[10];      // Forehead top
        const chinBottom = landmarks[152];      // Chin bottom
        const leftCheek = landmarks[234];       // Left cheekbone
        const rightCheek = landmarks[454];      // Right cheekbone
        const leftJaw = landmarks[172];         // Left jawline
        const rightJaw = landmarks[397];        // Right jawline
        const noseTip = landmarks[1];           // Nose tip

        // 2. Geometric Calculations
        const faceHeight = this._dist(topForehead, chinBottom);
        const faceWidth = this._dist(leftCheek, rightCheek);
        const jawWidth = this._dist(leftJaw, rightJaw);

        // Ratio 1: Face Height to Width (Oval vs Round vs Long)
        const ratioHW = faceHeight / faceWidth;

        // Ratio 2: Jaw to Face Width (Sharpness/Definition)
        const jawRatio = jawWidth / faceWidth;

        console.log(`Face Analysis - HW Ratio: ${ratioHW.toFixed(2)}, Jaw Ratio: ${jawRatio.toFixed(2)}`);

        // 3. Decision Logic (Mapping to 5 Elemental Types)
        let selectedId = "type_earth"; // Default

        // Type Wood (Compassion/Round): Low HW Ratio, Soft Jaw
        if (ratioHW < 1.15 && jawRatio < 0.75) {
            selectedId = "type_wood";
        }
        // Type Fire (Energy/Tapered): Moderate HW Ratio, Very Tapered Jaw
        else if (ratioHW >= 1.15 && ratioHW < 1.3 && jawRatio < 0.65) {
            selectedId = "type_fire";
        }
        // Type Metal (Fortitude/Square): Moderate HW Ratio, Wide/Strong Jaw
        else if (jawRatio > 0.82) {
            selectedId = "type_metal";
        }
        // Type Water (Wisdom/Long): High HW Ratio
        else if (ratioHW >= 1.35) {
            selectedId = "type_water";
        }
        // Type Earth (Stability/Balanced): Balanced proportions
        else {
            selectedId = "type_earth";
        }

        return this.data.physiognomy_results.find(t => t.id === selectedId) || this.data.physiognomy_results[0];
    }

    _dist(p1, p2) {
        return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2) + Math.pow(p1.z - p2.z, 2));
    }
}
