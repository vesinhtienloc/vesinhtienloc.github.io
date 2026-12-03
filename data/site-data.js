/* =========================================================
   DỮ LIỆU WEBSITE – Vệ Sinh Công Nghiệp Tiến Lộc
   ---------------------------------------------------------
   CÁCH CẬP NHẬT:
     1. Sửa nội dung trong file này.
     2. Bấm đúp file build.bat (hoặc chạy: node build/build.js).
     3. Mở lại index.html để xem kết quả.

   LƯU Ý KHI SỬA:
   - Giữ nguyên dấu nháy '...' và dấu phẩy cuối mỗi dòng.
   - Ảnh/video đặt trong thư mục img/, ghi dạng 'img/ten-file.jpg'.
   - icon: chọn một trong các tên sau:
       users, clock, shield, check, userPlus, tool, money,
       factory, building, hotel, school, home, glass, broom, star
   ========================================================= */

window.SITE_DATA = {

  /* ---------- SEO (hiển thị trên Google, Zalo, Facebook) ---------- */
  seo: {
    // Tên miền của website khi đưa lên mạng, ví dụ: 'https://vesinhtienloc.vn'
    // Để trống nếu chưa có. Khi có tên miền, điền vào rồi chạy build lại.
    siteUrl: 'https://trongduc0708.github.io/tienloc',
    // Tiêu đề nên dưới 60 ký tự, mô tả dưới 160 ký tự để Google không cắt bớt
    title: 'Vệ Sinh Công Nghiệp Tiến Lộc | Sau xây dựng, nhà xưởng',
    description: 'Vệ sinh công nghiệp Tiến Lộc: sau xây dựng, nhà xưởng, tòa nhà, lau kính tại Hà Nội, Bắc Ninh. Khảo sát, báo giá miễn phí. Gọi 0365 174 920.',
    ogImage: 'img/bc1f0755-9c38-4a49-ac90-0e10c7206fb4.jpg',
    themeColor: '#0a5e30'
  },

  /* ---------- Thông tin chung ---------- */
  brand: {
    logo: 'img/logo.svg',
    name: 'Vệ Sinh Công Nghiệp Tiến Lộc',
    legalName: 'CÔNG TY TNHH KINH DOANH THƯƠNG MẠI VÀ DỊCH VỤ TIẾN LỘC',
    shortName: 'TIẾN LỘC',
    tagline: 'Vệ sinh công nghiệp',
    slogan: 'Sạch nhanh · Giá hợp lý · Uy tín',
    footerText: 'Dịch vụ vệ sinh công nghiệp chuyên nghiệp cho nhà xưởng, công trình sau xây dựng, tòa nhà và văn phòng tại Hà Nội, Bắc Ninh và các tỉnh lân cận.'
  },

  /* ---------- Liên hệ ---------- */
  contact: {
    // Danh sách số điện thoại – số đầu tiên là số chính
    phones: [
      { number: '0365174920', display: '0365 174 920' },
      { number: '0979625501', display: '0979 625 501' }
    ],
    zalo: '0365174920',               // để trống '' nếu không dùng Zalo
    facebook: 'https://www.facebook.com/ve.sinh.cong.nghiep.446192',
    hours: '24/7 – Cả ngày lễ, Tết',
    address: 'Thôn Bông Lai, xã Quảng Oai, TP. Hà Nội',
    addressParts: { street: 'Thôn Bông Lai', locality: 'Xã Quảng Oai', region: 'Hà Nội', country: 'VN' },
    topbarNote: 'Nhận công trình tại Hà Nội, Bắc Ninh và các tỉnh lân cận – làm cả ca đêm, ngày lễ'
  },

  /* ---------- Phần đầu trang ---------- */
  hero: {
    image: 'img/bc1f0755-9c38-4a49-ac90-0e10c7206fb4.jpg',
    imageAlt: 'Đội ngũ vệ sinh công nghiệp Tiến Lộc tại nhà xưởng ở Bắc Ninh',
    badge: 'Nhận việc 24/7 · Khảo sát miễn phí',
    titleBefore: 'Vệ sinh công nghiệp ',
    titleHighlight: 'Tiến Lộc',
    titleAfter: ' – sạch từ nhà xưởng đến từng ô kính',
    text: 'Đội ngũ đông đảo, có kinh nghiệm thực tế tại các công trình lớn. Chuyên vệ sinh sau xây dựng, nhà xưởng, tòa nhà, văn phòng và lau kính trên cao – bàn giao đúng tiến độ.',
    points: [
      'Huy động nhân lực nhanh',
      'Đầy đủ đồ bảo hộ, dụng cụ',
      'Giá rõ ràng, không phát sinh'
    ],
    floatCard: { title: 'Khảo sát tận nơi', text: 'Báo giá miễn phí trong ngày' }
  },

  /* ---------- Dải điểm mạnh ---------- */
  highlights: [
    { icon: 'users',  title: 'Đội ngũ đông đảo',          text: 'Đáp ứng công trình lớn' },
    { icon: 'clock',  title: 'Làm việc 24/7',             text: 'Cả ca đêm, ngày lễ' },
    { icon: 'shield', title: 'An toàn lao động',          text: 'Bảo hộ, dây an toàn đầy đủ' },
    { icon: 'check',  title: 'Nghiệm thu rồi thanh toán', text: 'Chưa sạch – làm lại' }
  ],

  /* ---------- Dịch vụ ---------- */
  servicesIntro: {
    eyebrow: 'Dịch vụ',
    title: 'Dịch vụ vệ sinh công nghiệp trọn gói',
    lead: 'Từ công trình mới bàn giao đến nhà xưởng đang vận hành, Tiến Lộc có đủ nhân lực và thiết bị để làm sạch nhanh, kỹ và an toàn.'
  },
  services: [
    {
      icon: 'broom',
      title: 'Vệ sinh sau xây dựng',
      image: 'img/22133e63-8b56-47ce-bc91-884aba3e942c.jpg',
      desc: 'Làm sạch toàn bộ công trình mới hoàn thiện, sẵn sàng bàn giao cho chủ đầu tư.',
      items: ['Dọn phế thải, xà bần', 'Cạo sơn, xi măng bám sàn, kính', 'Lau chùi cửa, thiết bị vệ sinh']
    },
    {
      icon: 'factory',
      title: 'Vệ sinh nhà xưởng, kho bãi',
      image: 'img/bc1f0755-9c38-4a49-ac90-0e10c7206fb4.jpg',
      desc: 'Xử lý diện tích lớn trong khu công nghiệp với đội ngũ đông và máy móc chuyên dụng.',
      items: ['Quét, hút bụi, chà sàn epoxy, bê tông', 'Vệ sinh khung kèo, mái tôn', 'Vệ sinh định kỳ theo hợp đồng']
    },
    {
      icon: 'glass',
      title: 'Lau kính, vách kính mặt tiền',
      image: 'img/a66d8552-4a5d-4df5-9369-c8af58b3e09d.jpg',
      desc: 'Kính sáng bóng, không vệt – từ vách kính tầng trệt đến mặt dựng tòa nhà cao tầng.',
      items: ['Lau kính trên cao, giàn giáo', 'Tẩy keo, sơn, vết ố trên kính', 'Vệ sinh khung nhôm, ray cửa']
    },
    {
      icon: 'hotel',
      title: 'Vệ sinh tòa nhà, khách sạn',
      image: 'img/f3da7bcd-81fc-4f36-ba92-f60fdb429570.jpg',
      desc: 'Giữ cho mặt tiền, sảnh và hành lang luôn sạch đẹp, tạo ấn tượng với khách hàng.',
      items: ['Vệ sinh mặt tiền, ban công, mái hiên', 'Làm sạch đá ốp, lan can', 'Phục vụ ngoài giờ kinh doanh']
    },
    {
      icon: 'school',
      title: 'Trường học, văn phòng',
      image: 'img/84829094-b107-4696-bda1-408fb61838d5.jpg',
      desc: 'Vệ sinh tổng thể phòng học, hành lang, văn phòng trước năm học mới hoặc khi chuyển trụ sở.',
      items: ['Lau cửa sổ, cửa đi, hành lang', 'Đánh sàn gạch, vệ sinh nhà WC', 'Làm nhanh, không ảnh hưởng hoạt động']
    },
    {
      icon: 'home',
      title: 'Nhà phố, biệt thự, shophouse',
      image: 'img/f94c6e8e-b510-4a3b-9d1d-4ea75cfa8616.jpg',
      desc: 'Vệ sinh nhà mới trước khi dọn vào ở hoặc trước khi khai trương cửa hàng.',
      items: ['Vệ sinh tổng thể trong ngoài', 'Bóc màng bảo vệ, lau kính cửa', 'Hút bụi, khử mùi sơn mới']
    }
  ],

  /* ---------- Về chúng tôi ---------- */
  about: {
    eyebrow: 'Về chúng tôi',
    title: 'Tiến Lộc – đội vệ sinh công nghiệp của những công trình lớn',
    text: 'Chúng tôi tham gia làm sạch nhà xưởng khu công nghiệp, khu đô thị mới, trường học, khách sạn… Mỗi công trình đều được giao cho tổ trưởng phụ trách riêng, có mặt từ khi khảo sát đến lúc bàn giao.',
    images: [   // 3 ảnh: ảnh 1 dọc, ảnh 2 và 3 ngang
      { src: 'img/84829094-b107-4696-bda1-408fb61838d5.jpg', alt: 'Nhân viên Tiến Lộc lau cửa kính hành lang trường học' },
      { src: 'img/d366c3d7-2bae-4851-a0d1-855cfbbd6662.jpg', alt: 'Tập thể đội ngũ Tiến Lộc tại công trình' },
      { src: 'img/085328f4-6c4c-4bf8-a514-79d192b3c053.jpg', alt: 'Đội ngũ Tiến Lộc di chuyển vào công trình' }
    ],
    tag: 'Hà Nội · Bắc Ninh',
    tagSmall: 'và các tỉnh lân cận',
    features: [
      { icon: 'userPlus', title: 'Nhân lực dồi dào',    text: 'Tăng quân nhanh khi cần kịp tiến độ' },
      { icon: 'tool',     title: 'Dụng cụ đầy đủ',      text: 'Máy chà sàn, máy hút, giàn giáo, hóa chất' },
      { icon: 'shield',   title: 'An toàn là trên hết', text: 'Trang bị bảo hộ đầy đủ khi làm việc' },
      { icon: 'money',    title: 'Báo giá minh bạch',   text: 'Khảo sát tận nơi, chốt giá trước khi làm' }
    ]
  },

  /* ---------- Quy trình ---------- */
  process: {
    eyebrow: 'Quy trình',
    title: '4 bước đơn giản – công trình sạch đúng hẹn',
    lead: 'Bạn chỉ cần một cuộc gọi, phần còn lại để Tiến Lộc lo.',
    steps: [
      { title: 'Tiếp nhận yêu cầu',   text: 'Gọi hotline hoặc nhắn Zalo, Facebook: cho biết loại công trình, diện tích và thời gian mong muốn.' },
      { title: 'Khảo sát & báo giá',  text: 'Đến tận nơi khảo sát miễn phí, gửi báo giá chi tiết và phương án nhân lực phù hợp.' },
      { title: 'Triển khai thi công', text: 'Tổ trưởng điều phối đội ngũ, làm theo đúng hạng mục và tiến độ đã thống nhất.' },
      { title: 'Nghiệm thu, bàn giao', text: 'Cùng khách hàng kiểm tra từng khu vực. Chỗ nào chưa đạt, làm lại ngay.' }
    ]
  },

  /* ---------- Thư viện ảnh / video ----------
     type: 'image' hoặc 'video'
     category: phải trùng với 'id' trong categories */
  gallery: {
    eyebrow: 'Hình ảnh thực tế',
    title: 'Công trình Tiến Lộc đã thực hiện',
    lead: 'Ảnh và video chụp trực tiếp tại công trình – không dùng ảnh mạng.',
    categories: [
      { id: 'all',   label: 'Tất cả' },
      { id: 'team',  label: 'Đội ngũ' },
      { id: 'site',  label: 'Công trình' },
      { id: 'video', label: 'Video' }
    ],
    items: [
      { type: 'image', category: 'team',  src: 'img/bc1f0755-9c38-4a49-ac90-0e10c7206fb4.jpg', caption: 'Nhà xưởng KCN – Bắc Ninh' },
      { type: 'image', category: 'site',  src: 'img/a66d8552-4a5d-4df5-9369-c8af58b3e09d.jpg', caption: 'Lau vách kính – Việt Hưng, Hà Nội' },
      { type: 'video', category: 'video', src: 'img/365ef742-feeb-41d9-884a-7b6983093851.mp4', caption: 'Video thi công' },
      { type: 'image', category: 'site',  src: 'img/84829094-b107-4696-bda1-408fb61838d5.jpg', caption: 'Vệ sinh hành lang, cửa kính' },
      { type: 'image', category: 'team',  src: 'img/d366c3d7-2bae-4851-a0d1-855cfbbd6662.jpg', caption: 'Đội ngũ trước giờ thi công' },
      { type: 'image', category: 'site',  src: 'img/f94c6e8e-b510-4a3b-9d1d-4ea75cfa8616.jpg', caption: 'Shophouse – Đông Anh, Hà Nội' },
      { type: 'video', category: 'video', src: 'img/85efeda8-0e55-40e5-adc2-0172b57b96d5.mp4', caption: 'Video thi công' },
      { type: 'image', category: 'site',  src: 'img/f3da7bcd-81fc-4f36-ba92-f60fdb429570.jpg', caption: 'Vệ sinh mặt tiền khách sạn' },
      { type: 'image', category: 'site',  src: 'img/33875c05-5844-4421-af28-df0a15c878d0.jpg', caption: 'Nhà xưởng mới hoàn thiện' },
      { type: 'image', category: 'team',  src: 'img/085328f4-6c4c-4bf8-a514-79d192b3c053.jpg', caption: 'Huy động lực lượng lớn' },
      { type: 'image', category: 'site',  src: 'img/22133e63-8b56-47ce-bc91-884aba3e942c.jpg', caption: 'Vệ sinh sau xây dựng' },
      { type: 'video', category: 'video', src: 'img/d061200f-1941-43c9-aca8-d1805d686503.mp4', caption: 'Video thi công' },
      { type: 'image', category: 'site',  src: 'img/06f0cd53-e902-4791-bd71-c4399139b83a.jpg', caption: 'Hành lang sau khi vệ sinh' },
      { type: 'image', category: 'team',  src: 'img/073a476e-35c4-4128-8c11-5e1a7ba39b9b.jpg', caption: 'Đội ngũ tại khu tòa nhà' },
      { type: 'video', category: 'video', src: 'img/3c92d6ac-c98c-4ae1-8399-aab0ab14821f.mp4', caption: 'Video thi công' }
    ]
  },

  /* ---------- Khu vực phục vụ & khách hàng ---------- */
  areas: {
    eyebrow: 'Khu vực phục vụ',
    title: 'Có mặt nhanh tại Hà Nội, Bắc Ninh và vùng lân cận',
    lead: 'Nhận công trình lẻ và hợp đồng vệ sinh định kỳ. Công trình ở tỉnh xa, xin vui lòng gọi để được tư vấn phương án điều động nhân lực.',
    list: ['Hà Nội', 'Bắc Ninh', 'Hưng Yên', 'Hải Dương', 'Vĩnh Phúc', 'Bắc Giang', 'Thái Nguyên', 'Các KCN miền Bắc'],
    clients: [
      { icon: 'factory',  title: 'Nhà máy, KCN',        text: 'Xưởng sản xuất, kho logistics' },
      { icon: 'building', title: 'Nhà thầu xây dựng',   text: 'Vệ sinh trước bàn giao' },
      { icon: 'hotel',    title: 'Tòa nhà, khách sạn',  text: 'Mặt tiền, sảnh, kính cao tầng' },
      { icon: 'school',   title: 'Trường học, cơ quan', text: 'Vệ sinh tổng thể định kỳ' }
    ]
  },

  /* ---------- Câu hỏi thường gặp (cũng giúp hiện trên Google) ---------- */
  faq: {
    eyebrow: 'Hỏi đáp',
    title: 'Câu hỏi thường gặp',
    items: [
      { q: 'Báo giá vệ sinh công nghiệp được tính như thế nào?',
        a: 'Giá phụ thuộc loại công trình, diện tích, mức độ bẩn và thời gian yêu cầu. Tiến Lộc khảo sát tận nơi miễn phí và gửi báo giá chi tiết trước khi làm, không phát sinh chi phí ngoài báo giá.' },
      { q: 'Tiến Lộc nhận công trình ở những khu vực nào?',
        a: 'Chúng tôi nhận công trình tại Hà Nội, Bắc Ninh và các tỉnh lân cận như Hưng Yên, Hải Dương, Vĩnh Phúc, Bắc Giang, Thái Nguyên. Công trình ở xa hơn vui lòng gọi để được tư vấn.' },
      { q: 'Có làm ban đêm hoặc ngày lễ không?',
        a: 'Có. Tiến Lộc làm việc 24/7, kể cả ca đêm và ngày lễ, để không ảnh hưởng đến hoạt động kinh doanh, sản xuất của khách hàng.' },
      { q: 'Công trình lớn, cần gấp thì có đáp ứng kịp không?',
        a: 'Đội ngũ của chúng tôi đông và có thể tăng cường nhân lực nhanh để kịp tiến độ bàn giao. Hãy gọi sớm để chúng tôi sắp xếp lực lượng phù hợp.' },
      { q: 'Nếu vệ sinh chưa đạt yêu cầu thì sao?',
        a: 'Tiến Lộc nghiệm thu cùng khách hàng từng khu vực. Chỗ nào chưa sạch sẽ được làm lại ngay, nghiệm thu xong mới thanh toán.' }
    ]
  },

  /* ---------- Phần liên hệ ---------- */
  contactSection: {
    title: 'Nhận khảo sát & báo giá miễn phí',
    text: 'Gọi ngay hoặc để lại thông tin, Tiến Lộc sẽ liên hệ lại trong thời gian sớm nhất.',
    formTitle: 'Gửi yêu cầu báo giá',
    formText: 'Điền thông tin, bấm gửi để nhắn trực tiếp cho chúng tôi.'
  }
};
