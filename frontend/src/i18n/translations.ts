export type Locale = 'vi' | 'en';

export interface TranslationSchema {
  nav: {
    home: string;
    moviesAndShows: string;
    support: string;
    subscriptions: string;
    openSearch: string;
    searchButtonMobile: string;
    notifications: string;
    close: string;
    toggleMenu: string;
    notifItem1Title: string;
    notifItem1Body: string;
    notifItem2Prefix: string;
    notifItem2Brand: string;
    notifItem2Suffix: string;
  };
  searchModal: {
    dialogLabel: string;
    placeholder: string;
    esc: string;
    emptyPrefix: string;
    movie: string;
    show: string;
  };
  videoModal: {
    playerSuffix: string;
    close: string;
  };
  hero: {
    title: string;
    description: string;
    cta: string;
  };
  home: {
    categoriesTitle: string;
    categoriesSubtitle: string;
    trendingTitle: string;
    mustWatchTitle: string;
    exploreAll: string;
  };
  carousel: {
    previous: string;
    next: string;
    slide: string;
  };
  genres: Record<string, string>;
  languages: Record<string, string>;
  devices: {
    title: string;
    subtitle: string;
    items: Record<string, { title: string; description: string }>;
  };
  faq: {
    title: string;
    subtitle: string;
    askQuestion: string;
    expand: string;
    collapse: string;
    items: Record<string, { question: string; answer: string }>;
  };
  pricing: {
    title: string;
    subtitle: string;
    monthly: string;
    yearly: string;
    perMonth: string;
    perYear: string;
    startFreeTrial: string;
    choosePlan: string;
    dismiss: string;
    plans: Record<string, { name: string; description: string }>;
    checkoutTrialMessage: (planName: string, billingLabel: string) => string;
    checkoutPlanMessage: (planName: string, billingLabel: string) => string;
  };
  ctaBanner: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    columns: {
      home: {
        title: string;
        categories: string;
        devices: string;
        pricing: string;
        faq: string;
      };
      movies: {
        title: string;
        genres: string;
        trending: string;
        newRelease: string;
        popular: string;
      };
      shows: {
        title: string;
        genres: string;
        trending: string;
        newRelease: string;
        popular: string;
      };
      support: {
        title: string;
        contactUs: string;
      };
      subscription: {
        title: string;
        plans: string;
        features: string;
      };
      connect: {
        title: string;
      };
    };
    copyright: string;
    termsOfUse: string;
    privacyPolicy: string;
    cookiePolicy: string;
  };
  mediaHero: {
    featuredBadge: string;
    playNow: string;
    addWatchlist: string;
    likeTitle: string;
    mutePreview: string;
    unmutePreview: string;
    prevSlide: string;
    nextSlide: string;
    selectSlide: string;
    slideDescriptions: Record<string, string>;
  };
  mediaCard: {
    top10In: string;
    releasedAt: string;
    seasonSuffix: string;
    play: string;
    addToList: string;
    inMyList: string;
    like: string;
    moreInfo: string;
    newBadge: string;
    top10Badge: string;
    hdBadge: string;
    movieType: string;
    showType: string;
  };
  moviesShowsPage: {
    loading: string;
    moviesBadge: string;
    showsBadge: string;
    allTab: string;
    moviesTab: string;
    showsTab: string;
    allGenres: string;
    clearFilter: string;
    filteredResultsTitle: string;
    noFilteredResults: string;
    top10Movies: string;
    top10Shows: string;
    moviesSectionTitle: string;
    showsSectionTitle: string;
    ourGenres: string;
    top10Genres: string;
    trendingMovies: string;
    newReleases: string;
    mustWatchMovies: string;
    trendingShows: string;
    newReleasedShows: string;
    mustWatchShows: string;
  };
  detail: {
    loadingMovie: string;
    loadingShow: string;
    description: string;
    cast: string;
    reviews: string;
    addYourReview: string;
    releasedYear: string;
    availableLanguages: string;
    ratings: string;
    genres: string;
    director: string;
    music: string;
    seasonsAndEpisodes: string;
    seasonPrefix: string;
    episodesSuffix: string;
    minuteUnit: string;
    originIndia: string;
    originUsa: string;
    originVietnam: string;
    modalTitlePrefix: string;
    yourName: string;
    yourNamePlaceholder: string;
    location: string;
    locationPlaceholder: string;
    ratingLabel: string;
    starsSuffix: string;
    reviewLabel: string;
    reviewPlaceholder: string;
    submitReview: string;
    submitting: string;
    close: string;
    prevCast: string;
    nextCast: string;
    prevReviews: string;
    nextReviews: string;
    heroDescriptionsById: Record<string, string>;
    descriptionsById: Record<string, string>;
    defaultHeroSuffix: string;
    defaultDescSuffix: string;
    defaultEpisodesById: Record<string, { title: string; description: string }>;
    defaultReviewsById: Record<string, { origin: string; comment: string }>;
  };
  support: {
    title: string;
    subtitle: string;
    firstName: string;
    firstNamePlaceholder: string;
    lastName: string;
    lastNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phoneNumber: string;
    phonePlaceholder: string;
    selectCountryCode: string;
    message: string;
    messagePlaceholder: string;
    agreeTerms: string;
    sendMessage: string;
    sending: string;
    policyError: string;
    submitError: string;
    submitSuccess: (firstName: string, email: string) => string;
  };
  subscriptionsPage: {
    compareTitle: string;
    compareSubtitle: string;
    featuresHeader: string;
    basicHeader: string;
    standardHeader: string;
    premiumHeader: string;
    popularBadge: string;
    mobileTabLabels: {
      basic: string;
      standard: string;
      premium: string;
    };
    comparisonRows: Array<{
      feature: string;
      basic: string;
      standard: string;
      premium: string;
    }>;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  vi: {
    nav: {
      home: 'Trang chủ',
      moviesAndShows: 'Phim & Chương trình',
      support: 'Hỗ trợ',
      subscriptions: 'Gói dịch vụ',
      openSearch: 'Mở tìm kiếm',
      searchButtonMobile: 'Tìm kiếm phim & chương trình',
      notifications: 'Thông báo',
      close: 'Đóng',
      toggleMenu: 'Đóng/mở menu',
      notifItem1Title: 'Stranger Things',
      notifItem1Body: 'Các tập Mùa 02 hiện đã phát trực tuyến chuẩn 4K HDR.',
      notifItem2Prefix: 'Chào mừng đến với ',
      notifItem2Brand: 'AbsoluteCinema (BCN)',
      notifItem2Suffix: '! Khám phá ngay các siêu phẩm thịnh hành.',
    },
    searchModal: {
      dialogLabel: 'Tìm kiếm phim và chương trình',
      placeholder: 'Nhập tên phim, chương trình hoặc thể loại...',
      esc: 'Esc',
      emptyPrefix: 'Không tìm thấy kết quả cho',
      movie: 'Phim lẻ',
      show: 'Phim bộ',
    },
    videoModal: {
      playerSuffix: 'Trình phát AbsoluteCinema',
      close: 'Đóng',
    },
    hero: {
      title: 'Trang web xem phim số 1 BCN',
      description:
        'AbsoluteCinema là nền tảng xem phim trực tuyến trực thuộc BCN — nơi tốt nhất để thưởng thức các bộ phim và chương trình yêu thích của bạn, mọi lúc, mọi nơi. Với AbsoluteCinema, bạn có thể tận hưởng vô vàn nội dung đa dạng, bao gồm các bom tấn mới nhất, phim kinh điển, các chương trình truyền hình nổi tiếng và nhiều hơn nữa. Bạn cũng có thể tạo danh sách xem của riêng mình, giúp bạn dễ dàng tìm thấy nội dung mình muốn xem.',
      cta: 'Xem ngay và luôn',
    },
    home: {
      categoriesTitle: 'Khám phá kho thể loại phong phú',
      categoriesSubtitle:
        'Dù bạn đang tìm một bộ phim hài để giải trí, phim tâm lý sâu sắc hay phim tài liệu khám phá điều mới mẻ',
      trendingTitle: 'Top 10 thịnh hành hôm nay',
      mustWatchTitle: 'Phim & Chương trình không thể bỏ lỡ',
      exploreAll: 'Xem tất cả',
    },
    carousel: {
      previous: 'Trước',
      next: 'Tiếp',
      slide: 'Trang',
    },
    genres: {
      action: 'Hành động',
      adventure: 'Phiêu lưu',
      comedy: 'Hài hước',
      drama: 'Chính kịch',
      horror: 'Kinh dị',
      'sci-fi': 'Khoa học viễn tưởng',
      'sci-fi-tv': 'TV Viễn tưởng',
      thriller: 'Giật gân',
      crime: 'Hình sự',
      fantasy: 'Giả tưởng',
      mystery: 'Bí ẩn',
      Action: 'Hành động',
      Adventure: 'Phiêu lưu',
      Comedy: 'Hài hước',
      Drama: 'Chính kịch',
      Horror: 'Kinh dị',
      'Sci-Fi': 'Khoa học viễn tưởng',
      'Sci-Fi TV': 'TV Viễn tưởng',
      'Teen TV Shows': 'Phim tuổi teen',
      'US TV Shows': 'Phim truyền hình Mỹ',
      Thriller: 'Giật gân',
      Crime: 'Hình sự',
      Fantasy: 'Giả tưởng',
      Mystery: 'Bí ẩn',
    },
    languages: {
      English: 'Tiếng Anh',
      Hindi: 'Tiếng Hindi',
      Tamil: 'Tiếng Tamil',
      Telegu: 'Tiếng Telugu',
      Telugu: 'Tiếng Telugu',
      Kannada: 'Tiếng Kannada',
    },
    devices: {
      title: 'Chúng tôi mang đến trải nghiệm phát trực tuyến trên nhiều thiết bị khác nhau.',
      subtitle:
        'Với AbsoluteCinema, bạn có thể thưởng thức các bộ phim và chương trình yêu thích bất kỳ lúc nào, bất kỳ nơi đâu. Nền tảng của chúng tôi tương thích đa thiết bị, đảm bảo bạn không bỏ lỡ bất kỳ khoảnh khắc giải trí nào.',
      items: {
        'dev-smartphones': {
          title: 'Điện thoại thông minh',
          description:
            'AbsoluteCinema được tối ưu hóa cho cả điện thoại Android và iOS. Tải ứng dụng của chúng tôi trên Google Play Store hoặc Apple App Store',
        },
        'dev-tablet': {
          title: 'Máy tính bảng',
          description:
            'AbsoluteCinema được tối ưu hóa cho cả máy tính bảng Android và iPadOS. Tải ứng dụng từ Google Play Store hoặc Apple App Store',
        },
        'dev-smart-tv': {
          title: 'TV thông minh',
          description:
            'AbsoluteCinema hỗ trợ Android TV, Apple TV, Samsung và LG Smart TV. Tận hưởng chất lượng 4K HDR ngay tại phòng khách nhà bạn',
        },
        'dev-laptops': {
          title: 'Máy tính xách tay',
          description:
            'AbsoluteCinema hoạt động mượt mà trên mọi trình duyệt hiện đại cho Windows, macOS và Linux với trải nghiệm xem chuẩn điện ảnh',
        },
        'dev-consoles': {
          title: 'Máy chơi game',
          description:
            'AbsoluteCinema khả dụng trên các hệ máy PlayStation và Xbox. Tải ứng dụng từ cửa hàng trên máy chơi game để thưởng thức ngay',
        },
        'dev-vr': {
          title: 'Kính thực tế ảo VR',
          description:
            'AbsoluteCinema mang đến phòng chiếu ảo sống động trên các dòng kính VR hỗ trợ, giúp bạn xem bom tấn màn ảnh rộng mọi nơi',
        },
      },
    },
    faq: {
      title: 'Các câu hỏi thường gặp',
      subtitle:
        'Bạn có thắc mắc? Chúng tôi có câu trả lời! Xem ngay mục Câu hỏi thường gặp để tìm lời giải đáp nhanh nhất về AbsoluteCinema.',
      askQuestion: 'Đặt một câu hỏi',
      expand: 'Mở rộng',
      collapse: 'Thu gọn',
      items: {
        'faq-01': {
          question: 'AbsoluteCinema là gì?',
          answer:
            'AbsoluteCinema là nền tảng xem phim trực tuyến trực thuộc BCN, cho phép bạn xem phim điện ảnh và chương trình truyền hình theo yêu cầu.',
        },
        'faq-02': {
          question: 'AbsoluteCinema có giá bao nhiêu?',
          answer:
            'AbsoluteCinema cung cấp 3 gói linh hoạt: Cơ bản $9.99/tháng, Tiêu chuẩn $12.99/tháng và Cao cấp $14.99/tháng.',
        },
        'faq-03': {
          question: 'Có những nội dung gì trên AbsoluteCinema?',
          answer:
            'Chúng tôi mang đến thư viện phong phú gồm phim bom tấn, series truyền hình nổi tiếng, phim tài liệu và các nội dung độc quyền.',
        },
        'faq-04': {
          question: 'Tôi có thể xem AbsoluteCinema ở đâu?',
          answer:
            'Bạn có thể xem trên điện thoại thông minh, máy tính bảng, Smart TV, laptop, máy chơi game và kính VR có kết nối internet.',
        },
        'faq-05': {
          question: 'Tôi đăng ký tài khoản AbsoluteCinema như thế nào?',
          answer:
            'Truy cập trang Gói dịch vụ, chọn gói phù hợp với nhu cầu của bạn và bắt đầu dùng thử miễn phí 7 ngày chỉ trong vài bước.',
        },
        'faq-06': {
          question: 'Gói dùng thử miễn phí của AbsoluteCinema gồm những gì?',
          answer:
            'Mỗi tài khoản mới đều nhận 7 ngày dùng thử miễn phí với đầy đủ quyền lợi của gói đã chọn và có thể hủy bất kỳ lúc nào.',
        },
        'faq-07': {
          question: 'Tôi có thể liên hệ hỗ trợ AbsoluteCinema bằng cách nào?',
          answer:
            'Bạn có thể gửi biểu mẫu trực tiếp tại trang Hỗ trợ hoặc liên hệ đội ngũ chăm sóc khách hàng 24/7 của chúng tôi.',
        },
        'faq-08': {
          question: 'AbsoluteCinema hỗ trợ các phương thức thanh toán nào?',
          answer:
            'Chúng tôi hỗ trợ thẻ tín dụng/ghi nợ quốc tế, ví điện tử và các cổng thanh toán trực tuyến phổ biến.',
        },
      },
    },
    pricing: {
      title: 'Chọn gói dịch vụ phù hợp với bạn',
      subtitle:
        'Tham gia AbsoluteCinema và lựa chọn gói đăng ký linh hoạt theo nhu cầu giải trí của bạn. Sẵn sàng tận hưởng thế giới phim bất tận!',
      monthly: 'Hàng tháng',
      yearly: 'Hàng năm',
      perMonth: '/tháng',
      perYear: '/năm',
      startFreeTrial: 'Dùng thử miễn phí',
      choosePlan: 'Chọn gói',
      dismiss: 'Đóng',
      plans: {
        basic: {
          name: 'Gói Cơ Bản',
          description:
            'Thưởng thức thư viện phim và chương trình đa dạng, bao gồm nhiều tựa phim mới ra mắt gần đây.',
        },
        standard: {
          name: 'Gói Tiêu Chuẩn',
          description:
            'Truy cập kho phim và chương trình phong phú hơn, gồm hầu hết phim mới phát hành và nội dung độc quyền.',
        },
        premium: {
          name: 'Gói Cao Cấp',
          description:
            'Trải nghiệm trọn vẹn kho phim lớn nhất gồm toàn bộ phim mới phát hành và tính năng xem ngoại tuyến.',
        },
      },
      checkoutTrialMessage: (planName, billingLabel) =>
        `Đã kích hoạt 7 ngày dùng thử miễn phí cho ${planName} (${billingLabel}) trên AbsoluteCinema!`,
      checkoutPlanMessage: (planName, billingLabel) =>
        `Đã chọn đăng ký ${planName} (${billingLabel}) trên AbsoluteCinema.`,
    },
    ctaBanner: {
      title: 'Bắt đầu dùng thử miễn phí ngay hôm nay!',
      subtitle:
        'Đăng ký ngay hôm nay để nhận 7 ngày trải nghiệm miễn phí trọn vẹn kho phim bản quyền tại AbsoluteCinema (BCN).',
      button: 'Dùng thử miễn phí',
    },
    footer: {
      columns: {
        home: {
          title: 'Trang chủ',
          categories: 'Thể loại',
          devices: 'Thiết bị',
          pricing: 'Bảng giá',
          faq: 'Câu hỏi thường gặp',
        },
        movies: {
          title: 'Phim lẻ',
          genres: 'Thể loại',
          trending: 'Xu hướng',
          newRelease: 'Mới phát hành',
          popular: 'Phổ biến',
        },
        shows: {
          title: 'Chương trình',
          genres: 'Thể loại',
          trending: 'Xu hướng',
          newRelease: 'Mới ra mắt',
          popular: 'Phổ biến',
        },
        support: {
          title: 'Hỗ trợ',
          contactUs: 'Liên hệ chúng tôi',
        },
        subscription: {
          title: 'Gói dịch vụ',
          plans: 'Các gói cước',
          features: 'Tính năng',
        },
        connect: {
          title: 'Kết nối với chúng tôi',
        },
      },
      copyright: '@2026 absolutecinema • Trực thuộc BCN, Bảo lưu mọi quyền',
      termsOfUse: 'Điều khoản sử dụng',
      privacyPolicy: 'Chính sách bảo mật',
      cookiePolicy: 'Chính sách Cookie',
    },
    mediaHero: {
      featuredBadge: 'BCN Nổi bật',
      playNow: 'Xem ngay',
      addWatchlist: 'Thêm vào danh sách xem',
      likeTitle: 'Yêu thích',
      mutePreview: 'Tắt tiếng xem trước',
      unmutePreview: 'Bật tiếng xem trước',
      prevSlide: 'Phim nổi bật trước',
      nextSlide: 'Phim nổi bật tiếp theo',
      selectSlide: 'Chọn',
      slideDescriptions: {
        'avengers-endgame':
          'Với sự giúp sức của các đồng minh còn lại, biệt đội Avengers phải tập hợp một lần nữa để đảo ngược hành động của Thanos và khôi phục trật tự vũ trụ, bất chấp mọi hiểm nguy phía trước.',
        kantara:
          'Một chàng trai trẻ nhiệt huyết đối đầu với viên kiểm lâm kiên định tại ngôi làng miền nam Ấn Độ, nơi tâm linh, định mệnh và truyền thuyết dân gian ngự trị.',
        'stranger-things':
          'Khi một cậu bé biến mất bí ẩn, thị trấn nhỏ dần hé lộ những thí nghiệm mật, thế lực siêu nhiên đáng sợ và một cô bé kỳ lạ.',
        'blade-runner-2049':
          'Chàng Blade Runner trẻ tuổi K phát hiện bí mật bị chôn vùi lâu năm, dẫn anh lần theo dấu vết cựu đặc vụ Rick Deckard mất tích suốt ba mươi năm.',
      },
    },
    mediaCard: {
      top10In: 'Top 10',
      releasedAt: 'Phát hành',
      seasonSuffix: 'Mùa',
      play: 'Phát ngay',
      addToList: 'Thêm vào danh sách',
      inMyList: 'Đã lưu',
      like: 'Thích',
      moreInfo: 'Chi tiết',
      newBadge: 'MỚI',
      top10Badge: 'TOP 10',
      hdBadge: '4K HDR',
      movieType: 'Phim lẻ',
      showType: 'Phim bộ',
    },
    moviesShowsPage: {
      loading: 'Đang tải danh mục phim...',
      moviesBadge: 'Phim lẻ',
      showsBadge: 'Phim bộ',
      allTab: 'Tất cả',
      moviesTab: 'Phim lẻ',
      showsTab: 'Phim bộ',
      allGenres: 'Tất cả thể loại',
      clearFilter: 'Xóa bộ lọc',
      filteredResultsTitle: 'Kết quả cho thể loại',
      noFilteredResults: 'Không tìm thấy phim phù hợp cho thể loại này.',
      top10Movies: 'Top 10 Phim lẻ hôm nay',
      top10Shows: 'Top 10 Phim bộ hôm nay',
      moviesSectionTitle: 'Phim lẻ',
      showsSectionTitle: 'Phim bộ',
      ourGenres: 'Thể loại của chúng tôi',
      top10Genres: 'Top 10 phổ biến theo thể loại',
      trendingMovies: 'Đang thịnh hành',
      newReleases: 'Mới phát hành',
      mustWatchMovies: 'Phim không thể bỏ lỡ',
      trendingShows: 'Chương trình thịnh hành',
      newReleasedShows: 'Chương trình mới ra mắt',
      mustWatchShows: 'Chương trình không thể bỏ lỡ',
    },
    detail: {
      loadingMovie: 'Đang tải thông tin phim...',
      loadingShow: 'Đang tải thông tin chương trình...',
      description: 'Mô tả',
      cast: 'Diễn viên',
      reviews: 'Đánh giá',
      addYourReview: 'Thêm đánh giá',
      releasedYear: 'Năm phát hành',
      availableLanguages: 'Ngôn ngữ hỗ trợ',
      ratings: 'Điểm đánh giá',
      genres: 'Thể loại',
      director: 'Đạo diễn',
      music: 'Âm nhạc',
      seasonsAndEpisodes: 'Các mùa & Tập phim',
      seasonPrefix: 'Mùa',
      episodesSuffix: 'Tập',
      minuteUnit: 'phút',
      originIndia: 'Từ Ấn Độ',
      originUsa: 'Từ Mỹ',
      originVietnam: 'Từ Việt Nam',
      modalTitlePrefix: 'Thêm đánh giá cho',
      yourName: 'Tên của bạn',
      yourNamePlaceholder: 'Nhập tên của bạn',
      location: 'Khu vực',
      locationPlaceholder: 'Từ Việt Nam',
      ratingLabel: 'Điểm đánh giá',
      starsSuffix: 'Sao',
      reviewLabel: 'Nhận xét',
      reviewPlaceholder: 'Chia sẻ cảm nhận của bạn...',
      submitReview: 'Gửi đánh giá',
      submitting: 'Đang gửi...',
      close: 'Đóng',
      prevCast: 'Diễn viên trước',
      nextCast: 'Diễn viên tiếp theo',
      prevReviews: 'Đánh giá trước',
      nextReviews: 'Đánh giá tiếp theo',
      heroDescriptionsById: {
        kantara:
          'Một chàng trai trẻ nhiệt huyết đối đầu với viên kiểm lâm kiên định tại ngôi làng miền nam Ấn Độ, nơi tâm linh, định mệnh và truyền thuyết dân gian ngự trị.',
        'stranger-things':
          'Khi một cậu bé biến mất bí ẩn, thị trấn nhỏ dần hé lộ những thí nghiệm mật, thế lực siêu nhiên đáng sợ và một cô bé kỳ lạ.',
        'avengers-endgame':
          'Với sự giúp sức của các đồng minh còn lại, biệt đội Avengers tập hợp một lần nữa để đảo ngược hành động của Thanos và khôi phục trật tự vũ trụ.',
      },
      descriptionsById: {
        kantara:
          'Một chàng trai trẻ nhiệt huyết đối đầu với viên kiểm lâm kiên định tại ngôi làng miền nam Ấn Độ, nơi tâm linh, định mệnh và truyền thuyết dân gian ngự trị.',
        'stranger-things':
          'Khi một cậu bé biến mất bí ẩn, thị trấn nhỏ dần hé lộ những thí nghiệm mật, thế lực siêu nhiên đáng sợ và một cô bé kỳ lạ.',
        'avengers-endgame':
          'Với sự giúp sức của các đồng minh còn lại, biệt đội Avengers tập hợp một lần nữa để đảo ngược hành động của Thanos và khôi phục trật tự vũ trụ.',
      },
      defaultHeroSuffix:
        'đang phát trực tuyến chất lượng siêu nét trên AbsoluteCinema (BCN) với âm thanh đa ngôn ngữ và nội dung chọn lọc.',
      defaultDescSuffix:
        'mang đến câu chuyện lôi cuốn, diễn xuất ấn tượng và trải nghiệm điện ảnh đỉnh cao trên AbsoluteCinema.',
      defaultEpisodesById: {
        's1-e1': {
          title: 'Chương 1: Sự mất tích của Will Byers',
          description:
            'Trên đường từ nhà bạn trở về, cậu bé Will chứng kiến một cảnh tượng đáng sợ. Ngay gần đó, bí mật đen tối đang ẩn giấu dưới phòng thí nghiệm chính phủ.',
        },
        's1-e2': {
          title: 'Chương 2: Cô bé kỳ lạ trên phố Maple',
          description:
            'Lucas, Mike và Dustin tìm cách trò chuyện với cô bé vừa gặp trong rừng. Cảnh sát trưởng Hopper điều tra cuộc gọi kỳ lạ của Joyce.',
        },
        's1-e3': {
          title: 'Chương 3: Holly, Jolly',
          description:
            'Nancy lo lắng tìm kiếm Barb và phát hiện điều Jonathan đang làm. Joyce tin chắc Will đang cố liên lạc với mình.',
        },
        's2-e1': {
          title: 'Chương 1: Sự mất tích của Will Byers',
          description:
            'Trên đường từ nhà bạn trở về, cậu bé Will chứng kiến một cảnh tượng đáng sợ. Ngay gần đó, bí mật đen tối đang ẩn giấu dưới phòng thí nghiệm chính phủ.',
        },
        's2-e2': {
          title: 'Chương 2: Cô bé kỳ lạ trên phố Maple',
          description:
            'Lucas, Mike và Dustin tìm cách trò chuyện với cô bé vừa gặp trong rừng. Cảnh sát trưởng Hopper tra hỏi Joyce về cuộc điện thoại bất thường.',
        },
        's2-e3': {
          title: 'Chương 3: Holly, Jolly',
          description:
            'Nancy ngày càng lo lắng đi tìm Barb và phát hiện ra hành động của Jonathan. Joyce tin rằng Will đang tìm cách trò chuyện cùng bà.',
        },
        's2-e4': {
          title: 'Chương 4: Thi thể',
          description:
            'Không tin Will đã chết, Joyce tìm mọi cách kết nối với con trai mình. Nhóm bạn nhỏ giúp Eleven thay đổi diện mạo.',
        },
        's2-e5': {
          title: 'Chương 5: Bọ chét và người nhào lộn',
          description:
            'Hopper đột nhập phòng thí nghiệm trong khi Nancy và Jonathan đối mặt thế lực đã bắt cóc Will. Cả nhóm hỏi thầy Clarke cách du hành sang chiều không gian khác.',
        },
        's3-e1': {
          title: 'Chương 1: Suzie, nghe rõ trả lời?',
          description:
            'Mùa hè mang đến những công việc mới và tình cảm chớm nở tại Hawkins, nhưng tín hiệu vô tuyến kỳ lạ báo hiệu mối nguy bên dưới trung tâm Starcourt.',
        },
        's3-e2': {
          title: 'Chương 2: Lũ chuột ở trung tâm thương mại',
          description:
            'Nancy và Jonathan lần theo manh mối kỳ lạ trong khi Billy trải qua những ảo giác rùng rợn liên quan đến Thế giới Ngược.',
        },
      },
      defaultReviewsById: {
        'rev-1': {
          origin: 'Từ Ấn Độ',
          comment:
            'Bộ phim này được một người bạn thân giới thiệu cho tôi sau khi cô ấy đi xem một mình. Tôi ra rạp mua vé nhưng hết suất nên phải chờ xem lại.',
        },
        'rev-2': {
          origin: 'Từ Ấn Độ',
          comment:
            'Một vị vua bất an trao đất cho bộ tộc bản địa để đổi lấy hòn đá linh thiêng (Panjurli) nhằm tìm kiếm sự bình yên trong tâm hồn.',
        },
        'rev-3': {
          origin: 'Từ Việt Nam',
          comment:
            'Hình ảnh giàu không khí, âm thanh ấn tượng và cao trào cảm xúc cực mạnh. Xem chuẩn 4K HDR trên AbsoluteCinema thật sự như ngoài rạp.',
        },
        'rev-4': {
          origin: 'Từ Mỹ',
          comment:
            'Nhịp phim cuốn hút từ đầu đến cuối với bối cảnh chặt chẽ và diễn xuất đáng nhớ của toàn bộ dàn diễn viên.',
        },
      },
    },
    support: {
      title: 'Chào mừng đến với trang hỗ trợ!',
      subtitle:
        'Chúng tôi luôn sẵn sàng hỗ trợ bạn giải quyết mọi vấn đề gặp phải khi sử dụng AbsoluteCinema.',
      firstName: 'Tên',
      firstNamePlaceholder: 'Nhập tên của bạn',
      lastName: 'Họ',
      lastNamePlaceholder: 'Nhập họ của bạn',
      email: 'Email',
      emailPlaceholder: 'Nhập địa chỉ Email',
      phoneNumber: 'Số điện thoại',
      phonePlaceholder: 'Nhập số điện thoại',
      selectCountryCode: 'Chọn mã quốc gia',
      message: 'Lời nhắn',
      messagePlaceholder: 'Nhập nội dung cần hỗ trợ',
      agreeTerms: 'Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật',
      sendMessage: 'Gửi tin nhắn',
      sending: 'Đang gửi...',
      policyError:
        'Vui lòng đồng ý với Điều khoản sử dụng và Chính sách bảo mật trước khi gửi.',
      submitError: 'Không thể gửi tin nhắn. Vui lòng thử lại.',
      submitSuccess: (firstName, email) =>
        `Cảm ơn ${firstName}! Đội ngũ hỗ trợ AbsoluteCinema (BCN) đã tiếp nhận yêu cầu và sẽ phản hồi qua ${email}.`,
    },
    subscriptionsPage: {
      compareTitle: 'So sánh các gói và chọn lựa chọn phù hợp nhất',
      compareSubtitle:
        'AbsoluteCinema cung cấp ba gói dịch vụ linh hoạt: Cơ bản, Tiêu chuẩn và Cao cấp. Hãy so sánh tính năng từng gói để chọn gói phù hợp với bạn.',
      featuresHeader: 'Tính năng',
      basicHeader: 'Cơ bản',
      standardHeader: 'Tiêu chuẩn',
      premiumHeader: 'Cao cấp',
      popularBadge: 'Phổ biến',
      mobileTabLabels: {
        basic: 'Cơ bản',
        standard: 'Tiêu chuẩn',
        premium: 'Cao cấp',
      },
      comparisonRows: [
        {
          feature: 'Giá cước',
          basic: '$9.99/Tháng',
          standard: '$12.99/Tháng',
          premium: '$14.99/Tháng',
        },
        {
          feature: 'Nội dung',
          basic:
            'Truy cập kho phim và chương trình đa dạng, gồm một số phim mới ra mắt.',
          standard:
            'Truy cập kho phim và chương trình rộng hơn, gồm hầu hết phim mới và nội dung độc quyền.',
          premium:
            'Truy cập kho nội dung đầy đủ nhất, gồm toàn bộ phim mới và xem ngoại tuyến.',
        },
        {
          feature: 'Thiết bị',
          basic: 'Xem cùng lúc trên 1 thiết bị',
          standard: 'Xem cùng lúc trên 2 thiết bị',
          premium: 'Xem cùng lúc trên 4 thiết bị',
        },
        {
          feature: 'Dùng thử miễn phí',
          basic: '7 ngày',
          standard: '7 ngày',
          premium: '7 ngày',
        },
        {
          feature: 'Hủy bất kỳ lúc nào',
          basic: 'Có',
          standard: 'Có',
          premium: 'Có',
        },
        {
          feature: 'HDR',
          basic: 'Không',
          standard: 'Có',
          premium: 'Có',
        },
        {
          feature: 'Dolby Atmos',
          basic: 'Không',
          standard: 'Có',
          premium: 'Có',
        },
        {
          feature: 'Không quảng cáo',
          basic: 'Không',
          standard: 'Có',
          premium: 'Có',
        },
        {
          feature: 'Xem ngoại tuyến',
          basic: 'Không',
          standard: 'Có, với một số phim chọn lọc.',
          premium: 'Có, với toàn bộ nội dung.',
        },
        {
          feature: 'Chia sẻ gia đình',
          basic: 'Không',
          standard: 'Có, tối đa 5 thành viên.',
          premium: 'Có, tối đa 6 thành viên.',
        },
      ],
    },
  },
  en: {
    nav: {
      home: 'Home',
      moviesAndShows: 'Movies & Shows',
      support: 'Support',
      subscriptions: 'Subscriptions',
      openSearch: 'Open search',
      searchButtonMobile: 'Search Movies & Shows',
      notifications: 'Notifications',
      close: 'Close',
      toggleMenu: 'Toggle menu',
      notifItem1Title: 'Stranger Things',
      notifItem1Body: 'Season 02 episodes are now streaming in 4K HDR.',
      notifItem2Prefix: 'Welcome to ',
      notifItem2Brand: 'AbsoluteCinema (BCN)',
      notifItem2Suffix: '! Explore trending blockbusters now.',
    },
    searchModal: {
      dialogLabel: 'Search movies and shows',
      placeholder: 'Search movies, shows, or genres...',
      esc: 'Esc',
      emptyPrefix: 'No titles matched',
      movie: 'Movie',
      show: 'TV Show',
    },
    videoModal: {
      playerSuffix: 'AbsoluteCinema Player',
      close: 'Close',
    },
    hero: {
      title: 'The #1 Streaming Platform at BCN',
      description:
        'AbsoluteCinema, officially affiliated with BCN, is the best streaming experience for watching your favorite movies and shows on demand, anytime, anywhere. With AbsoluteCinema at BCN, you can enjoy a wide variety of content, including the latest blockbusters, classic movies, popular TV shows, and more. You can also create your own watchlists, so you can easily find the content you want to watch.',
      cta: 'Start Watching Now',
    },
    home: {
      categoriesTitle: 'Explore our wide variety of categories',
      categoriesSubtitle:
        "Whether you're looking for a comedy to make you laugh, a drama to make you think, or a documentary to learn something new",
      trendingTitle: 'Top 10 Trending Today',
      mustWatchTitle: 'Must-Watch Movies & Shows',
      exploreAll: 'Explore all',
    },
    carousel: {
      previous: 'Previous',
      next: 'Next',
      slide: 'Slide',
    },
    genres: {
      action: 'Action',
      adventure: 'Adventure',
      comedy: 'Comedy',
      drama: 'Drama',
      horror: 'Horror',
      'sci-fi': 'Sci-Fi',
      'sci-fi-tv': 'Sci-Fi TV',
      thriller: 'Thriller',
      crime: 'Crime',
      fantasy: 'Fantasy',
      mystery: 'Mystery',
      Action: 'Action',
      Adventure: 'Adventure',
      Comedy: 'Comedy',
      Drama: 'Drama',
      Horror: 'Horror',
      'Sci-Fi': 'Sci-Fi',
      'Sci-Fi TV': 'Sci-Fi TV',
      'Teen TV Shows': 'Teen TV Shows',
      'US TV Shows': 'US TV Shows',
      Thriller: 'Thriller',
      Crime: 'Crime',
      Fantasy: 'Fantasy',
      Mystery: 'Mystery',
    },
    languages: {
      English: 'English',
      Hindi: 'Hindi',
      Tamil: 'Tamil',
      Telegu: 'Telegu',
      Telugu: 'Telugu',
      Kannada: 'Kannada',
    },
    devices: {
      title: 'We Provide you streaming experience across various devices.',
      subtitle:
        'With AbsoluteCinema, you can enjoy your favorite movies and TV shows anytime, anywhere. Our platform is designed to be compatible with a wide range of devices, ensuring that you never miss a moment of entertainment.',
      items: {
        'dev-smartphones': {
          title: 'Smartphones',
          description:
            'AbsoluteCinema is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store',
        },
        'dev-tablet': {
          title: 'Tablet',
          description:
            'AbsoluteCinema is optimized for both Android and iOS tablets. Download our app from the Google Play Store or the Apple App Store',
        },
        'dev-smart-tv': {
          title: 'Smart TV',
          description:
            'AbsoluteCinema is optimized for Android TV, Apple TV, Samsung, and LG Smart TVs. Enjoy 4K HDR streaming right from your living room',
        },
        'dev-laptops': {
          title: 'Laptops',
          description:
            'AbsoluteCinema works seamlessly across modern web browsers on Windows, macOS, and Linux, or via our dedicated desktop experience',
        },
        'dev-consoles': {
          title: 'Gaming Consoles',
          description:
            'AbsoluteCinema is available for PlayStation and Xbox consoles. Download our app from the console store and start streaming instantly',
        },
        'dev-vr': {
          title: 'VR Headsets',
          description:
            'AbsoluteCinema brings immersive virtual theater rooms to supported VR headsets so you can enjoy blockbusters on a giant screen anywhere',
        },
      },
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle:
        "Got questions? We've got answers! Check out our FAQ section to find answers to the most common questions about AbsoluteCinema.",
      askQuestion: 'Ask a Question',
      expand: 'Expand',
      collapse: 'Collapse',
      items: {
        'faq-01': {
          question: 'What is AbsoluteCinema?',
          answer:
            'AbsoluteCinema is a BCN-affiliated streaming service that allows you to watch movies and shows on demand.',
        },
        'faq-02': {
          question: 'How much does AbsoluteCinema cost?',
          answer:
            'AbsoluteCinema offers three flexible plans starting at $9.99/month for Basic, $12.99/month for Standard, and $14.99/month for Premium.',
        },
        'faq-03': {
          question: 'What content is available on AbsoluteCinema?',
          answer:
            'We provide a vast catalog of blockbuster movies, critically acclaimed series, documentaries, regional cinema, and exclusive originals.',
        },
        'faq-04': {
          question: 'How can I watch AbsoluteCinema?',
          answer:
            'You can stream AbsoluteCinema on smartphones, tablets, Smart TVs, laptops, gaming consoles, and VR headsets anywhere with an internet connection.',
        },
        'faq-05': {
          question: 'How do I sign up for AbsoluteCinema?',
          answer:
            'Visit our Subscriptions page, pick a plan that fits your needs, and start your 7-day free trial in under a minute.',
        },
        'faq-06': {
          question: 'What is the AbsoluteCinema free trial?',
          answer:
            'Every new subscription includes a 7-day free trial with full access to your selected plan’s movies, shows, and streaming quality—cancel anytime.',
        },
        'faq-07': {
          question: 'How do I contact AbsoluteCinema customer support?',
          answer:
            'Use our Support contact form on the Support page or reach out to our 24/7 support team and we will respond promptly.',
        },
        'faq-08': {
          question: 'What are the AbsoluteCinema payment methods?',
          answer:
            'We accept all major credit and debit cards, digital wallets, and regional online payment methods.',
        },
      },
    },
    pricing: {
      title: "Choose the plan that's right for you",
      subtitle:
        'Join AbsoluteCinema and select from our flexible subscription options tailored to suit your viewing preferences. Get ready for non-stop entertainment!',
      monthly: 'Monthly',
      yearly: 'Yearly',
      perMonth: '/month',
      perYear: '/year',
      startFreeTrial: 'Start Free Trial',
      choosePlan: 'Choose Plan',
      dismiss: 'Dismiss',
      plans: {
        basic: {
          name: 'Basic Plan',
          description:
            'Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.',
        },
        standard: {
          name: 'Standard Plan',
          description:
            'Access to a wider selection of movies and shows, including most new releases and exclusive content',
        },
        premium: {
          name: 'Premium Plan',
          description:
            'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
        },
      },
      checkoutTrialMessage: (planName, billingLabel) =>
        `Your 7-day free trial for ${planName} (${billingLabel}) has started!`,
      checkoutPlanMessage: (planName, billingLabel) =>
        `Subscribed to ${planName} (${billingLabel}) on AbsoluteCinema.`,
    },
    ctaBanner: {
      title: 'Start your free trial today!',
      subtitle:
        'This is a clear and concise call to action that encourages users to sign up for a free trial of AbsoluteCinema at BCN.',
      button: 'Start a Free Trial',
    },
    footer: {
      columns: {
        home: {
          title: 'Home',
          categories: 'Categories',
          devices: 'Devices',
          pricing: 'Pricing',
          faq: 'FAQ',
        },
        movies: {
          title: 'Movies',
          genres: 'Genres',
          trending: 'Trending',
          newRelease: 'New Release',
          popular: 'Popular',
        },
        shows: {
          title: 'Shows',
          genres: 'Genres',
          trending: 'Trending',
          newRelease: 'New Release',
          popular: 'Popular',
        },
        support: {
          title: 'Support',
          contactUs: 'Contact Us',
        },
        subscription: {
          title: 'Subscription',
          plans: 'Plans',
          features: 'Features',
        },
        connect: {
          title: 'Connect With Us',
        },
      },
      copyright: '@2026 absolutecinema • Affiliated with BCN, All Rights Reserved',
      termsOfUse: 'Terms of Use',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
    },
    mediaHero: {
      featuredBadge: 'BCN Featured',
      playNow: 'Play Now',
      addWatchlist: 'Add to watchlist',
      likeTitle: 'Like title',
      mutePreview: 'Mute preview',
      unmutePreview: 'Unmute preview',
      prevSlide: 'Previous featured title',
      nextSlide: 'Next featured title',
      selectSlide: 'Select',
      slideDescriptions: {
        'avengers-endgame':
          "With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos's actions and undo the chaos to the universe, no matter what consequences may be in store, and no matter who they face... Avenge the fallen.",
        kantara:
          'A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.',
        'stranger-things':
          'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
        'blade-runner-2049':
          'Young Blade Runner K discovers a long-buried secret that leads him to track down former Blade Runner Rick Deckard, who has been missing for thirty years.',
      },
    },
    mediaCard: {
      top10In: 'Top 10 In',
      releasedAt: 'Released at',
      seasonSuffix: 'Season',
      play: 'Play',
      addToList: 'Add to My List',
      inMyList: 'In My List',
      like: 'Like',
      moreInfo: 'More info',
      newBadge: 'NEW',
      top10Badge: 'TOP 10',
      hdBadge: '4K HDR',
      movieType: 'Movie',
      showType: 'TV Show',
    },
    moviesShowsPage: {
      loading: 'Loading catalog...',
      moviesBadge: 'Movies',
      showsBadge: 'Shows',
      allTab: 'All',
      moviesTab: 'Movies',
      showsTab: 'Shows',
      allGenres: 'All Genres',
      clearFilter: 'Clear filter',
      filteredResultsTitle: 'Titles in',
      noFilteredResults: 'No titles found for this genre.',
      top10Movies: 'Top 10 Movies Today',
      top10Shows: 'Top 10 Shows Today',
      moviesSectionTitle: 'Movies',
      showsSectionTitle: 'TV Shows',
      ourGenres: 'Our Genres',
      top10Genres: 'Popular Top 10 In Genres',
      trendingMovies: 'Trending Now',
      newReleases: 'New Releases',
      mustWatchMovies: 'Must - Watch Movies',
      trendingShows: 'Trending Shows Now',
      newReleasedShows: 'New Released Shows',
      mustWatchShows: 'Must - Watch Shows',
    },
    detail: {
      loadingMovie: 'Loading movie details...',
      loadingShow: 'Loading show details...',
      description: 'Description',
      cast: 'Cast',
      reviews: 'Reviews',
      addYourReview: 'Add Your Review',
      releasedYear: 'Released Year',
      availableLanguages: 'Available Languages',
      ratings: 'Ratings',
      genres: 'Genres',
      director: 'Director',
      music: 'Music',
      seasonsAndEpisodes: 'Seasons and Episodes',
      seasonPrefix: 'Season',
      episodesSuffix: 'Episodes',
      minuteUnit: 'min',
      originIndia: 'From India',
      originUsa: 'From USA',
      originVietnam: 'From Vietnam',
      modalTitlePrefix: 'Add Your Review for',
      yourName: 'Your Name',
      yourNamePlaceholder: 'Enter your name',
      location: 'Location',
      locationPlaceholder: 'From Vietnam',
      ratingLabel: 'Rating',
      starsSuffix: 'Stars',
      reviewLabel: 'Review',
      reviewPlaceholder: 'Share your thoughts...',
      submitReview: 'Submit Review',
      submitting: 'Submitting...',
      close: 'Close',
      prevCast: 'Previous cast',
      nextCast: 'Next cast',
      prevReviews: 'Previous reviews',
      nextReviews: 'Next reviews',
      heroDescriptionsById: {},
      descriptionsById: {},
      defaultHeroSuffix:
        'is streaming in ultra-high definition on AbsoluteCinema with multi-language audio and curated extras.',
      defaultDescSuffix:
        'delivers gripping storytelling, standout performances, and cinematic craftsmanship on AbsoluteCinema.',
      defaultEpisodesById: {},
      defaultReviewsById: {},
    },
    support: {
      title: 'Welcome to our support page!',
      subtitle:
        "We're here to help you with any problems you may be having with our product.",
      firstName: 'First Name',
      firstNamePlaceholder: 'Enter First Name',
      lastName: 'Last Name',
      lastNamePlaceholder: 'Enter Last Name',
      email: 'Email',
      emailPlaceholder: 'Enter your Email',
      phoneNumber: 'Phone Number',
      phonePlaceholder: 'Enter Phone Number',
      selectCountryCode: 'Select country code',
      message: 'Message',
      messagePlaceholder: 'Enter your Message',
      agreeTerms: 'I agree with Terms of Use and Privacy Policy',
      sendMessage: 'Send Message',
      sending: 'Sending...',
      policyError:
        'Please agree with Terms of Use and Privacy Policy before sending.',
      submitError: 'Unable to send message.',
      submitSuccess: (firstName, email) =>
        `Thank you ${firstName}! Our AbsoluteCinema support team has received your message and will reply to ${email}.`,
    },
    subscriptionsPage: {
      compareTitle: 'Compare our plans and find the right one for you',
      compareSubtitle:
        "AbsoluteCinema offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the features of each plan and choose the one that's right for you.",
      featuresHeader: 'Features',
      basicHeader: 'Basic',
      standardHeader: 'Standard',
      premiumHeader: 'Premium',
      popularBadge: 'Popular',
      mobileTabLabels: {
        basic: 'Basic',
        standard: 'Standard',
        premium: 'Premium',
      },
      comparisonRows: [
        {
          feature: 'Price',
          basic: '$9.99/Month',
          standard: '$12.99/Month',
          premium: '$14.99/Month',
        },
        {
          feature: 'Content',
          basic:
            'Access to a wide selection of movies and shows, including some new releases.',
          standard:
            'Access to a wider selection of movies and shows, including most new releases and exclusive content',
          premium:
            'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
        },
        {
          feature: 'Devices',
          basic: 'Watch on one device simultaneously',
          standard: 'Watch on Two device simultaneously',
          premium: 'Watch on Four device simultaneously',
        },
        {
          feature: 'Free Trial',
          basic: '7 Days',
          standard: '7 Days',
          premium: '7 Days',
        },
        {
          feature: 'Cancel Anytime',
          basic: 'Yes',
          standard: 'Yes',
          premium: 'Yes',
        },
        {
          feature: 'HDR',
          basic: 'No',
          standard: 'Yes',
          premium: 'Yes',
        },
        {
          feature: 'Dolby Atmos',
          basic: 'No',
          standard: 'Yes',
          premium: 'Yes',
        },
        {
          feature: 'Ad - Free',
          basic: 'No',
          standard: 'Yes',
          premium: 'Yes',
        },
        {
          feature: 'Offline Viewing',
          basic: 'No',
          standard: 'Yes, for select titles.',
          premium: 'Yes, for all titles.',
        },
        {
          feature: 'Family Sharing',
          basic: 'No',
          standard: 'Yes, up to 5 family members.',
          premium: 'Yes, up to 6 family members.',
        },
      ],
    },
  },
};
