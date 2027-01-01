/** Each case pairs a concrete decision with a section of the matching product page. */
export const cases = [
  {
    path:'apps/kiddymind/', slug:'coloring-stories',
    ko:['키디마인드','색칠한 그림으로 동화를 보려면 어떤 도안을 골라야 하나요?',
      '동화를 보려면 책 표시가 있는 도안을 고르세요. 가족사진으로 만든 도안은 색칠할 수 있지만 동화로 이어지지 않아요.',
      ['pages','색칠을 시작하기 전','공룡 세상에서 책 표시가 있는 브라키오사우루스를 찾아보세요. 그림을 완성한 뒤 색칠 화면에서 동화를 열면 아이가 고른 색이 이야기 속 공룡에 나타나요.'],
      ['modes','아이가 선 안에 칠하기 어려워할 때','한 번 누르면 한 칸이 채워지는 톡 채우기로 시작해 보세요. 붓 색칠은 처음 손을 댄 칸 안에서만 칠해져요. 이미 색칠한 도안의 방식을 바꾸면 색과 스티커가 초기화되니 먼저 빈 도안에서 골라 보세요.'],
      ['audio','글은 바뀌었는데 목소리가 들리지 않을 때','동화 글 언어와 앱 메뉴 언어는 따로 정할 수 있어요. 음성을 켠 뒤 선택한 언어로 녹음된 대사가 있는지 확인하세요. 모든 동화에 11개 언어 음성이 있는 것은 아니에요.']],
    en:['KiddyMind','Which coloring pages turn into stories?',
      'Choose a page with a book badge to see your colors in a story. A page made from a family photo is for coloring only.',
      ['pages','Before your child starts','Find the Brachiosaurus with a book badge in the dinosaur collection. Color the dinosaur, then open the story from the coloring screen to see Brachio wearing the colors your child chose.'],
      ['modes','When staying inside the lines is hard','Start with tap to fill. Brush strokes stay in the shape where the finger first touches the screen. Try each mode on a blank page first. Confirming a mode change clears the colors and stickers on that page.'],
      ['audio','When the text changes but the story is silent','Set the story language separately from the menu language. Turn on narration and check for recorded dialogue in the selected language. A choice of 11 text languages does not mean every story has 11 audio tracks.']]
  },
  {
    path:'apps/vidlens/', slug:'ocr-export',
    ko:['VidLens','영상 자막은 SRT로, 스캔 문서는 검색 가능한 PDF로 저장하는 방법',
      '영상에 보이는 자막과 등장 시간이 필요하면 SRT를, 원래 페이지 모양을 유지하면서 단어를 찾으려면 검색 가능한 PDF를 선택하세요.',
      ['video','동영상에 자막이 보일 때','자막 정보에서 글자가 나타나는 영역을 지정하세요. 자막이 두 줄까지 늘어나는 장면을 기준으로 잡으면 아래 줄이 잘리는 일을 줄일 수 있습니다. 분석 후 시간과 문구를 확인하고 SRT로 내보내세요. 소리만 있는 구간은 받아쓰지 않습니다.'],
      ['search','스캔한 강의 자료에서 검색이 안 될 때','PDF 바로 보기에서 제목의 단어를 검색하세요. 프리미엄에서는 OCR 아이콘을 눌러 페이지별로 인식하고 검색 가능한 사본을 저장할 수 있습니다. 글자가 이미지로만 들어 있다면 PDF 가져오기에서 글자 추출을 선택하세요. 인식된 숫자와 이름을 원본과 대조한 다음 검색 가능한 PDF로 저장해 같은 단어를 다시 찾아보세요.'],
      ['export','글자를 다시 편집해야 할 때','강의 장면과 원문을 함께 편집하려면 Word(DOCX)를, 글자만 복사하려면 TXT를 선택하세요. 이미지 PDF에는 OCR 검색용 글자가 들어가지 않습니다. 저장 형식에 따라 광고나 프리미엄 이용 조건이 다릅니다.']],
    en:['VidLens','How to export video subtitles as SRT or scans as searchable PDFs',
      'Choose SRT for visible video captions with timing. Choose searchable PDF to find words while keeping the original page appearance.',
      ['video','When captions appear on screen','Choose subtitle extraction and select the caption area. Use a frame with two lines to leave room for the lower line. Check the text and timing before exporting as SRT. Speech without visible captions is not transcribed.'],
      ['search','When a scanned handout has no search results','Search for a word in the title. With Premium, tap OCR in the viewer, follow progress by page and save a searchable copy. If the pages are images, import the PDF for text extraction. Compare names and numbers with the original, save a searchable PDF and try the same word again.'],
      ['export','When you need editable text','Choose Word (DOCX) to edit lecture notes alongside scene images or TXT for plain text. An image-only PDF has no OCR search layer. Ad and Premium requirements vary by export format.']]
  },
  {
    path:'apps/smart-glasses-scanner/',slug:'earbud-signal',
    ko:['블루투스 스캐너','잃어버린 이어폰이 블루투스 검색에 안 나올 때 확인할 것',
      '이어폰이 켜져 있고 검색 가능한 신호를 보내야 목록에 나타납니다. 검색 결과가 비어 있어도 이어폰이 근처에 없다고 단정할 수 없습니다.',
      ['permissions','목록 전체가 비어 있나요?','휴대폰의 블루투스와 위치 서비스를 확인하고 앱이 요청하는 주변 기기 및 위치 권한을 확인하세요. 가까이 있는 다른 검색 가능한 기기가 표시되는지도 살펴보세요.'],
      ['devices','등록한 이어폰만 안 보이나요?','내 기기 찾기에서 전체 스캔으로 돌아가세요. 일부 BLE 기기는 주소가 바뀌어 이전 등록 정보와 일치하지 않을 수 있습니다. 기기를 찾은 뒤 본인 이어폰인지 확인하고 다시 등록하세요.'],
      ['strength','신호가 잡히면 어디로 움직이나요?','한 지점에서 −80 dBm, 다른 지점에서 −55 dBm이라면 두 번째 지점의 신호가 더 강합니다. 휴대폰을 같은 방향으로 잡고 두 곳을 오가며 확인하세요. 벽이나 몸에 가려지면 값이 달라져 정확한 거리는 알 수 없습니다.']],
    en:['Bluetooth Finder','Why are my lost earbuds missing from a Bluetooth scan?',
      'Earbuds must be powered on and discoverable or broadcasting a BLE signal. An empty scan does not prove they are out of range.',
      ['permissions','Is the entire list empty?','Check Bluetooth, location services and the nearby device and location permissions requested by the app. See whether another discoverable device near you appears.'],
      ['devices','Are only the saved earbuds missing?','Switch from the saved device search to a full scan. A BLE device can change its address and stop matching the saved entry. Once you recover the earbuds, confirm they are yours before registering them again.'],
      ['strength','Where should I move next?','If you measure −80 dBm at one spot and −55 dBm at another, the second signal is stronger. Walk back and forth with the phone facing the same way. Walls and your body affect the readings, so they cannot give an exact distance.']]
  },
  {
    path:'games/smash-your-way-up/',slug:'climbing-tips',
    ko:['망치 GO!','망치 GO!에서 점프와 황금 망치는 언제 쓰나요?',
      '머리 위가 비어 있으면 바로 점프하고, 벽돌이 길을 막을 때만 가까이 붙어 망치를 쓰세요. 황금 망치는 블록이 몰린 구간까지 아껴 둘 수 있습니다.',
      ['guide','얼음 발판에서 자꾸 떨어질 때','점프하기 전에 다음 발판에서 멈출 자리를 먼저 정하세요. 얼음 위에서는 착지한 뒤에도 미끄러지므로 발판 끝보다 안쪽을 노려 보세요.'],
      ['guide','게이지가 찼는데 길이 열려 있을 때','발판 위로 바로 올라갈 수 있다면 점프를 이어 가세요. 앞을 막는 블록이 여러 개 겹쳐 있을 때 황금 망치를 켜면 필요한 구간에 맞춰 쓸 수 있어요.'],
      ['answer-4','같은 자리에서 조작이 계속 어긋날 때','게임 설정에서 조작 방식을 바꾼 뒤 비슷한 발판에서 다시 뛰어 보세요. 점프와 망치 동작을 따로 연습하면 어느 쪽이 어려운지 확인할 수 있어요.']],
    en:['Hammer Go!','When should I jump or use the golden hammer?',
      'Jump when the space above you is clear. Move close and swing when bricks block the route. You can save the golden hammer for a dense group of blocks.',
      ['guide','Sliding off an icy platform','Pick a stopping point on the next platform before you jump. Leave space to slide after landing by aiming inside the edge.'],
      ['guide','A full gauge and an open path','Keep jumping if you have a clear route. A full gauge lets you wait until several blocks stand in your way before activating the golden hammer.'],
      ['answer-4','Missing the same move repeatedly','Adjust the controls in settings and try a similar platform again. Practice jumping and swinging separately to identify which movement needs a different timing.']]
  }
];
