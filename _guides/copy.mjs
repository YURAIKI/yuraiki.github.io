/** Localized answers are shared by the visible guide and the structured page graph. */
export const products = {
  vidlens: {
    packageName: 'com.yuraiki.vidlens', category: 'ProductivityApplication',
    names: ['VidLens', '비드렌즈', '동영상, 이미지, PDF 에서 텍스트 추출', 'Image To Text, PDF To Text'],
    ko: {
      title: 'VidLens 비드렌즈 | 사진·동영상 글자 추출과 검색 가능한 PDF 만들기',
      heading: ['사진 속 글자까지', '검색되는 PDF로'],
      lead: 'VidLens(비드렌즈)는 사진, PDF, 동영상에 보이는 글자를 기기에서 인식하는 Android OCR 앱입니다. 인쇄한 자료는 검색 가능한 PDF로, 강의 화면의 글자는 노트나 자막으로 저장하세요.',
      action: 'PDF 만드는 방법', section: '사진 여러 장을 검색 가능한 PDF로 만드는 방법',
      steps: [
        ['사진을 순서대로 놓으세요', '이미지 가져오기에서 사진을 선택하세요. 길게 눌러 순서를 바꿀 수 있습니다. 스캔한 PDF라면 PDF 가져오기에서 글자 추출을 선택하세요.'],
        ['글자를 인식하고 확인하세요', '원문에 맞는 OCR 언어 팩을 선택하고 분석하세요. 결과를 누르면 해당 페이지를 볼 수 있습니다. 이름과 숫자는 원본과 비교해 주세요.'],
        ['검색 가능한 PDF로 저장하세요', '내보내기에서 검색 가능한 PDF를 선택하세요. A4 또는 원본 크기로 저장한 뒤 파일을 열어 단어를 검색해 보세요.']
      ],
      note: '검색 가능한 PDF 저장은 처음 1회 무료이며 이후 프리미엄이 필요합니다. PDF 바로 보기와 본문 검색에는 프리미엄이 필요하지 않습니다.',
      demo: ['강의 노트', '빛의 굴절', '빛이 물속으로 들어갈 때', '굴절', '다음 검색 결과', '물과 공기의 경계', '굴절로 달라지는 빛의 방향', '예시 문서에서 화살표로 검색 결과를 이동해 보세요.'],
      faq: [
        ['read', '다른 앱에서 PDF를 바로 열 수 있나요?', '파일을 누른 뒤 연결 프로그램에서 VidLens를 고르세요. 앱 안에서는 PDF 가져오기 → 바로 보기를 선택합니다. 기본 리더가 이미 지정되어 있다면 파일 앱의 다른 앱으로 열기를 이용하세요.'],
        ['search', 'PDF에서 단어를 검색했는데 왜 결과가 없나요?', '사진처럼 저장된 스캔본에는 검색할 글자가 없을 수 있습니다. PDF 가져오기 → 글자 추출로 인식한 뒤 검색 가능한 PDF로 저장하세요. 암호로 보호된 PDF는 지원하지 않습니다.'],
        ['results', '여러 페이지에서 같은 단어를 찾으려면 어떻게 하나요?', '검색창 옆의 위·아래 화살표로 검색어가 있는 이전·다음 페이지로 이동합니다. 같은 페이지의 검색어는 모두 강조됩니다. 화면 아래 이전·다음 버튼은 한 쪽씩 이동합니다.'],
        ['video', '동영상에서 자막이나 강의 노트를 만들 수 있나요?', '강의 노트, 자막 정보, 목록 추출 중 하나를 고르고 인식할 화면 영역을 정하세요. 영상에 보이는 글자를 읽어 번역할 수 있고 자막은 시간 정보가 있는 SRT로 저장할 수 있습니다. 음성 받아쓰기는 지원하지 않습니다.'],
        ['export', '무료로 저장할 수 있는 파일은 무엇인가요?', 'TXT 저장은 무료입니다. 작업에 따라 JPG, 이미지 PDF, Word(DOCX), SRT 내보내기에 보상형 광고나 횟수 제한이 적용됩니다. 검색 가능한 PDF는 1회 무료이며 이후에는 프리미엄이 필요합니다.'],
        ['premium', '프리미엄을 새로 구매하거나 복원하려면 어떻게 하나요?', '현재 신규 구매는 Google Play에서 한 번 결제하는 영구 이용권입니다. 광고 없이 정밀 분석과 모든 내보내기 형식을 사용할 수 있습니다. 기존 이용권이나 유효한 구독은 구매한 Google 계정으로 구매 복원을 누르세요.'],
        ['offline', '원본 파일을 서버에 올려야 하나요?', '회원가입 없이 기기에서 문자를 인식하고 번역합니다. 언어 모델을 처음 받거나 업데이트할 때는 인터넷이 필요할 수 있습니다. 최근 작업을 삭제해도 다운로드 폴더에 내보낸 파일은 남습니다.']
      ]
    },
    en: {
      title: 'VidLens | Extract text from video, photos and PDFs on Android',
      heading: ['Turn photos into', 'searchable PDFs'],
      lead: 'VidLens reads text from photos, PDFs and video frames on your Android device. Search a stack of scanned notes, translate on-screen text or save lecture slides as notes and captions.',
      action: 'How to make a PDF', section: 'How to turn photos into a searchable PDF',
      steps: [
        ['Put the pages in order', 'Choose Images and select your photos. Press and hold a photo to reorder it. For an existing scan, choose PDF and then Extract text.'],
        ['Check the recognized text', 'Select the OCR language pack for your document and run the analysis. Tap a result to see its page. Check names and numbers against the original.'],
        ['Save and search', 'Choose Searchable PDF when exporting. Save at A4 or original size, then open the file and search for a word.']
      ],
      note: 'Your first searchable PDF export is free. Further exports in this format require Premium. Opening and searching PDFs is free.',
      demo: ['Lecture notes','Refraction of light','When light travels into water','Refraction','Next matching page','Water and air','Refraction changes the path of light','Use the arrows to try a search in this sample document.'],
      faq: [
        ['read','Can I open a PDF from another app?', 'Tap the file and choose VidLens in the Android app picker. In VidLens, choose PDF and then View PDF. If another reader opens automatically, look for Open with in your file manager.'],
        ['search','Why does my PDF search return no results?', 'Scanned pages may contain only images. Choose PDF, select Extract text, then export a searchable PDF. Password-protected PDFs are not supported.'],
        ['results','How can I find a word across several pages?', 'The arrows by the search box jump to the previous or next matching page. Every match on that page is highlighted. The bottom buttons move one page at a time.'],
        ['video','Can I make subtitles or notes from a video?', 'Choose lecture notes, subtitles or list extraction and select the area to read. You can translate visible text or export timed subtitles as SRT. VidLens reads the screen and does not transcribe audio.'],
        ['export','Which exports are free?', 'TXT is free. Depending on the task, JPG, image PDF, Word (DOCX) and SRT exports may require rewarded ads or have usage limits. The first searchable PDF export is free, then Premium is required.'],
        ['premium','How do I buy or restore Premium?', 'You can buy lifetime access with a single payment on Google Play. Premium removes ads and includes precise analysis and all export formats. To restore lifetime access or an active subscription, select Restore purchases with the original Google Account.'],
        ['offline','Do I have to upload my files?', 'Recognition and translation run on your device without an account. Downloading or updating language models may require internet access. Deleting recent work does not remove exported files from Downloads.']
      ]
    }
  },
  'smart-glasses-scanner': {
    packageName: 'com.yuraiki.scanbluetooth', category: 'UtilitiesApplication',
    names: ['Smart Glasses & Bluetooth Finder', '블루투스 스캐너', '스마트 안경 탐지기, 블루투스 신호검색', 'Find My Lost Devices'],
    ko: {
      title: '블루투스 스캐너 | 내 기기 찾기·스마트 안경 신호 검색·자기장 감지',
      heading: ['잃어버린 이어폰,', '신호를 따라 찾아요'],
      lead: '블루투스 스캐너는 주변의 Bluetooth·BLE 신호를 확인하고 등록한 내 기기를 찾는 Android 앱입니다. 스마트 안경으로 추정되는 신호를 살펴보거나 휴대폰 센서로 자기장 변화를 비교할 수 있습니다.',
      action: '내 기기 찾는 방법', section: '등록한 이어폰을 다시 찾는 방법',
      steps: [
        ['가까이 있을 때 등록하세요', '블루투스를 켜고 주변 기기를 스캔하세요. 본인 기기를 확인한 뒤 등록을 누르면 이름과 Bluetooth 주소가 휴대폰에 저장됩니다.'],
        ['내 기기에서 찾기를 누르세요', '등록한 목록에서 잃어버린 기기를 골라 찾기를 누르세요. 주변의 다른 신호를 제외하고 선택한 기기의 신호만 볼 수 있습니다.'],
        ['신호의 변화를 비교하세요', '몇 걸음씩 이동해 신호가 강해지는 곳을 비교하세요. 벽이나 몸, 기기 방향에 따라 값이 달라지므로 같은 위치에서 다시 확인하세요.']
      ],
      note: '블루투스 신호나 자기장 변화만으로 카메라의 존재, 녹화 여부, 정확한 거리 또는 방향을 판별할 수 없습니다.',
      demo: ['내 기기 찾기','무선 이어폰','신호 강도','예시 신호','다른 측정값 보기','무선 이어폰','신호 강도','버튼을 눌러 두 예시 신호를 비교하세요. 실제 스캔은 앱에서 실행합니다.'],
      faq: [
        ['devices','왜 내 이어폰이 목록에 보이지 않나요?', '전원이 꺼져 있거나 검색 가능한 신호를 보내지 않으면 표시되지 않습니다. 기기를 검색 가능 모드로 바꿔 보세요. Bluetooth 주소가 바뀌는 BLE 기기는 다시 등록해야 할 수 있습니다.'],
        ['strength','RSSI 숫자는 어떻게 읽나요?', 'RSSI는 수신한 신호의 세기입니다. 같은 기기에서 비슷한 조건으로 측정하면 −55 dBm은 −80 dBm보다 강합니다. 이 숫자를 정확한 거리로 바꿀 수는 없습니다.'],
        ['glasses','AI 안경이나 몰래카메라를 확인할 수 있나요?', '검색 가능한 스마트 안경 관련 신호를 살펴볼 수 있습니다. 기기 이름만으로 제품 종류나 촬영 여부를 단정할 수 없습니다. 검색 결과가 비어 있어도 주변에 카메라가 없다는 뜻은 아닙니다.'],
        ['magnet','자기장 감지는 어떻게 사용하나요?', '자석 액세서리를 떼고 물체에서 떨어져 약 3초간 휴대폰을 가만히 두세요. 방향을 유지한 채 이동해 최근 10초 그래프에서 변화를 비교하세요. 자기장 센서가 있는 휴대폰에서만 사용할 수 있습니다.'],
        ['permissions','위치 권한을 요청하는 이유가 무엇인가요?', '주변 Bluetooth 기기를 검색하고 신호로 근접도를 추정하기 위해 주변 기기 및 위치 권한과 위치 서비스가 필요합니다. 기기를 지도에 표시하거나 GPS 좌표로 추적하는 기능은 없습니다.'],
        ['storage','등록한 기기는 어디에 저장되나요?', '일반 스캔 결과는 실행 중 메모리에서 처리합니다. 직접 등록한 기기의 이름과 주소는 휴대폰에 저장되며 내 기기 목록에서 삭제할 수 있습니다.']
      ]
    },
    en: {
      title: 'Bluetooth Scanner | Find nearby devices and check signal strength',
      heading: ['Misplaced earbuds?', 'Follow the signal.'],
      lead: 'Smart Glasses & Bluetooth Finder is an Android scanner for nearby Bluetooth and BLE signals. Find a saved device, check possible smart glasses signals or compare magnetic field readings on your phone.',
      action: 'How to find a device', section: 'How to find a saved pair of earbuds',
      steps: [
        ['Save your device first', 'When your earbuds are nearby, turn on Bluetooth and scan. Identify your device and register it to save its name and Bluetooth address on your phone.'],
        ['Select the missing device', 'Open your saved devices and choose Find next to the earbuds. The list now shows only the signal from that device.'],
        ['Compare readings', 'Move a few steps and compare signal strength. Walls, your body and device orientation can affect readings. Check again from the same spot.']
      ],
      note: 'Bluetooth signals and magnetic changes cannot confirm a camera, recording activity, exact distance or direction.',
      demo: ['Find my device','Wireless earbuds','Signal strength','Sample signal','Compare readings','Wireless earbuds','Signal strength','Compare two sample readings. Actual scanning takes place in the app.'],
      faq: [
        ['devices','Why are my earbuds missing from the list?', 'Devices must be powered on and discoverable or broadcasting a BLE signal. Try discovery mode. If the device changes its Bluetooth address, you may need to register it again.'],
        ['strength','What does RSSI mean?', 'RSSI indicates received signal strength. For the same device under similar conditions, −55 dBm is stronger than −80 dBm. It cannot tell you the exact distance.'],
        ['glasses','Can the scanner identify smart glasses or hidden cameras?', 'It can list discoverable signals that may belong to smart glasses. A device name cannot verify the product or tell you whether it is recording. An empty list does not rule out a camera.'],
        ['magnet','How do I check a magnetic field?', 'Remove magnetic accessories. Hold your phone still away from the object for about three seconds. Keep its orientation steady as you move and compare changes on the ten-second chart. Your phone needs a magnetometer.'],
        ['permissions','Why does the app request location access?', 'Bluetooth scanning and proximity estimates use nearby device and location permissions and location services. The finder does not track GPS coordinates or display devices on a map.'],
        ['storage','Where are saved devices stored?', 'Live scan results are held in memory. The names and addresses you choose to register are stored on your phone. You can delete them in your saved devices list.']
      ]
    }
  }
};
