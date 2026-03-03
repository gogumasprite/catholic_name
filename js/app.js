/**
 * Main Application Lifecycle
 */

// 관상 데이터 인라인 — fetch 불필요, 항상 즉시 사용 가능
const PHYSIOGNOMY_DATA = {
    physiognomy_results: [
        {
            id: 'type_wood',
            trait: '온화함과 포용력',
            male_names: [
                '프란치스코 (Franciscus)', '요셉 (Iosephus)', '루카 (Lucas)',
                '안토니오 (Antonius)', '베네딕토 (Benedictus)', '알로이시오 (Aloysius)',
                '라파엘 (Raphael)', '요아킴 (Ioachim)', '필리포 (Philippus)', '가스파르 (Gasparus)'
            ],
            female_names: [
                '데레사 (Teresia)', '모니카 (Monica)', '클라라 (Clara)',
                '마르타 (Martha)', '로사 (Rosa)', '베로니카 (Veronica)',
                '세실리아 (Caecilia)', '소피아 (Sophia)', '아나스타시아 (Anastasia)', '제노베파 (Genovefa)'
            ],
            bible_verse: '사랑은 참아줍니다. 사랑은 친절합니다. (1코린 13,4)',
            description: '눈매가 부드럽고 턱선이 유려하여 주변에 평안을 주는 관상입니다. 타인의 마음을 잘 헤아리는 따뜻한 에너지를 가졌습니다.'
        },
        {
            id: 'type_fire',
            trait: '열정과 에너지',
            male_names: [
                '바오로 (Paulus)', '베드로 (Petrus)', '야고보 (Iacobus)',
                '이냐시오 (Ignatius)', '스테파노 (Stephanus)', '마르코 (Marcus)',
                '엘리야 (Elias)', '다니엘 (Daniel)', '바르나바 (Barnabas)', '암브로시오 (Ambrosius)'
            ],
            female_names: [
                '루치아 (Lucia)', '아가타 (Agatha)', '페르페투아 (Perpetua)',
                '펠리치타스 (Felicitas)', '빅토리아 (Victoria)', '바르바라 (Barbara)',
                '크리스티나 (Christina)', '마르가리타 (Margarita)', '유스티나 (Iustina)', '막달레나 (Magdalena)'
            ],
            bible_verse: '기뻐하는 이들과 함께 기뻐하고 우는 이들과 함께 우십시오. (로마 12,15)',
            description: '이목구비가 뚜렷하고 시선에 힘이 있는 관상입니다. 무리를 이끄는 리더십이 뛰어나며, 목표를 향한 추진력이 남다릅니다.'
        },
        {
            id: 'type_earth',
            trait: '순수함과 성실함',
            male_names: [
                '요한 (Ioannes)', '마태오 (Matthaeus)', '티모테오 (Timotheus)',
                '안드레아 (Andreas)', '바르톨로메오 (Bartholomaeus)', '실베스테르 (Silvester)',
                '타르시시오 (Tarcisius)', '빈첸시오 (Vincentius)', '패트리치오 (Patricius)', '시메온 (Simeon)'
            ],
            female_names: [
                '아녜스 (Agnes)', '마리아 (Maria)', '엘리사벳 (Elisabeth)',
                '베아트리체 (Beatrix)', '마틸다 (Mathilda)', '로살리아 (Rosalia)',
                '도로테아 (Dorothea)', '율리아나 (Iuliana)', '파울라 (Paula)', '제르트루다 (Gertrudis)'
            ],
            bible_verse: '마음이 깨끗한 사람들은 행복하다. 그들은 하느님을 볼 것이다. (마태 5,8)',
            description: '맑은 눈망울과 균형 잡힌 인상을 가진 관상입니다. 겉과 속이 다르지 않으며, 한 번 맺은 인연을 진중하게 대하는 뚝심이 있습니다.'
        },
        {
            id: 'type_metal',
            trait: '강직함과 결단력',
            male_names: [
                '미카엘 (Michael)', '가브리엘 (Gabriel)', '조르조 (Georgius)',
                '레오 (Leo)', '세바스티아노 (Sebastianus)', '막시밀리아노 (Maximilianus)',
                '보니파시오 (Bonifacius)', '콘스탄티노 (Constantinus)', '빅토르 (Victor)', '유스티노 (Iustinus)'
            ],
            female_names: [
                '가브리엘라 (Gabriela)', '테오도라 (Theodora)', '클로틸다 (Clotilda)',
                '마르첼리나 (Marcellina)', '아우렐리아 (Aurelia)', '프리스카 (Prisca)',
                '레오니아 (Leonia)', '율리아 (Iulia)', '보나 (Bona)', '바실리사 (Basilissa)'
            ],
            bible_verse: '두려워하지 마라. 내가 너와 함께 있다. (이사 41,10)',
            description: '눈썹이 짙고 선이 굵어 흔들림 없는 강직한 관상입니다. 불의에 타협하지 않고 옳은 길을 묵묵히 걸어가는 단단함이 돋보입니다.'
        },
        {
            id: 'type_water',
            trait: '지혜와 통찰력',
            male_names: [
                '토마스 (Thomas)', '아우구스티노 (Augustinus)', '그레고리오 (Gregorius)',
                '알베르토 (Albertus)', '안셀모 (Anselmus)', '이시도로 (Isidorus)',
                '클레멘스 (Clemens)', '이레네오 (Irenaeus)', '힐라리오 (Hilarius)', '디오니시오 (Dionysius)'
            ],
            female_names: [
                '카타리나 (Catharina)', '힐데가르다 (Hildegarda)', '안젤라 (Angela)',
                '브리지타 (Birgitta)', '마르첼라 (Marcella)', '멜라니아 (Melania)',
                '에디트 (Editha)', '마리안나 (Marianna)', '에우페미아 (Euphemia)', '테클라 (Thecla)'
            ],
            bible_verse: '지혜를 얻는 것이 금을 얻는 것보다 낫고, 명철을 얻는 것이 은을 얻는 것보다 낫다. (잠언 16,16)',
            description: '미간이 적당히 넓고 사색적인 눈빛을 가진 관상입니다. 상황을 객관적으로 분석하고 본질을 꿰뚫어 보는 통찰력이 뛰어납니다.'
        }
    ]
};

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Elements
    const video = document.getElementById('webcam');
    const canvasElement = document.getElementById('output_canvas');
    const snapshotImg = document.getElementById('captured-image');
    const resultPhoto = document.getElementById('result-photo');
    const progressBar = document.getElementById('progress-bar');
    const analyzingStatus = document.getElementById('analyzing-status');
    const qrTarget = document.getElementById('qrcode');

    // UI Result Elements
    const ui = {
        trait:    document.getElementById('result-type-name'),
        desc:     document.getElementById('result-type-meaning'),
        saint:    document.getElementById('result-saint'),
        verse:    document.getElementById('result-verse'),
        datetime: document.getElementById('result-datetime')
    };

    // 2. Global State
    // analyzer는 즉시 인라인 데이터로 초기화 — 네트워크 실패와 무관
    let faceLandmarker = null;
    let analyzer = new FaceAnalyzer(PHYSIOGNOMY_DATA);
    let rawPhotoData = null;
    let analyzedAt = null;

    // 3. MediaPipe 초기화 (백그라운드) — 실패해도 analyzer fallback 동작
    const initPromise = (async () => {
        try {
            const { FilesetResolver, FaceLandmarker } = await import(
                'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.9/vision_bundle.mjs'
            );

            const vision = await FilesetResolver.forVisionTasks(
                'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.9/wasm'
            );
            const opts = {
                baseOptions: { modelAssetPath: './js/vendor/face_landmarker.task' },
                outputFaceBlendshapes: true,
                runningMode: 'IMAGE',
                numFaces: 1
            };

            try {
                faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
                    ...opts,
                    baseOptions: { ...opts.baseOptions, delegate: 'GPU' }
                });
            } catch (gpuErr) {
                console.warn('[App] GPU 실패, CPU로 재시도:', gpuErr);
                faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
                    ...opts,
                    baseOptions: { ...opts.baseOptions, delegate: 'CPU' }
                });
            }

            console.log('[App] MediaPipe 초기화 완료');
        } catch (err) {
            console.warn('[App] MediaPipe 로드 실패 (analyzer fallback 사용):', err.message);
        }
    })();

    // 4. State Handlers
    document.getElementById('btn-start').onclick = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: 720, height: 1280 }
            });
            video.srcObject = stream;
            UI.set(AppState.CAMERA);
        } catch (e) {
            alert('카메라 접근 권한이 필요합니다.');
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

        const tracks = video.srcObject.getTracks();
        tracks.forEach(t => t.stop());
        video.srcObject = null;

        UI.set(AppState.PREVIEW);
    };

    document.getElementById('btn-retake').onclick = () => {
        document.getElementById('btn-start').click();
    };

    // ── 분석 버튼 ──────────────────────────────────────────────
    document.getElementById('btn-analyze').onclick = async () => {
        analyzedAt = new Date();
        UI.set(AppState.ANALYZING);
        progressBar.style.width = '0%';

        // MediaPipe 대기 (이미 완료됐으면 즉시 통과, 최대 8초)
        if (faceLandmarker === null) {
            analyzingStatus.textContent = 'AI 모델 준비 중...';
            await Promise.race([initPromise, new Promise(r => setTimeout(r, 8000))]);
        }

        analyzingStatus.textContent = '얼굴 특징점을 분석하고 있습니다';
        await animateProgress(progressBar, 1000);
        await performAIAnalysis();
    };

    function animateProgress(bar, durationMs) {
        return new Promise((resolve) => {
            const STEPS = 20;
            const interval = durationMs / STEPS;
            let step = 0;
            const timer = setInterval(() => {
                step++;
                bar.style.width = `${(step / STEPS) * 100}%`;
                if (step >= STEPS) {
                    clearInterval(timer);
                    resolve();
                }
            }, interval);
        });
    }

    async function performAIAnalysis() {
        try {
            let recommendation = null;

            if (faceLandmarker && analyzer) {
                try {
                    const img = new Image();
                    img.src = rawPhotoData;
                    await img.decode();
                    const results = faceLandmarker.detect(img);
                    recommendation = analyzer.analyze(results.faceLandmarks[0] || []);
                } catch (detectErr) {
                    console.warn('[App] detect 실패, fallback 사용:', detectErr);
                }
            }

            if (!recommendation) {
                console.warn('[App] fallback 분석 사용');
                recommendation = analyzer.analyze([]);
            }

            // 이름 풀에서 랜덤 선택
            const pickRandom = arr => arr[Math.floor(Math.random() * arr.length)];
            const maleName   = pickRandom(recommendation.male_names);
            const femaleName = pickRandom(recommendation.female_names);

            // 날짜/시간 포맷
            const dtFmt = analyzedAt.toLocaleString('ko-KR', {
                year: 'numeric', month: 'long', day: 'numeric',
                weekday: 'short', hour: '2-digit', minute: '2-digit'
            });

            // 결과 UI 업데이트
            resultPhoto.src = rawPhotoData;
            ui.datetime.innerText = dtFmt;
            ui.trait.innerText = recommendation.trait;
            ui.desc.innerText  = recommendation.description;
            ui.saint.innerHTML = `남: ${maleName}<br>여: ${femaleName}`;
            ui.verse.innerText = recommendation.bible_verse;

            // 날짜를 ASCII 포맷으로 (YYYY-MM-DD HH:MM)
            const pad = n => String(n).padStart(2, '0');
            const dtAscii = `${analyzedAt.getFullYear()}-${pad(analyzedAt.getMonth()+1)}-${pad(analyzedAt.getDate())} ${pad(analyzedAt.getHours())}:${pad(analyzedAt.getMinutes())}`;
            const extractEng = s => { const m = s.match(/\(([^)]+)\)/); return m ? m[1] : s; };

            // QR 코드 생성 — 긴 텍스트 실패 시 짧은 버전으로 폴백
            const qrFull = [
                '[세례명 추천 결과]',
                dtAscii,
                `남: ${maleName}`,
                `여: ${femaleName}`,
                `말씀: ${recommendation.bible_verse}`
            ].join('\n');
            const qrShort = [
                '[BAPTISMAL NAME]',
                dtAscii,
                `MALE: ${extractEng(maleName)}`,
                `FEMALE: ${extractEng(femaleName)}`
            ].join('\n');

            qrTarget.innerHTML = '';
            const makeQR = (text, level) => new QRCode(qrTarget, {
                text, width: 180, height: 180,
                colorDark: '#1a4d8c', colorLight: '#ffffff',
                correctLevel: level
            });
            try {
                makeQR(qrFull, QRCode.CorrectLevel.L);
            } catch (e1) {
                qrTarget.innerHTML = '';
                try { makeQR(qrShort, QRCode.CorrectLevel.M); } catch (e2) { /* silent */ }
            }

            UI.set(AppState.RESULT);

        } catch (err) {
            console.error('[App] 분석 오류:', err);
            analyzingStatus.textContent = '오류: ' + (err.message || String(err));
            setTimeout(() => UI.set(AppState.PREVIEW), 4000);
        }
    }

    document.getElementById('btn-exit').onclick = () => {
        UI.set(AppState.IDLE);
    };
});
