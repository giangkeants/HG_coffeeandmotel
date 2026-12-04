# Hương Giang Coffee and Motel

Website giới thiệu nhà nghỉ và quán cà phê Hương Giang, sử dụng Next.js 16, React 19, TypeScript và Tailwind CSS. Nội dung có hai đường dẫn độc lập: `/vi` và `/en`.

Website hỗ trợ khách xem phòng, tìm đường và liên hệ cơ sở. Một yêu cầu tư vấn hoặc nhấn nút liên hệ **không phải** xác nhận đặt phòng. Giá và tình trạng phòng cần được cơ sở xác nhận; website không tự thu tiền hoặc giữ phòng.

## Chạy trên máy

Yêu cầu Node.js 24 và npm. Dùng lockfile để cài đúng các phiên bản đã kiểm tra:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Trang gốc chọn ngôn ngữ theo lựa chọn trước đó, sau đó theo `Accept-Language`, rồi mặc định tiếng Việt. Các liên kết `/vi` và `/en` luôn truy cập trực tiếp được.

```bash
npm run lint
npm run typecheck
npm test
npm run check:content
npm run build
npm run start
```

`npm run check` chạy lint, kiểm tra kiểu, kiểm tra nội dung, bộ test và production build. CI trong `.github/workflows/quality.yml` chạy cùng bộ kiểm tra trên pull request và khi đẩy thay đổi. CI không tự xuất bản website.

Sau khi build, có thể kiểm tra các trang và tài nguyên thật bằng hai cửa sổ terminal:

```bash
# Cửa sổ thứ nhất
npm run start -- --port 3100

# Cửa sổ thứ hai
npm run test:smoke
```

`CHECK_BASE_URL` cho phép kiểm tra một origin khác. Bộ smoke kiểm tra hai ngôn ngữ, trang phòng/chính sách, metadata, đường dẫn lỗi, ảnh chia sẻ, ảnh tối ưu và health endpoint; không gửi email, tin nhắn hoặc yêu cầu đặt phòng.

Lệnh dev/build dùng chế độ Webpack được Next.js 16 hỗ trợ. Turbopack cần mở cổng nội bộ khi xử lý CSS nhưng môi trường kiểm thử hiện tại chặn thao tác đó; Webpack giữ cùng chức năng website và cho phép kiểm tra bản production đầy đủ.

## Cấu hình xuất bản và tìm kiếm

- Website hiện dùng `https://huong-giang-cafe-motel.vercel.app`; chưa cần mua tên miền riêng. Khi chạy production ngoài Vercel, đặt `NEXT_PUBLIC_SITE_URL` bằng origin này. Nếu bổ sung tên miền riêng sau này, cập nhật origin và chuyển hướng tên miền cũ trước khi build lại. Không đưa đường dẫn locale hoặc dấu `/` cuối vào giá trị này.
- Môi trường Vercel `production`, hoặc production build ngoài Vercel có `NEXT_PUBLIC_SITE_URL`, được phép lập chỉ mục. Development, Vercel preview và production build chưa cấu hình origin được gắn `noindex, nofollow`, chặn robots và trả sitemap trống.
- `SITE_INDEXABLE=false` tắt lập chỉ mục kể cả production. Thay đổi biến này cần build và xuất bản lại. `robots.txt` và `noindex` không phải biện pháp kiểm soát quyền truy cập.
- Canonical, Open Graph và URL dữ liệu có cấu trúc lấy origin từ `data/site.ts`. Các bản dịch có `hreflang` tương ứng và `x-default` trỏ tiếng Việt. Trang con cần khai báo canonical riêng theo đường dẫn của nó.
- `/og` tự tạo ảnh chia sẻ thương hiệu PNG 1200 × 630 khi build, theo màu của website. Ảnh dùng chữ và hình vẽ sẵn trong mã, không tải font hoặc ảnh từ dịch vụ bên ngoài.
- `/sitemap.xml` liệt kê trang chủ, trang từng phòng, chính sách lưu trú và quyền riêng tư ở cả hai ngôn ngữ. Không đặt thời gian `lastModified` giả khi nội dung chưa thực sự thay đổi.
- `/api/health` trả `{ "status": "ok" }`, không trả cấu hình hoặc dữ liệu khách. Có thể dùng địa chỉ này với công cụ giám sát uptime.

