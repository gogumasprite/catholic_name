/**
 * Main Application Lifecycle
 */
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Elements
    const video = document.getElementById('webcam');
    const canvasElement = document.getElementById('output_canvas');
    const snapshotImg = document.getElementById('captured-image');
    const resultPhoto = document.getElementById('result-photo');
    const progressBar = document.getElementById('progress-bar');
    const qrTarget = document.getElementById('qrcode');

    // UI Result Elements
    const ui = {
        trait: document.getElementById('result-type-name'),
        desc: document.getElementById('result-type-meaning'),
        saint: document.getElementById('result-saint'),
        verse: document.getElementById('result-verse')
    };

    // 2. Global State
    let faceLandmarker;
    let analyzer;
    let rawPhotoData;

    // 3. Initialization
    async function init() {
        try {
            // Load custom dataset
            const response = await fetch('data/physiognomy.json');
            const jsonData = await response.json();
            analyzer = new FaceAnalyzer(jsonData);

            // Init MediaPipe
            const vision = await FilesetResolver.forVisionTasks("./js/vendor");
            faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: `./js/vendor/face_landmarker.task`,
                    delegate: "GPU"
                },
                outputFaceBlendshapes: true,
                runningMode: "IMAGE",
                numFaces: 1
            });

            console.log("App Initialized & Ready");
        } catch (err) {
            console.error("Init Error:", err);
            // alert("오프라인 리소스 초기화 실패. js/vendor 폴더를 확인하세요.");
        }
    }

    // 4. State Handlers
    document.getElementById('btn-start').onclick = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user", width: 720, height: 1280 }
            });
            video.srcObject = stream;
            UI.set(AppState.CAMERA);
        } catch (e) {
            alert("카메라 접근 권한이 필요합니다.");
        }
    };

    document.getElementById('btn-capture').onclick = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');

        // Mirror correction
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0);

        rawPhotoData = canvas.toDataURL('image/jpeg');
        snapshotImg.src = rawPhotoData;

        // Stop camera tracks
        const tracks = video.srcObject.getTracks();
        tracks.forEach(t => t.stop());
        video.srcObject = null;

        UI.set(AppState.PREVIEW);
    };

    document.getElementById('btn-retake').onclick = () => {
        document.getElementById('btn-start').click(); // Re-trigger camera start
    };

    document.getElementById('btn-analyze').onclick = () => {
        UI.set(AppState.ANALYZING);

        // Simulated Analysis Effect
        let progress = 0;
        const timer = setInterval(() => {
            progress += 4;
            progressBar.style.width = `${progress}%`;
            if (progress >= 100) {
                clearInterval(timer);
                performAIAnalysis();
            }
        }, 80);
    };

    async function performAIAnalysis() {
        const img = new Image();
        img.src = rawPhotoData;
        await img.decode();

        const results = faceLandmarker.detect(img);
        const recommendation = analyzer.analyze(results.faceLandmarks[0] || []);

        // Update Results UI
        resultPhoto.src = rawPhotoData;
        ui.trait.innerText = recommendation.trait;
        ui.desc.innerText = recommendation.description;
        ui.saint.innerHTML = `남: ${recommendation.male_name}<br>여: ${recommendation.female_name}`;
        ui.verse.innerText = recommendation.bible_verse;

        // Generate QR Code
        qrTarget.innerHTML = "";
        const qrContent = `[BAPTISMAL NAME]\nMALE: ${recommendation.male_name}\nFEMALE: ${recommendation.female_name}\n\nVERSE: ${recommendation.bible_verse}`;

        new QRCode(qrTarget, {
            text: qrContent,
            width: 180,
            height: 180,
            colorDark: "#1a4d8c",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        UI.set(AppState.RESULT);
    }

    document.getElementById('btn-exit').onclick = () => {
        UI.set(AppState.IDLE);
    };

    // Auto-Init
    init();
});
