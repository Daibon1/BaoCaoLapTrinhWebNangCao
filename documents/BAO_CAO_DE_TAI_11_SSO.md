# Báo cáo đề tài 11 — Triển khai Single Sign-On (SSO) với OAuth 2.0/OpenID Connect, demo đăng nhập bằng Google và GitHub

## 1.1. Thông tin chung

**Tên đề tài:** Triển khai Single Sign-On (SSO) với OAuth 2.0/OpenID Connect — demo đăng nhập bằng Google/GitHub.

**Dự án:** Website tìm kiếm việc làm `webnc2`. Chức năng nghiên cứu phục vụ ứng viên đăng nhập để xem hồ sơ cá nhân và sử dụng các tính năng dành cho tài khoản đã xác thực.

**Lớp:** D18CNPM3.

| Họ và tên | MSSV | Vai trò |
| --- | --- | --- |
| Nguyễn Bá Đức | 23810310420 | Nhóm trưởng |
| Nguyễn Văn Đại | 23810310422 | Thành viên |
| Nguyễn Ngọc Sơn | 23810310424 | Thành viên |

Thông tin nhóm được lấy từ [README của dự án](../README.md).

**Công nghệ và môi trường demo:** JavaScript, Node.js, Express, Pug, Passport.js, MongoDB/Mongoose và `express-session`. Demo trên máy cục bộ với trình duyệt và tài khoản thử nghiệm của nhà cung cấp. Mã nguồn đã có chức năng đăng nhập bằng Google và Facebook. Tích hợp GitHub OAuth và xác minh ID token theo OIDC cho Google là các hạng mục triển khai của đề tài.

## 1.2. Giới thiệu & Mục tiêu

Ứng viên có thể dùng tài khoản Google hoặc GitHub để đăng nhập website tuyển dụng mà không cần tạo thêm mật khẩu cho mỗi dịch vụ. Nếu nhà cung cấp còn phiên đăng nhập, người dùng có thể dùng lại phiên đó tùy theo chính sách xác thực và cấp quyền của nhà cung cấp. Website vẫn cần ánh xạ danh tính bên ngoài sang tài khoản ứng viên, tạo phiên nội bộ và kiểm tra quyền truy cập hồ sơ.