## Dữ liệu và nội dung

- `data/site.ts`: tên cơ sở, điện thoại, kênh liên hệ, địa chỉ bản đồ, origin và ảnh chia sẻ.
- `data/rooms.ts`: mã phòng, ảnh và thông tin phòng dùng chung giữa các trang.
- `data/gallery.ts`: danh sách ảnh; ưu tiên ảnh thực tế do cơ sở cung cấp và có quyền sử dụng.
- `data/menu.ts`: món, nhóm món, giá và ảnh đã xác nhận. Danh sách hiện để trống; khi bổ sung món, menu tự hiển thị bộ lọc và giá theo hai ngôn ngữ. Hiện website mở kênh hỏi menu trực tiếp.
- `lib/content.ts`: nội dung giới thiệu, mô tả phòng, câu hỏi thường gặp và nhãn chính Việt/Anh. `lib/i18n/` giữ cấu hình locale và metadata. Giữ giá, sức chứa, tiện ích và chính sách nhất quán giữa hai ngôn ngữ.
- `app/fonts/`: bộ chữ Lora normal/italic có đầy đủ ký tự tiếng Việt, tự lưu tại dự án và tải qua `next/font/local`. Nguồn gốc và giấy phép đi kèm từng bộ chữ. Tiêu đề dùng khoảng cách chữ tự nhiên, tránh ép tracking âm làm chữ và dấu tiếng Việt dính nhau.
- `app/[locale]/`: các trang theo ngôn ngữ. Nội dung tĩnh nên render ở máy chủ; chỉ những phần cần tương tác mới đưa sang client.

Giao diện dùng bố cục postcard, lưới phòng thẳng hàng, thẻ phòng ngang trên tablet và một cột trên điện thoại. Trình duyệt hỗ trợ subgrid căn chung từng hàng ảnh, tiêu đề, thông số, giá và thao tác; trình duyệt cũ có bố cục flex dự phòng, không cắt nội dung. `RoomExplorer` gợi ý loại phòng theo số khách và mở bảng so sánh các thông tin thật trong danh sách; không ẩn lựa chọn khác hoặc xác nhận tồn phòng. `VisitExperience` có ba lựa chọn ghé cà phê, nghỉ qua đêm và đi cùng nhóm, hỗ trợ chuột/cảm ứng/bàn phím. Giao diện ban đầu giữ nguyên vị trí khi bật tương tác; chưa có JavaScript vẫn đọc được mục trải nghiệm đầu tiên và toàn bộ thông tin phòng/liên hệ.

`MotionEnhancements` quan sát tối đa 24 khối bằng một `IntersectionObserver`; chuyển động xuất hiện một lần dùng opacity/transform, không thêm thư viện hiệu ứng hoặc vòng lặp khi cuộn. Một observer nhỏ khác đánh dấu mục điều hướng đang xem; nút lên đầu trang chỉ xuất hiện sau phần mở đầu. Tiêu đề và ảnh mở đầu luôn hiện ngay. Nội dung mặc định hiển thị khi thiếu JavaScript; hiệu ứng cuộn tự tắt với chế độ giảm chuyển động, tiết kiệm dữ liệu, mạng 2G hoặc gợi ý thiết bị hạn chế (RAM/tối đa 4 luồng CPU nếu trình duyệt cung cấp). Điều hướng bằng bàn phím hoặc liên kết tới phần nội dung bỏ qua độ trễ hiệu ứng.

Email liên hệ đã được chủ cơ sở xác nhận: `huonggiangcoffeeandhotel@gmail.com`. Có thể đổi qua `NEXT_PUBLIC_CONTACT_EMAIL`. Mức giá Standard 200.000đ, Deluxe 300.000đ và Family 500.000đ mỗi đêm được chủ cơ sở chấp thuận để dùng tạm; tiếp tục ghi rõ giá tham khảo và xác nhận giá cuối cùng cho ngày lưu trú.

