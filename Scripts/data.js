/**
 * ============================================================================
 * AN NHIÊN TRÀ & ĐẶC SẢN - DỮ LIỆU SẢN PHẨM, DANH MỤC, MÃ GIẢM GIÁ & BLOG
 * Mã hóa UTF-8 - Dữ liệu thuần Việt cho hệ thống E-commerce
 * ============================================================================
 */

window.AN_NHIEN_DATA = {
  brand: {
    name: 'An Nhiên Trà & Đặc Sản',
    hotline: '1900 6868 89',
    phoneDisplay: '0918 686 889',
    email: 'xinchao@annhientra.vn',
    address: 'Số 28 Phố Tràng Tiền, Quận Hoàn Kiếm, Hà Nội',
    branch2: 'Số 14 Đường Trần Phú, Phường 4, TP. Đà Lạt',
    openHours: '08:00 - 21:30 (Thứ 2 - Chủ Nhật)',
    freeshipThreshold: 500000,
    defaultShippingFee: 30000
  },

  categories: [
    {
      id: 'tra-co-thu',
      name: 'Trà Shan Tuyết & Ô Long',
      shortName: 'Trà cổ thụ & Ô Long',
      image: 'Images/categories/cat-tra-co-thu.jpg',
      count: 2
    },
    {
      id: 'tra-thao-moc',
      name: 'Trà Thảo Mộc & Trà Hoa',
      shortName: 'Trà thảo mộc',
      image: 'Images/categories/cat-tra-thao-moc.jpg',
      count: 2
    },
    {
      id: 'do-uong-thu-cong',
      name: 'Đồ Uống Thủ Công',
      shortName: 'Đồ uống thủ công',
      image: 'Images/categories/do_uong_thu_cong.avif',
      count: 2
    },
    {
      id: 'dac-san-vung-mien',
      name: 'Đặc Sản Vùng Miền',
      shortName: 'Đặc sản vùng miền',
      image: 'Images/categories/dac_san_vung_mien.avif',
      count: 1
    },
    {
      id: 'qua-tang',
      name: 'Hộp Quà Biếu Nghệ Nhân',
      shortName: 'Quà tặng',
      image: 'Images/categories/cat-qua-tang.jpg',
      count: 1
    }
  ],

  products: [
    {
      id: 'p1',
      name: 'Trà Shan Tuyết Cổ Thụ Tà Xùa',
      category: 'tra-co-thu',
      categoryLabel: 'Trà Shan Tuyết & Ô Long',
      price: 320000,
      oldPrice: 380000,
      discountPercent: 16,
      image: 'Images/products/prod-shan-tuyet.jpg',
      gallery: [
        'Images/products/prod-shan-tuyet.jpg',
        'Images/banners/hero-banner.jpg',
        'Images/banners/breadcrumb-bg.jpg',
        'Images/banners/banner-1.jpg'
      ],
      origin: 'Tà Xùa, Bắc Yên, Sơn La (Độ cao 1.600m)',
      weight: 'Hộp thiếc 150g',
      stockStatus: 'Còn hàng (Hái vụ Xuân mới)',
      rating: 4.9,
      reviewCount: 42,
      tags: ['Trà cổ thụ', 'Hữu cơ', 'Tây Bắc'],
      isFeatured: true,
      isNew: false,
      isTopRated: true,
      isBestSeller: true,
      shortDesc: 'Búp trà một tôm hai lá hái từ cây chè cổ thụ trên 200 năm tuổi phủ lớp tuyết trắng tự nhiên, hương cốm non và hậu ngọt sâu lắng.',
      description: 'Trà Shan Tuyết Cổ Thụ Tà Xùa được đồng bào Mông thu hái thủ công vào sáng sớm khi sương mù còn phủ kín triền núi cao 1.600m. Quy trình sao vò bằng chảo gang giữ trọn lớp lông tơ bạc đặc trưng, cho nước trà vàng óng như mật, hương thơm thoảng mùi khói bếp núi rừng và dư vị ngọt thanh kéo dài qua 6–7 tuần nước.',
      usage: 'Tráng ấm bằng nước sôi, dùng 5g trà cho 180ml nước nhiệt độ 85–90°C, hãm 30–40 giây ở nước đầu. Bảo quản nơi khô ráo, kín sáng.'
    },
    {
      id: 'p2',
      name: 'Trà Sen Hồ Tây Ướp Gạo Sen',
      category: 'tra-thao-moc',
      categoryLabel: 'Trà Thảo Mộc & Trà Hoa',
      price: 450000,
      oldPrice: 520000,
      discountPercent: 13,
      image: 'Images/products/prod-tra-sen.jpg',
      gallery: [
        'Images/products/prod-tra-sen.jpg',
        'Images/banners/hero-banner.jpg',
        'Images/banners/banner-1.jpg',
        'Images/products/prod-shan-tuyet.jpg'
      ],
      origin: 'Quảng An, Tây Hồ, Hà Nội',
      weight: 'Hộp gốm 100g',
      stockStatus: 'Còn hàng',
      rating: 5.0,
      reviewCount: 38,
      tags: ['Trà sen', 'Hà Nội', 'Biếu tặng'],
      isFeatured: true,
      isNew: false,
      isTopRated: true,
      isBestSeller: false,
      shortDesc: 'Trà móc câu Thái Nguyên ướp 5 lần với gạo sen Bách Diệp Hồ Tây tinh khiết, thanh tao chuẩn vị trà tiến Vua.',
      description: 'Mỗi kilogram Trà Sen Hồ Tây đòi hỏi hơn 1.000 bông sen Bách Diệp hái trước bình minh. Gạo sen trắng ngần được sàng tách cẩn thận rồi ủ xen kẽ với trà xanh thượng hạng qua nhiều lần sấy cách thủy chậm rãi, tạo nên hương sen dịu dàng tự nhiên không hương liệu.',
      usage: 'Pha với nước 80–85°C trong ấm tử sa hoặc ấm sứ mỏng, hãm 45 giây để hương sen lan tỏa trọn vẹn.'
    },
    {
      id: 'p3',
      name: 'Trà Ô Long Tứ Quý Cầu Đất',
      category: 'tra-co-thu',
      categoryLabel: 'Trà Shan Tuyết & Ô Long',
      price: 265000,
      oldPrice: null,
      discountPercent: 0,
      image: 'Images/products/tra_o_long_tu_quy_cau_dat.png',
      gallery: [
        'Images/products/tra_o_long_tu_quy_cau_dat.png',
        'Images/products/prod-shan-tuyet.jpg',
        'Images/banners/banner-1.jpg',
        'Images/banners/hero-banner.jpg'
      ],
      origin: 'Cầu Đất, Đà Lạt, Lâm Đồng',
      weight: 'Hộp thiếc 200g',
      stockStatus: 'Còn hàng',
      rating: 4.8,
      reviewCount: 29,
      tags: ['Ô Long', 'Đà Lạt', 'Lên men nhẹ'],
      isFeatured: true,
      isNew: true,
      isTopRated: false,
      isBestSeller: true,
      shortDesc: 'Viên trà vo tròn màu xanh ngọc, lên men 25% cho hương hoa lan dịu nhẹ và vị béo ngậy đặc trưng vùng cao nguyên.',
      description: 'Sinh trưởng trên vùng đất đỏ bazan Cầu Đất quanh năm sương phủ, Trà Ô Long Tứ Quý sở hữu hàm lượng polyphenol và axit amin cao. Nước trà xanh vàng trong vắt, rất ít chát, thích hợp thưởng thức cả pha nóng lẫn ủ lạnh Cold Brew.',
      usage: 'Dùng 7g trà với 200ml nước 92°C, hãm 50 giây. Hoặc ngâm 10g với 1 lít nước mát trong tủ lạnh 8 giờ.'
    },
    {
      id: 'p4',
      name: 'Kombucha Atiso Đỏ & Gừng Tươi',
      category: 'do-uong-thu-cong',
      categoryLabel: 'Đồ Uống Thủ Công',
      price: 75000,
      oldPrice: 90000,
      discountPercent: 17,
      image: 'Images/products/kombucha_atiso_do_va_gung_tuoi.webp',
      gallery: [
        'Images/products/kombucha_atiso_do_va_gung_tuoi.webp',
        'Images/banners/kombucha_va_tac_mat_ong.webp',
        'Images/products/nuoc_cot_tac_mat_ong_rung_u_minh.jpg',
        'Images/products/prod-tra-sen.jpg'
      ],
      origin: 'Xưởng ủ thủ công An Nhiên - Đà Lạt',
      weight: 'Chai thủy tinh 500ml',
      stockStatus: 'Còn hàng (Ủ mẻ mới mỗi tuần)',
      rating: 4.9,
      reviewCount: 54,
      tags: ['Kombucha', 'Lợi khuẩn', 'Ít đường'],
      isFeatured: true,
      isNew: true,
      isTopRated: false,
      isBestSeller: true,
      shortDesc: 'Trà đen lên men Scoby tự nhiên 14 ngày kết hợp đài hoa atiso đỏ Đà Lạt và nước ép gừng sẻ cay ấm, ga nhẹ sảng khoái.',
      description: 'Sản phẩm đồ uống thủ công giàu lợi khuẩn probiotic và axit hữu cơ giúp hỗ trợ tiêu hóa, thanh lọc cơ thể. Không chất bảo quản, độ ngọt dịu từ đường mía thô hữu cơ.',
      usage: 'Lắc nhẹ trước khi dùng, ngon hơn khi ướp lạnh 4–8°C hoặc thêm vài lát cam vàng, lá bạc hà.'
    },
    {
      id: 'p5',
      name: 'Nước Cốt Tắc Mật Ong Rừng U Minh',
      category: 'do-uong-thu-cong',
      categoryLabel: 'Đồ Uống Thủ Công',
      price: 165000,
      oldPrice: null,
      discountPercent: 0,
      image: 'Images/products/nuoc_cot_tac_mat_ong_rung_u_minh.jpg',
      gallery: [
        'Images/products/nuoc_cot_tac_mat_ong_rung_u_minh.jpg',
        'Images/banners/kombucha_va_tac_mat_ong.webp',
        'Images/products/mat_ong_hoa_ca_phe_nguyen_chat.jpg',
        'Images/products/kombucha_atiso_do_va_gung_tuoi.webp'
      ],
      origin: 'Cà Mau & Đồng bằng Sông Cửu Long',
      weight: 'Chai 500ml',
      stockStatus: 'Còn hàng',
      rating: 4.8,
      reviewCount: 31,
      tags: ['Mật ong rừng', 'Giải nhiệt', 'Pha chế nhanh'],
      isFeatured: true,
      isNew: false,
      isTopRated: true,
      isBestSeller: true,
      shortDesc: 'Tắc chín mọng ủ cùng mật ong hoa tràm nguyên chất và chút muối hồng, pha trà tắc hay uống ấm buổi sáng đều tuyệt.',
      description: 'Tắc tươi được thu hái tại vườn sạch, tách hạt tỉ mỉ và ủ chậm với mật ong rừng U Minh Hạ giúp giữ trọn tinh dầu vỏ tắc thơm dịu, hỗ trợ dịu cổ họng và tăng đề kháng.',
      usage: 'Pha 30ml nước cốt với 180ml nước ấm vào buổi sáng hoặc pha cùng trà xanh và đá viên.'
    },
    {
      id: 'p6',
      name: 'Trà Hoa Cúc Chi Tiến Vua & Kỷ Tử',
      category: 'tra-thao-moc',
      categoryLabel: 'Trà Thảo Mộc & Trà Hoa',
      price: 185000,
      oldPrice: 220000,
      discountPercent: 16,
      image: 'Images/products/tra_hoa_cuc_tien_vua_va_ky_tu.jpg',
      gallery: [
        'Images/products/tra_hoa_cuc_tien_vua_va_ky_tu.jpg',
        'Images/products/prod-tra-sen.jpg',
        'Images/banners/breadcrumb-bg.jpg',
        'Images/banners/banner-1.jpg'
      ],
      origin: 'Nghĩa Trai, Văn Lâm, Hưng Yên',
      weight: 'Hộp 15 gói × 10g (150g)',
      stockStatus: 'Còn hàng',
      rating: 4.9,
      reviewCount: 47,
      tags: ['Không caffein', 'Ngủ ngon', 'Thảo mộc'],
      isFeatured: true,
      isNew: true,
      isTopRated: false,
      isBestSeller: false,
      shortDesc: 'Bông cúc chi vàng sấy lạnh giữ nguyên sắc hương, phối cùng kỷ tử đỏ và táo lát giúp thư giãn, sáng mắt.',
      description: 'Làng dược liệu Nghĩa Trai nổi tiếng với giống cúc chi hoa nhỏ, hương thơm đậm và vị ngọt thanh không đắng. Kết hợp kỷ tử Ninh Hạ tuyển chọn tạo nên thức uống thảo mộc không caffein lý tưởng cho buổi tối.',
      usage: 'Hãm 1 gói trà cùng 250ml nước 90°C khoảng 5 phút rồi thưởng thức ấm.'
    },
    {
      id: 'p8',
      name: 'Mật Ong Hoa Cà Phê Nguyên Chất',
      category: 'dac-san-vung-mien',
      categoryLabel: 'Đặc Sản Vùng Miền',
      price: 230000,
      oldPrice: 270000,
      discountPercent: 15,
      image: 'Images/products/mat_ong_hoa_ca_phe_nguyen_chat.jpg',
      gallery: [
        'Images/products/mat_ong_hoa_ca_phe_nguyen_chat.jpg',
        'Images/banners/banner-1.jpg',
        'Images/products/nuoc_cot_tac_mat_ong_rung_u_minh.jpg',
        'Images/products/prod-hop-qua.jpg'
      ],
      origin: 'Buôn Ma Thuột, Đắk Lắk',
      weight: 'Hũ thủy tinh 450g + Tặng chai 50g',
      stockStatus: 'Còn hàng',
      rating: 4.9,
      reviewCount: 61,
      tags: ['Tây Nguyên', 'Nguyên chất', 'Mật ong'],
      isFeatured: true,
      isNew: false,
      isTopRated: true,
      isBestSeller: false,
      shortDesc: 'Mật ong đơn hoa thu hoạch đúng mùa hoa cà phê nở trắng cao nguyên, màu hổ phách sáng và độ đặc sánh tự nhiên.',
      description: 'Được kiểm định không pha đường và độ ẩm dưới 19%, mật ong hoa cà phê có vị ngọt thanh không gắt, mùi thơm thoang thoảng dịu nhẹ, rất hợp pha trà chanh, ướp bánh hoặc dùng trực tiếp.',
      usage: 'Bảo quản ở nhiệt độ phòng thoáng mát, không dùng thìa ướt múc mật.'
    },
    {
      id: 'p12',
      name: 'Hộp Quà An Nhiên Sum Vầy 3 Miền',
      category: 'qua-tang',
      categoryLabel: 'Hộp Quà Biếu Nghệ Nhân',
      price: 680000,
      oldPrice: 800000,
      discountPercent: 15,
      image: 'Images/products/prod-hop-qua.jpg',
      gallery: [
        'Images/products/prod-hop-qua.jpg',
        'Images/products/prod-shan-tuyet.jpg',
        'Images/products/mat_ong_hoa_ca_phe_nguyen_chat.jpg',
        'Images/products/tra_o_long_tu_quy_cau_dat.png'
      ],
      origin: 'Tuyển chọn đặc sản Bắc - Trung - Nam',
      weight: 'Bộ quà tặng cao cấp 4 món + Thiệp viết tay',
      stockStatus: 'Còn hàng (Hỗ trợ in thiệp doanh nghiệp)',
      rating: 5.0,
      reviewCount: 44,
      tags: ['Quà Tết', 'Quà doanh nghiệp', 'Sang trọng'],
      isFeatured: true,
      isNew: false,
      isTopRated: true,
      isBestSeller: true,
      shortDesc: 'Set quà sang trọng gồm Trà Ô Long Cầu Đất, Trà Sen, Mật ong hoa cà phê và Nước cốt tắc mật ong kèm túi xách vải lanh.',
      description: 'Hộp quà cứng ép kim họa tiết lá trà truyền thống, bên trong lót nhung kem trang nhã, quy tụ tinh hoa ẩm thực Việt từ Tây Bắc đến Tây Nguyên và Đồng bằng Bắc Bộ.',
      usage: 'Thích hợp làm quà biếu cha mẹ, đối tác, thầy cô dịp lễ Tết và kỷ niệm.'
    }
  ],

  coupons: {
    ANNHIEN10: {
      code: 'ANNHIEN10',
      type: 'percent',
      value: 10,
      minOrder: 0,
      label: 'Giảm 10% tổng giá trị đơn hàng'
    },
    TRASEN50K: {
      code: 'TRASEN50K',
      type: 'fixed',
      value: 50000,
      minOrder: 300000,
      label: 'Giảm 50.000đ cho đơn hàng từ 300.000đ'
    },
    FREESHIP: {
      code: 'FREESHIP',
      type: 'shipping',
      value: 30000,
      minOrder: 0,
      label: 'Miễn phí vận chuyển tiêu chuẩn toàn quốc'
    }
  },

  blogs: [
    {
      id: 'b1',
      title: 'Nghệ thuật đánh thức hương cốm của Trà Shan Tuyết Cổ Thụ',
      category: 'Văn hóa trà',
      date: '18 Tháng 11, 2026',
      author: 'Nghệ nhân Minh Tâm',
      authorRole: 'Chuyên gia thẩm trà An Nhiên',
      commentsCount: 12,
      image: 'Images/blog/blog-1.jpg',
      tags: ['Shan Tuyết', 'Nghệ thuật pha trà', 'Tây Bắc'],
      excerpt: 'Nhiệt độ nước, chất ấm và nhịp rót quyết định đến 70% độ thanh ngọt của một tuần trà Shan Tuyết vùng núi cao.',
      quote: 'Trà cổ thụ không vội vã — nước chỉ cần vừa độ 88°C để đánh thức hương sương núi mà không làm bỏng búp non.',
      content: [
        'Khác với các dòng trà xanh đồng bằng, búp trà Shan Tuyết mọc ở độ cao trên 1.400m có kết cấu dày, phủ lớp lông tơ trắng mịn giàu dưỡng chất. Nếu dùng nước sôi sùng sục 100°C trực tiếp, búp trà dễ bị chín gắt và tiết ra vị chát đậm.',
        'Bước đầu tiên là làm nóng ấm chén để giữ ổn định nhiệt độ. Sau khi cho khoảng 5g trà vào ấm, hãy lắc nhẹ để cảm nhận hương thơm mộc mạc của lá trà khô ấm lên.',
        'Ở nước đầu tiên, chỉ nên hãm 30–35 giây rồi rót cạn qua tống chia trà. Tới tuần nước thứ ba và thứ tư, vị ngọt hậu nơi cuống họng sẽ lan tỏa rõ rệt nhất.'
      ]
    },
    {
      id: 'b2',
      title: '5 công thức Cold Brew trà thảo mộc giải nhiệt tại nhà cực dễ',
      category: 'Công thức pha chế',
      date: '24 Tháng 11, 2026',
      author: 'Lan Phương',
      authorRole: 'Nhà phát triển đồ uống thủ công',
      commentsCount: 8,
      image: 'Images/blog/kombucha_va_tac_mat_ong.webp',
      tags: ['Cold Brew', 'Trà hoa', 'Đồ uống mùa hè'],
      excerpt: 'Ủ lạnh trà Ô Long hay hoa cúc kết hợp mật ong rừng và tắc tươi giúp giữ trọn vitamin mà hoàn toàn không bị đắng chát.',
      quote: 'Ủ lạnh qua đêm không chỉ tiết kiệm thời gian mà còn làm dịu tanin, cho ly trà ngọt tự nhiên hơn.',
      content: [
        'Phương pháp ủ trà lạnh (Cold Brew) đang trở thành xu hướng yêu thích của giới văn phòng nhờ hương vị êm mượt và lượng caffein thấp hơn so với pha nóng.',
        'Bạn chỉ cần chuẩn bị bình thủy tinh sạch, cho 10g trà Ô Long Cầu Đất hoặc 8 bông cúc chi cùng 1 lít nước lọc ở nhiệt độ mát, đậy kín và giữ trong ngăn mát tủ lạnh từ 6 đến 8 tiếng.',
        'Trước khi thưởng thức, thêm 1 thìa nước cốt tắc mật ong rừng và vài lát vỏ cam vàng để hương thơm bung tỏa sảng khoái.'
      ]
    },
    {
      id: 'b3',
      title: 'Hành trình tìm về mùa sen Bách Diệp Hồ Tây cùng nghệ nhân ướp trà',
      category: 'Đặc sản địa phương',
      date: '02 Tháng 12, 2026',
      author: 'Hoàng Nam',
      authorRole: 'Biên tập viên văn hóa ẩm thực',
      commentsCount: 15,
      image: 'Images/blog/blog-3.jpg',
      tags: ['Trà sen', 'Hà Nội', 'Di sản'],
      excerpt: 'Từ 4 giờ sáng trên đầm sen Quảng An đến 5 lần ướp ủ công phu để tạo nên một mẻ trà sen thơm ngát hương trời đất.',
      quote: 'Một ấm trà sen ngon là sự gặp gỡ giữa tinh túy đầm hồ kinh kỳ và vị chát thanh của chè móc câu.',
      content: [
        'Tháng Sáu hàng năm, khi những tia nắng đầu tiên vừa ló rạng trên mặt hồ Tây, thuyền hái sen đã lặng lẽ rẽ sóng thu hoạch những bông sen Bách Diệp còn ngậm sương.',
        'Gạo sen — những hạt trắng nhỏ xíu nằm ở đầu nhụy hoa — chính là nơi lưu giữ hương thơm tinh khiết nhất. Người thợ trà phải sàng tách thật nhanh để gạo sen không bị héo trước khi trộn ủ cùng trà.',
        'Quá trình ướp và sấy kéo dài gần ba tuần lễ, đòi hỏi sự kiên nhẫn tuyệt đối để từng cánh trà thấm sâu hương sen mà vẫn giữ được màu xanh tự nhiên.'
      ]
    },
    {
      id: 'b4',
      title: 'Phân biệt mật ong hoa cà phê nguyên chất và mật ong pha đường',
      category: 'Sống xanh',
      date: '04 Tháng 12, 2026',
      author: 'Bác sĩ Dinh dưỡng Thu Hà',
      authorRole: 'Cố vấn nguyên liệu sạch',
      commentsCount: 6,
      image: 'Images/blog/mat_ong_hoa_ca_phe_nguyen_chat.jpg',
      tags: ['Mật ong', 'Tây Nguyên', 'Mẹo chọn hàng'],
      excerpt: 'Những dấu hiệu trực quan về độ sánh, hương hoa và cách bảo quản giúp bạn chọn đúng mật ong cao nguyên chuẩn sạch.',
      quote: 'Mật ong thật không có mùi đường cháy mà mang hương thơm thoảng của chính loài hoa nơi ong lấy mật.',
      content: [
        'Vào mùa hoa cà phê nở rộ từ tháng 2 đến tháng 4 âm lịch, các trại ong tại Đắk Lắk thu hoạch được dòng mật vàng sáng có độ đặc cao và vị ngọt rất thanh.',
        'Để nhận biết mật ong chất lượng, hãy quan sát bọt khí li ti tự nhiên khi lắc nhẹ, độ kéo sợi mảnh khi rót và mùi thơm dịu nhẹ đặc trưng.',
        'Lưu ý không bảo quản mật ong trong ngăn đá hoặc dùng nước quá sôi 100°C để pha vì nhiệt cao làm giảm hoạt tính enzyme quý.'
      ]
    },
    {
      id: 'b5',
      title: 'Gợi ý kết hợp trà và thức nhâm nhi đặc sản cho buổi tiếp khách tinh tế',
      category: 'Văn hóa trà',
      date: '05 Tháng 12, 2026',
      author: 'Nghệ nhân Minh Tâm',
      authorRole: 'Chuyên gia thẩm trà An Nhiên',
      commentsCount: 9,
      image: 'Images/blog/blog-5.jpg',
      tags: ['Pairing trà', 'Quà biếu', 'Văn hóa Việt'],
      excerpt: 'Cũng như ẩm thực Âu, mỗi dòng trà Việt đều có cách phối hợp lý tưởng cùng mật ong cao nguyên và thức quà truyền thống.',
      quote: 'Trà xanh hợp vị thanh tao nhẹ nhàng; trà Ô Long lại nâng tầm chiều sâu hương vị cho buổi hàn huyên.',
      content: [
        'Khi đãi khách bằng một ấm trà nóng, sự hài hòa giữa hương trà và thức quà đi kèm không chỉ làm đẹp bàn trà mà còn giúp cân bằng vị giác.',
        'Với trà Shan Tuyết hoặc trà sen có hậu vị thanh tao, một ly nước ấm pha mật ong hoa cà phê hay trà hoa cúc sẽ làm dịu câu chuyện đầu buổi.',
        'Trong khi đó, bộ quà Sum Vầy 3 Miền mang lại trải nghiệm trọn vẹn cả sắc, hương và vị cho những dịp sum họp.'
      ]
    },
    {
      id: 'b6',
      title: 'Lợi ích của Kombucha lên men tự nhiên đối với nhịp sống hiện đại',
      category: 'Sống xanh',
      date: '06 Tháng 12, 2026',
      author: 'Lan Phương',
      authorRole: 'Nhà phát triển đồ uống thủ công',
      commentsCount: 11,
      image: 'Images/blog/kombucha_atiso_do_va_gung_tuoi.webp',
      tags: ['Kombucha', 'Sức khỏe', 'Probiotic'],
      excerpt: 'Thay thế nước ngọt có ga bằng trà lên men Scoby kết hợp thảo mộc bản địa giúp nhẹ bụng và tỉnh táo suốt ngày dài.',
      quote: 'Một chai Kombucha mát lạnh buổi trưa mang lại cảm giác sảng khoái mà cơ thể vẫn nhẹ nhàng.',
      content: [
        'Kombucha là thức uống lên men từ trà và con giống Scoby giàu men vi sinh có lợi cho hệ đường ruột.',
        'Tại An Nhiên, chúng tôi kết hợp quá trình lên men chậm với trái cây và thảo mộc Đà Lạt như atiso đỏ, gừng sẻ để tạo nên sắc hồng ruby bắt mắt và vị chua ngọt hài hòa.',
        'Duy trì thói quen uống 150–250ml Kombucha mỗi ngày giúp bạn bổ sung chất chống oxy hóa từ lá trà một cách thú vị.'
      ]
    }
  ]
};