Đề tài liên quan trực tiếp đến **A07 — Authentication Failures** trong OWASP Top 10:2025. Xác thực thành công ở nhà cung cấp chỉ là một bước. Nếu ứng dụng liên kết danh tính sai hoặc tiếp tục chấp nhận phiên sau khi tài khoản bị khóa, dữ liệu hồ sơ và lịch sử ứng tuyển có thể bị truy cập sai quyền. [OWASP A07 — Authentication Failures](https://top10.owasp.org/2025/A07_2025-Authentication_Failures/)

Sau khi hoàn thành, nhóm dự kiến đạt các mục tiêu sau:

1. Giải thích luồng Authorization Code, vai trò của access token, ID token và phiên đăng nhập riêng của ứng dụng.
2. Demo Google OIDC và GitHub OAuth 2.0 từ trang `/user/login`. Lần đăng nhập đầu tạo hồ sơ ứng viên theo định danh nhà cung cấp, các lần sau nhận diện đúng hồ sơ đã tạo.
3. Kiểm chứng ứng dụng từ chối callback không khớp giao dịch đăng nhập, ID token Google không hợp lệ và yêu cầu từ tài khoản bị khóa.
4. So sánh mã hiện tại với phương án bảo vệ callback, liên kết tài khoản và quản lý phiên. Ghi lại kết quả thực đo để đối chiếu với tiêu chí chấp nhận.

## 1.3. Cơ sở lý thuyết

| Khái niệm | Ý nghĩa trong đề tài |
| --- | --- |
| Single Sign-On (SSO) | Một lần xác thực tại nhà cung cấp danh tính có thể được dùng lại để truy cập các ứng dụng đã tích hợp. `webnc2` minh họa phần đăng nhập liên kết của một ứng dụng và duy trì phiên riêng sau khi nhận được danh tính. |
| OAuth 2.0 Authorization Code | Trình duyệt nhận mã ủy quyền ở callback. Backend đổi mã với nhà cung cấp để nhận access token, sau đó dùng token theo phạm vi đã cấp. |
| OpenID Connect (OIDC) | Lớp xác thực trên OAuth 2.0. Yêu cầu có scope `openid`. ID token mang thông tin xác thực, trong đó `iss` là bên phát hành, `sub` là định danh người dùng, `aud` là đối tượng nhận và `exp` là thời điểm hết hạn. |
| `state`, PKCE và `nonce` | `state` liên kết callback với giao dịch đăng nhập của trình duyệt. PKCE với `S256` ràng buộc việc đổi mã với bên đã khởi tạo luồng. `nonce` liên kết ID token OIDC với yêu cầu xác thực ban đầu. |
| Phiên ứng dụng | Website dùng phiên riêng để nhận diện ứng viên trên những yêu cầu sau callback. Khi đăng xuất cục bộ, quyền truy cập phiên website phải chấm dứt. |

[OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) · [RFC 9700 — OAuth 2.0 Security Best Current Practice](https://datatracker.ietf.org/doc/html/rfc9700)

**Google và GitHub cung cấp danh tính theo hai cách.** Với Google OIDC, backend xác minh ID token và lấy định danh từ cặp `iss` + `sub`. Với GitHub OAuth App, backend dùng access token để gọi API `GET /user` của GitHub và lấy trường `id`. Tên hiển thị và email dùng cho hồ sơ hoặc liên hệ. Khi email GitHub bị ẩn, ứng dụng có thể yêu cầu người dùng bổ sung email nếu nghiệp vụ cần. [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) · [GitHub OAuth Apps](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps) · [GitHub REST API — Get the authenticated user](https://docs.github.com/en/rest/users/users#get-the-authenticated-user)

| Rủi ro | Tác động | Kiểm soát đề xuất |
| --- | --- | --- |
| Callback thiếu ràng buộc với giao dịch đăng nhập | Phiên có thể được tạo cho sai danh tính hoặc phiên trình duyệt. | Dùng `state` ngẫu nhiên, có hạn và dùng một lần, PKCE `S256`, callback đã đăng ký và `nonce` cho Google OIDC. |
| ID token thiếu kiểm tra | Ứng dụng có thể chấp nhận thông tin danh tính hết hạn hoặc dành cho ứng dụng khác. | Dùng thư viện OIDC kiểm tra chữ ký bằng khóa Google, `iss`, `aud`, `exp`, `nonce` và các claim bắt buộc theo ngữ cảnh. |
| Tự động liên kết theo email | Hồ sơ và lịch sử ứng tuyển có thể được gắn cho danh tính chưa được chủ tài khoản xác nhận. | Tra cứu theo nhà cung cấp và ID ổn định. Yêu cầu phiên đã xác thực, xác thực lại và xác nhận rõ ràng trước khi liên kết. |
| Phiên nội bộ tồn tại quá lâu hoặc chỉ xóa cookie khi đăng xuất | Quyền truy cập có thể còn hiệu lực sau đăng xuất hoặc khóa tài khoản. | Tạo mã phiên mới sau đăng nhập, giới hạn thời gian, hủy phiên phía server và kiểm tra trạng thái tài khoản ở mọi tuyến được bảo vệ. |

[RFC 9700](https://datatracker.ietf.org/doc/html/rfc9700) · [OpenID Connect Core — ID Token Validation](https://openid.net/specs/openid-connect-core-1_0.html#IDTokenValidation) · [OWASP A07](https://top10.owasp.org/2025/A07_2025-Authentication_Failures/)

## 1.4. Phạm vi & Nội dung nghiên cứu

### Phạm vi và hiện trạng

Phạm vi gồm trang đăng nhập ứng viên, route bắt đầu đăng nhập, callback, ánh xạ tài khoản trong MongoDB, phiên ứng dụng, trang hồ sơ `/user/info` và đăng xuất. Đăng nhập nhà tuyển dụng, quản trị viên và các chức năng nghiệp vụ ngoài luồng đăng nhập nằm ngoài phạm vi đề tài.

| Thành phần | Hiện trạng trong dự án |
| --- | --- |
| [Giao diện đăng nhập](../views/client/pages/user/login.pug) và [router ứng viên](../router/client/user.route.js) | Có nút Google và Facebook. Luồng Google dùng `GET /user/google`, callback `GET /user/google/callback` và scope `profile`, `email`. |
| [Cấu hình Passport](../config/passport.js) và [mô hình User](../models/user.model.js) | Dùng `passport-google-oauth20` và `passport-facebook`. Hàm `findOrCreateSocialUser` tra cứu theo ID nhà cung cấp, rồi thử ghép theo email trước khi tạo tài khoản. Model có `googleId` và `facebookId`. |
| [Controller](../controller/client/user.controller.js) và [middleware xác thực](../middlewares/client/auth.middleware.js) | Callback Google dùng `session: false` với Passport. Controller kiểm tra tài khoản đang hoạt động rồi đặt cookie `tokenUser` và chuyển về trang chủ. Middleware bảo vệ tra cứu cookie theo `tokenUser`; bước tra cứu này hiện thiếu điều kiện `status: "active"` và `deleted: false`. |
| Google OIDC và GitHub OAuth | Mã hiện tại lấy hồ sơ Google qua Passport và chưa thể hiện bước kiểm tra ID token theo OIDC. GitHub chưa có route, chiến lược xác thực, nút giao diện hoặc trường `githubId`. |

### Luồng demo đăng nhập sau khi hoàn thành

1. Mở `/user/login` và chọn Google hoặc GitHub. Backend tạo giao dịch đăng nhập ngắn hạn cho trình duyệt, chọn nhà cung cấp, tạo `state` và PKCE. Với Google OIDC, backend tạo thêm `nonce` và yêu cầu scope `openid profile email`.
2. Đăng nhập tại nhà cung cấp bằng tài khoản demo và cấp quyền được yêu cầu. Sau đó trình duyệt quay về callback dành riêng cho Google hoặc GitHub.
3. Backend kiểm tra giao dịch, nhà cung cấp và `state`, rồi đổi mã bằng `code_verifier`. Luồng Google xác minh ID token. Luồng GitHub đọc định danh từ API hồ sơ đã xác thực.
4. Backend tìm hoặc tạo tài khoản ứng viên theo định danh ổn định. Nếu đã tồn tại tài khoản cục bộ trùng email, ứng dụng chuyển sang quy trình xác nhận liên kết. Tài khoản đã bị khóa hoặc xóa bị từ chối.
5. Với tài khoản hợp lệ, backend tạo phiên ứng dụng mới rồi chuyển về trang chủ. Mở `/user/info` để đối chiếu hồ sơ và thử đăng nhập lại bằng cùng nhà cung cấp.
6. Đăng xuất và mở lại `/user/info`. Kết quả mong đợi là ứng dụng yêu cầu đăng nhập để tiếp tục.

### Kịch bản rủi ro và kiểm thử phòng thủ từng bước

**Mô phỏng nguy cơ gắn nhầm tài khoản bằng dữ liệu giả lập.**

1. Chuẩn bị bộ dữ liệu kiểm thử có một tài khoản cục bộ. Profile mẫu do bộ kiểm thử cung cấp có cùng email và một ID nhà cung cấp chưa được liên kết.
2. Chạy kiểm thử đơn vị trên logic nhận diện tài khoản. Kiểm tra quyết định liên kết, số bản ghi người dùng và ID nhà cung cấp đang gắn với tài khoản cục bộ.
3. Kết quả suy ra từ mã hiện tại là nhánh tìm theo email có thể tự gắn ID nhà cung cấp. Tiêu chí của phương án sửa là trả trạng thái yêu cầu xác nhận liên kết và giữ nguyên dữ liệu cho tới khi chủ tài khoản xác thực lại rồi đồng ý.
4. Chạy lại với một định danh đã được liên kết hợp lệ. Kiểm tra resolver trả đúng tài khoản và không tạo bản ghi trùng.

**Kiểm thử các điều kiện bảo vệ callback và phiên.**

| Ca kiểm thử | Cách kiểm tra phòng thủ | Kết quả mong đợi |
| --- | --- | --- |
| Giao dịch đăng nhập không hợp lệ | Dùng fixture cho bộ xác thực callback với trạng thái thiếu, không khớp, hết hạn hoặc đã dùng. | Từ chối trước bước tạo phiên. |
| ID token không hợp lệ | Dùng bộ xác minh giả lập để kiểm tra xử lý lỗi chữ ký, audience, thời hạn hoặc `nonce`. | Từ chối đăng nhập và không tạo tài khoản. |
| Người dùng từ chối cấp quyền | Chọn hủy trên màn hình cấp quyền bằng tài khoản demo. | Quay về trang đăng nhập và hiển thị thông báo phù hợp. |
| Tài khoản bị khóa trong khi đang đăng nhập | Đánh dấu tài khoản demo là bị khóa rồi tải lại trang hồ sơ. | Middleware từ chối truy cập dù trình duyệt vẫn còn cookie. |
| Phiên đã hết hạn hoặc đã đăng xuất | Kiểm tra kho phiên sau khi hết hạn hoặc gọi chức năng đăng xuất, rồi mở lại trang hồ sơ. | Phiên cũ không còn hiệu lực và ứng dụng yêu cầu đăng nhập. |
| GitHub không trả email công khai | Đăng nhập với tài khoản demo đặt email riêng tư hoặc dùng fixture hồ sơ không có email. | Nhận diện theo GitHub ID và yêu cầu bổ sung email nếu hồ sơ cần. |

Các kết quả trong bảng là tiêu chí chấp nhận. Việc rà soát mã nguồn chưa xác nhận đăng nhập trực tiếp với Google hoặc GitHub.

### So sánh mã hiện tại và phương án sửa

| Hạng mục | Mã hiện tại và điểm yếu | Phương án sửa |
| --- | --- | --- |
| Callback | Route Google yêu cầu `profile` và `email`. Cấu hình strategy chưa khai báo kiểm chứng `state` hoặc PKCE. | Dùng thư viện hỗ trợ `state`, PKCE `S256` và giao dịch dùng một lần theo từng trình duyệt. Xác minh `nonce` cùng ID token trong luồng OIDC. |
| Liên kết tài khoản | Nhánh `User.findOne` theo email có thể gắn ID vào tài khoản đã tồn tại mà thiếu xác nhận riêng. | Dùng khóa duy nhất theo nhà cung cấp và ID ổn định. Xác nhận liên kết bằng tài khoản cục bộ đã xác thực lại. Dùng chỉ mục duy nhất cho các định danh đã điền để tránh tạo trùng. |
| Cookie và thu hồi phiên | Callback đặt `tokenUser` từ giá trị lưu trên User, mặc định model sinh từ hàm dùng `Math.random()`. Cookie tại lệnh đặt không khai báo thuộc tính bảo vệ và logout xóa cookie ở trình duyệt. | Chuyển các luồng đăng nhập dùng chung sang phiên phía server, đổi mã phiên sau xác thực, thiết lập TTL và hủy phiên khi đăng xuất. Cookie dùng `HttpOnly`, `SameSite=Lax` cho callback GET và `Secure` trên HTTPS. |
| Middleware | Trang hồ sơ kiểm tra có người dùng khớp token, trong khi middleware nạp hồ sơ chung đã có điều kiện trạng thái và xóa mềm. | Đọc định danh từ phiên, kiểm tra trạng thái tài khoản ở mọi tuyến bảo vệ và dùng chung quy tắc với middleware nạp hồ sơ. |

Ví dụ đối chiếu về kiểm tra tài khoản ở tuyến bảo vệ. Đoạn hiện tại trích từ `middlewares/client/auth.middleware.js`.

```js
const user = await User.findOne({ tokenUser: tokenUser }).select("-password");
```

Đoạn đề xuất dưới đây áp dụng sau khi luồng đăng nhập đã lưu ID ứng viên vào phiên phía server. Khi hàm được gọi, kết quả `null` dẫn đến yêu cầu đăng nhập lại.

```js
async function findActiveSessionUser(req) {
  const userId = req.session?.userId;
  if (!userId) {
    return null;
  }

  return User.findOne({
    _id: userId,
    status: "active",
    deleted: false
  }).select("-password");
}
```

Trong môi trường triển khai, dùng HTTPS, kho phiên có TTL, callback cố định theo từng nhà cung cấp và phạm vi quyền tối thiểu. Lưu client secret và session secret qua cấu hình môi trường. Nhật ký nên ghi nhà cung cấp, thời điểm và kết quả xác thực. Các giá trị mã ủy quyền, token, cookie phiên và client secret cần được loại khỏi nhật ký và ảnh minh chứng. [RFC 9700](https://datatracker.ietf.org/doc/html/rfc9700) · [OWASP A07](https://top10.owasp.org/2025/A07_2025-Authentication_Failures/)

## 1.5. Công cụ & Môi trường

| Công cụ | Mục đích |
| --- | --- |
| VS Code, Node.js, npm | Đọc và phát triển dự án JavaScript, cài thư viện, khởi động Express. |
| MongoDB, Mongoose, MongoDB Compass | Lưu và đối chiếu hồ sơ demo. Có thể dùng MongoDB cục bộ hoặc cơ sở dữ liệu thử nghiệm riêng trên Atlas. |
| Trình duyệt và DevTools | Thực hiện đăng nhập thật với tài khoản demo, xác nhận chuyển hướng và kiểm tra thuộc tính cookie. |
| Jest, Supertest, mongodb-memory-server | Kiểm thử ánh xạ danh tính, trạng thái tài khoản, callback và phiên với fixture hoặc cơ sở dữ liệu kiểm thử. |
| Postman hoặc curl | Kiểm tra tuyến cục bộ, chuyển hướng và yêu cầu truy cập trang bảo vệ khi chưa có phiên. |
| Google Cloud Console và GitHub Developer Settings | Đăng ký OAuth client và callback của từng nhà cung cấp. GitHub dùng OAuth App. |

**Thiết lập demo cục bộ**

1. Mở thư mục `webnc2`, chạy `npm install` và khởi động MongoDB thử nghiệm.
2. Thiết lập `PORT=3000`, `BASE_URL=http://localhost:3000`, `MONGO_URL` và `SESSION_SECRET` trong `.env` theo README. Google dùng `GOOGLE_CLIENT_ID` và `GOOGLE_CLIENT_SECRET`. Cấu hình Passport hiện khởi tạo Facebook cùng Google khi server nạp module, vì vậy bản mã hiện tại cũng cần `FACEBOOK_APP_ID` và `FACEBOOK_APP_SECRET` để khởi động strategy.
3. Đăng ký callback Google `http://localhost:3000/user/google/callback`. Khi triển khai GitHub, khai báo `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` và đăng ký callback dự kiến `http://localhost:3000/user/github/callback`. Các URL cấu hình phải nhất quán với địa chỉ dùng trong demo.
4. Chạy `npm start` và truy cập `http://localhost:3000/user/login`. Dùng trình duyệt để thực hiện luồng đăng nhập và kiểm thử các kết quả ở mục 1.4.

[README của dự án](../README.md) · [SRS cài đặt và kiểm thử](SRS_CAI_DAT_KIEM_THU_DU_LIEU.md) · [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) · [GitHub OAuth Apps](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps)

## 1.6. Kế hoạch thực hiện

Phân công và tiến độ dự kiến trong bốn tuần.

| Thời gian | Nội dung thực hiện | Phụ trách dự kiến | Kết quả bàn giao |
| --- | --- | --- | --- |
| Tuần 1 | Đối chiếu README, SRS và mã; hoàn thiện mục 1.1–1.3; chuẩn bị cấu hình và tài khoản demo. | Cả nhóm, Nguyễn Bá Đức tổng hợp | Nội dung lý thuyết, sơ đồ luồng dựa trên mã và môi trường cục bộ chạy được. |
| Tuần 2 | Hoàn thiện xác minh Google OIDC; thêm luồng GitHub, định danh và nút đăng nhập. | Nguyễn Bá Đức, Nguyễn Văn Đại | Hai luồng đăng nhập thành công và ảnh minh chứng hồ sơ lần đầu, lần đăng nhập lại. |
| Tuần 3 | Củng cố liên kết tài khoản, phiên và middleware; kiểm thử các trường hợp ở mục 1.4. | Nguyễn Bá Đức, Nguyễn Ngọc Sơn | Bảng kết quả trước/sau có kết quả thực tế, trạng thái đạt và minh chứng đã che dữ liệu nhạy cảm. |
| Tuần 4 | Hoàn thiện mục 1.4–1.6 theo kết quả chạy thật; rà soát nguồn trích dẫn và tập chạy demo. | Cả nhóm | Báo cáo hoàn chỉnh, bộ minh chứng và demo từ trang đăng nhập đến trang hồ sơ và đăng xuất. |

Báo cáo hoàn thiện khi cả hai nhà cung cấp đăng nhập được trên môi trường demo, tài khoản trở lại được nhận diện đúng, các kiểm tra bảo vệ có kết quả ghi nhận và mỗi thành viên có thể giải thích phần mình phụ trách.