Người quản lý vẫn cần kiểm tra loại giường, sức chứa, tiện ích, giờ hoạt động, địa chỉ hiện hành, số điện thoại/Zalo và chính sách đặt/hủy/nhận trả phòng trước khi công bố. Không đăng ảnh minh họa như ảnh của cơ sở, số đánh giá hoặc cam kết dịch vụ chưa được xác minh.

Khi thay ảnh, dùng tên file mới trong `public/images/` rồi đổi đường dẫn tại file dữ liệu tương ứng. Cách này giúp ảnh mới xuất hiện ngay sau lần phát hành tiếp theo, tránh dùng lại bản ảnh đã lưu trong bộ nhớ đệm. Các ảnh đang dùng đều nằm trong dự án; nguồn ảnh bên ngoài chưa được cho phép mặc định.

## Dịch vụ tùy chọn

Analytics, nơi nhận yêu cầu tư vấn, tồn phòng và thanh toán cần tài khoản cùng cấu hình riêng. Chưa cấu hình một dịch vụ có nghĩa tính năng đó chưa được kết nối; không coi giao diện hoặc một lần nhấn là giao dịch thành công. Không đưa thông tin định danh của khách vào sự kiện analytics.

Luồng hiện có: khách chọn ngày/phòng/số người, xem tạm tính, sao chép lời nhắn hoặc mở bản nháp email tới hộp thư đã xác nhận. Khách tự gửi trong ứng dụng liên hệ; website không tự gửi mail, không lưu yêu cầu và không thu tiền. Khi chưa có JavaScript, dùng liên kết gọi/nhắn tin/email trực tiếp.

`ExperienceEvents` phát các tín hiệu `hg:interaction`, `hg:vital` (LCP, CLS, INP, FCP, TTFB) và `hg:error` trong trang. Các tín hiệu chỉ chứa tên sự kiện/chỉ số, giá trị số khi phù hợp và ngôn ngữ; chưa gửi tới dịch vụ đo lường. Chỉ nối nhà cung cấp sau khi cấu hình quyền riêng tư phù hợp.

Ưu tiên gửi yêu cầu qua endpoint cùng origin. Nếu kết nối dịch vụ ngoài, cập nhật Content Security Policy trong `next.config.mjs` đúng những origin cần thiết và kiểm tra lại quyền riêng tư. Thông tin mật chỉ đặt trong biến môi trường phía máy chủ, không dùng tiền tố `NEXT_PUBLIC_`, không commit `.env.local`.

## Kiểm tra trước khi xuất bản

Kiểm tra cả `/vi` và `/en` trên điện thoại lẫn máy tính: menu, đổi ngôn ngữ, Back/Forward, liên kết tới từng phần, gọi điện, Zalo, Messenger, bản đồ, ảnh phóng to, yêu cầu tư vấn và trang lỗi. Dùng bàn phím và kiểm tra chế độ giảm chuyển động. Xác nhận liên kết chính sách, ảnh chia sẻ và canonical của từng trang.

Kiểm tra production build với tên miền thật, `robots.txt`, `sitemap.xml` và response headers. Chạy đánh giá hiệu năng trên bản production; điểm đo trên máy chỉ là kiểm tra ban đầu, không thay thế dữ liệu trải nghiệm người dùng thực tế.

Các header bảo mật gồm CSP, HSTS, chặn nhúng trang, `nosniff`, referrer policy và permissions policy. CSP cho phép inline script để tương thích trang tĩnh của Next.js; production không cho `unsafe-eval`. Không có nonce động, đăng nhập quản trị, kho thanh toán hoặc cơ sở dữ liệu khách được mặc định bật.

Chạy `npm audit` định kỳ cùng việc cập nhật dependency và kiểm thử lại bản production. Nền tảng hiện dùng Next.js 16 với `proxy.ts` cho định tuyến ngôn ngữ và cấu hình ESLint flat chính thức. Không còn override PostCSS của Next.js 15; luôn chạy lại `npm run check` sau khi thay đổi dependency.

Giữ bản triển khai tốt gần nhất để rollback, theo dõi lỗi sau khi phát hành và cập nhật bản vá dependency định kỳ. Chỉ mở tìm kiếm trên production sau khi xác minh nội dung và tên miền. Không có bước xuất bản tự động nào được thực hiện chỉ bằng việc sửa mã nguồn này.

## License

MIT
