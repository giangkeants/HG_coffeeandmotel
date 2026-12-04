import type { Locale } from './i18n/config';
import type { RoomId } from '../data/rooms';

export const roomCopy: Record<Locale, Record<RoomId, { name: string; type: string; description: string; occasion: string }>> = {
  vi: {
    'standard-double': { name: 'Standard', type: 'Giường đôi', description: 'Một không gian vừa đủ cho chuyến đi một mình hoặc hai người. Đơn giản, riêng tư và dễ nghỉ ngơi.', occasion: 'Cho một chuyến đi gọn nhẹ' },
    'deluxe-twin': { name: 'Deluxe', type: 'Hai giường đơn', description: 'Thêm lựa chọn cho những người bạn đồng hành. Hãy trao đổi với lễ tân để chọn cách bố trí phù hợp.', occasion: 'Cùng người bạn đồng hành' },
    'family-suite': { name: 'Family', type: 'Phòng cho nhóm', description: 'Ở gần nhau trong hành trình của gia đình hoặc nhóm nhỏ. Lễ tân sẽ tư vấn sức chứa và cách sắp xếp thực tế.', occasion: 'Thêm người, thêm kỷ niệm' },
  },
  en: {
    'standard-double': { name: 'Standard', type: 'Double bed', description: 'A simple, private base for a solo escape or a trip for two. Settle in and make the most of your time here.', occasion: 'For a little getaway' },
    'deluxe-twin': { name: 'Deluxe', type: 'Twin beds', description: 'Another option for travelling companions. Speak with reception about the room arrangement that works for you.', occasion: 'For good company' },
    'family-suite': { name: 'Family', type: 'Group room', description: 'Stay together on a family trip or a small group adventure. Reception can help confirm the actual layout and capacity.', occasion: 'For shared memories' },
  },
};

export const amenities = {
  vi: { ac: 'Máy lạnh', wifi: 'Wi-Fi', 'cable-tv': 'TV', 'hot-water': 'Nước nóng' },
  en: { ac: 'Air conditioning', wifi: 'Wi-Fi', 'cable-tv': 'TV', 'hot-water': 'Hot water' },
};

export const faqs = {
  vi: [
    { question: 'Làm thế nào để đặt phòng?', answer: 'Chọn ngày và loại phòng trong phần lên kế hoạch. Sao chép yêu cầu rồi gửi qua Messenger hoặc gọi trực tiếp. Phòng chỉ được giữ sau khi lễ tân xác nhận.' },
    { question: 'Giá trên website đã là giá cuối cùng chưa?', answer: 'Giá đang hiển thị là giá tham khảo theo loại phòng. Giá cho ngày lưu trú, phụ thu và các dịch vụ đi kèm sẽ được lễ tân xác nhận trước khi bạn đặt.' },
    { question: 'Giờ nhận và trả phòng như thế nào?', answer: 'Vui lòng trao đổi với lễ tân về giờ đến và giờ đi dự kiến. Nhận sớm, trả muộn và đến vào ban đêm cần được xác nhận tùy tình trạng phòng.' },
    { question: 'Có cần đặt cọc? Tôi có thể đổi hoặc hủy không?', answer: 'Điều kiện giữ phòng, đặt cọc, đổi và hủy sẽ được thông báo cho từng yêu cầu trước khi xác nhận. Website hiện không thu tiền hoặc yêu cầu thông tin thẻ.' },
    { question: 'Tôi đi cùng trẻ em hoặc nhóm đông thì sao?', answer: 'Hãy cho lễ tân biết tổng số người lớn, trẻ em và nhu cầu giường. Sức chứa, phụ thu và phương án ghép phòng sẽ được tư vấn theo nhóm của bạn.' },
    { question: 'Quán cà phê mở cửa lúc nào?', answer: 'Giờ phục vụ hiện tại là 06:00–18:30. Bạn có thể liên hệ quán để hỏi menu, giá và giờ phục vụ vào ngày lễ trước khi ghé.' },
    { question: 'Có chỗ đậu xe hoặc nhận thú cưng không?', answer: 'Vui lòng liên hệ trước và cho biết loại xe hoặc nhu cầu đi cùng thú cưng. Lễ tân sẽ xác nhận khả năng đáp ứng và hướng dẫn cụ thể.' },
  ],
  en: [
    { question: 'How do I book a room?', answer: 'Choose your dates and room in the trip planner. Copy the request and send it on Messenger, or call us directly. Your room is reserved only after reception confirms it.' },
    { question: 'Is the website price the final price?', answer: 'Displayed room prices are indicative. Reception will confirm your dates, any supplements and included services before you book.' },
    { question: 'What are the check-in and check-out times?', answer: 'Please tell reception your expected arrival and departure times. Early check-in, late check-out and night arrivals need to be confirmed subject to availability.' },
    { question: 'Is a deposit required? Can I change or cancel?', answer: 'Deposit, reservation, change and cancellation terms will be provided for your request before confirmation. This website does not collect payments or card details.' },
    { question: 'What if I am travelling with children or a group?', answer: 'Tell reception the number of adults and children, and your bed preferences. Capacity, supplements and room combinations will be confirmed for your group.' },
    { question: 'When is the cafe open?', answer: 'The current hours are 06:00–18:30. Contact the cafe for the latest menu, prices and holiday opening hours before visiting.' },
    { question: 'Is parking available? Can I bring a pet?', answer: 'Please contact reception in advance with your vehicle type or pet requirements. They will confirm what can be accommodated and provide directions.' },
  ],
};

export const copy = {
  vi: {
    skip: 'Bỏ qua đến nội dung', stay: 'Ở lại một chút.', sip: 'Thảnh thơi một chút.',
    intro: 'Một chốn dừng chân ở Núi Sập, nơi phòng nghỉ và quán cà phê cùng kể một câu chuyện gần gũi.',
    eyebrow: 'Coffee & Motel · Núi Sập, An Giang', exploreRooms: 'Khám phá phòng', plan: 'Lên kế hoạch lưu trú',
    reception: 'Lễ tân', cafe: 'Quán cà phê', direct: 'Trao đổi trực tiếp', directNote: 'Chọn phòng cùng người hiểu nơi này nhất.',
    storyTitle: 'Một nơi đến.\nHai cách tận hưởng.', storyLead: 'Có những hành trình chỉ cần một căn phòng để nghỉ, một góc ngồi để chậm lại.',
    storyBody: 'Hương Giang kết hợp phòng nghỉ và quán cà phê ngay tại Núi Sập. Dừng chân sau quãng đường, gặp nhau bên một ly cà phê, rồi dành thời gian cho những điều bạn muốn khám phá.',
    roomEyebrow: 'Không gian để nghỉ ngơi', roomTitle: 'Tìm một căn phòng\nhợp với bạn.', roomIntro: 'Đi một mình, đi cùng nhau hay đi cả nhóm — bắt đầu từ một lựa chọn vừa vặn.',
    from: 'Giá tham khảo từ', night: '/ đêm', guests: 'khách', details: 'Xem chi tiết', choose: 'Chọn phòng này',
    roomNote: 'Giá, sức chứa và tiện nghi cần được lễ tân xác nhận cho ngày lưu trú của bạn.', illustrative: 'Ảnh minh họa · đang cập nhật',
    cafeEyebrow: 'Dành một nhịp cho riêng mình', cafeTitle: 'Cà phê ở dưới.\nChuyện trò ở đây.',
    cafeBody: 'Không cần đi xa để tìm một góc ngồi. Quán cà phê nằm ngay tại cơ sở, để buổi hẹn hay khoảng nghỉ của bạn bắt đầu thật nhẹ nhàng.',
    cafeMenuTitle: 'Hôm nay, bạn uống gì?', cafeMenuBody: 'Menu và giá được quán xác nhận trực tiếp. Nhắn trước để hỏi món bạn thích, gọi mang đi hoặc chuẩn bị cho buổi gặp mặt.',
    menuButton: 'Hỏi menu hôm nay', hours: 'Giờ phục vụ', daily: 'Hằng ngày',
    galleryEyebrow: 'Những góc nhỏ của Hương Giang', galleryTitle: 'Nhìn gần hơn\ntrước khi ghé.', galleryIntro: 'Chọn một góc, mở một tấm ảnh và hình dung chuyến đi của bạn.',
    bookingEyebrow: 'Chuyến đi bắt đầu từ đây', bookingTitle: 'Hẹn bạn\nở Hương Giang.', bookingIntro: 'Chọn ngày, xem chi phí tham khảo và chuẩn bị yêu cầu gửi đến lễ tân. Việc xác nhận luôn được thực hiện trực tiếp.',
    locationEyebrow: 'Tìm đường đến chúng tôi', locationTitle: 'Một điểm hẹn\nở Núi Sập.', locationBody: 'Tìm Hương Giang trên Đường tỉnh 943. Mở bản đồ để xem lộ trình từ vị trí của bạn hoặc gọi lễ tân khi cần hướng dẫn.',
    maps: 'Chỉ đường', call: 'Gọi lễ tân', reviews: 'Xem địa điểm & đánh giá trên Google', faqEyebrow: 'Trước chuyến đi', faqTitle: 'Bạn có thể\nđang thắc mắc.',
    contactTitle: 'Có kế hoạch riêng?\nCứ trò chuyện với chúng tôi.', contactBody: 'Một phòng, vài ngày hay cả một nhóm — bắt đầu bằng một lời nhắn.',
    messenger: 'Nhắn Messenger', zalo: 'Liên hệ Zalo', policies: 'Thông tin đặt phòng', privacy: 'Quyền riêng tư', backHome: 'Về trang chủ',
    footerLine: 'Phòng nghỉ & cà phê tại Núi Sập, An Giang.', available: 'Hỏi phòng trống', phone: 'Điện thoại', address: 'Địa chỉ',
  },
  en: {
    skip: 'Skip to content', stay: 'Stay a little.', sip: 'Slow down a little.',
    intro: 'A welcoming stop in Nui Sap, where a place to stay and a neighbourhood cafe come together.',
    eyebrow: 'Coffee & Motel · Nui Sap, An Giang', exploreRooms: 'Explore the rooms', plan: 'Plan your stay',
    reception: 'Reception', cafe: 'The cafe', direct: 'A direct conversation', directNote: 'Find your room with the people who know it best.',
    storyTitle: 'One place.\nTwo ways to enjoy it.', storyLead: 'Some journeys call for a room to rest in, and a little space to slow down.',
    storyBody: 'Huong Giang brings rooms and a cafe together in Nui Sap. Take a break from the road, catch up over coffee, and make time for the things you came to discover.',
    roomEyebrow: 'A little room to unwind', roomTitle: 'Find a room\nthat feels right.', roomIntro: 'On your own, with a companion or as a group — start with a space that fits.',
    from: 'Indicative rate from', night: '/ night', guests: 'guests', details: 'Explore this room', choose: 'Choose this room',
    roomNote: 'Please confirm rates, capacity and amenities with reception for your dates.', illustrative: 'Illustrative photo · update coming',
    cafeEyebrow: 'Make a moment of it', cafeTitle: 'Coffee downstairs.\nGood company here.',
    cafeBody: 'You do not have to go far for a place to sit. Our on-site cafe makes it easy to start a conversation or take a quiet break.',
    cafeMenuTitle: 'What are you having today?', cafeMenuBody: 'Ask the cafe for the current menu and prices. Message ahead about your favourite drink, takeaway or a get-together.',
    menuButton: 'Ask for today’s menu', hours: 'Opening hours', daily: 'Every day',
    galleryEyebrow: 'A few corners of Huong Giang', galleryTitle: 'A closer look\nbefore you arrive.', galleryIntro: 'Pick a corner, open a photo and picture your time here.',
    bookingEyebrow: 'Your trip starts here', bookingTitle: 'See you\nat Huong Giang.', bookingIntro: 'Choose your dates, see an indicative cost and prepare a request for reception. Confirmation always happens directly.',
    locationEyebrow: 'Find your way here', locationTitle: 'A meeting place\nin Nui Sap.', locationBody: 'Find Huong Giang on Provincial Road 943. Open the map for directions from your location, or call reception for help.',
    maps: 'Get directions', call: 'Call reception', reviews: 'See the place & reviews on Google', faqEyebrow: 'Before you travel', faqTitle: 'A few things\nyou might wonder.',
    contactTitle: 'Something particular in mind?\nLet’s talk about it.', contactBody: 'One room, a few days or a whole group — it starts with a conversation.',
    messenger: 'Message on Messenger', zalo: 'Contact on Zalo', policies: 'Booking information', privacy: 'Privacy', backHome: 'Back to home',
    footerLine: 'Rooms & coffee in Nui Sap, An Giang, Vietnam.', available: 'Ask about availability', phone: 'Phone', address: 'Address',
  },
};
